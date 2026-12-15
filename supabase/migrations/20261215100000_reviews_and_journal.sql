-- AFROPINAS: reviews written by clients with an account, and a journal of every
-- change made in the admin area.

-- Map ------------------------------------------------------------------------

-- Google Maps knows the Taguig barbershop by its name but not by its address.
update public.content_items
  set data = data || '{"mapPlace": "AfroPinas Barbershop, Taguig"}'
  where collection = 'branches' and id = 'taguig' and not data ? 'mapPlace';

-- Client reviews -------------------------------------------------------------

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'published', 'hidden')),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  author text not null check (char_length(author) between 2 and 60),
  rating smallint not null check (rating between 1 and 5),
  service text not null default '' check (char_length(service) <= 80),
  quote text not null check (char_length(quote) between 10 and 500)
);

create index reviews_status_created_at_idx on public.reviews (status, created_at desc);
-- A client can write again once the previous review has been handled.
create unique index reviews_one_pending_per_client on public.reviews (user_id)
  where status = 'pending';

alter table public.reviews enable row level security;
revoke all on public.reviews from anon, authenticated;
-- The account behind a review, its status and its date are never sent by the website.
grant select (id, created_at, status, author, rating, service, quote)
  on public.reviews to anon, authenticated;
grant insert (author, rating, service, quote), update (status), delete
  on public.reviews to authenticated;

create policy "Everyone reads published reviews" on public.reviews
  for select to anon, authenticated using (status = 'published');
create policy "Clients write their own reviews" on public.reviews
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Admins read reviews" on public.reviews
  for select to authenticated using ((select public.is_admin()));
create policy "Admins update reviews" on public.reviews
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete reviews" on public.reviews
  for delete to authenticated using ((select public.is_admin()));

-- Journal --------------------------------------------------------------------

-- No reference to the account, so that the history outlives it.
create table public.admin_log (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  -- Null for a change made in the Supabase dashboard.
  actor_id uuid,
  actor_email text,
  actor_name text,
  action text not null check (action in ('INSERT', 'UPDATE', 'DELETE')),
  section text not null,
  item_id text not null,
  item_label text not null default '',
  old_values jsonb,
  new_values jsonb
);

create index admin_log_actor_id_idx on public.admin_log (actor_id, id desc);

-- Administrators can only read it. Entries are written by the trigger below.
alter table public.admin_log enable row level security;
revoke all on public.admin_log from anon, authenticated;
grant select on public.admin_log to authenticated;
create policy "Admins read the journal" on public.admin_log
  for select to authenticated using ((select public.is_admin()));

-- Part of the same transaction as the change: one cannot be saved without the other.
create function public.log_admin_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  before_doc jsonb;
  after_doc jsonb;
  doc jsonb;
  -- Contact details of clients are not copied into the journal.
  private_keys constant text[] := array['phone', 'email', 'user_id', 'notes', 'items', 'message'];
begin
  if tg_op <> 'INSERT' then before_doc := to_jsonb(old); end if;
  if tg_op <> 'DELETE' then after_doc := to_jsonb(new); end if;

  if tg_table_name = 'content_items' then
    before_doc := (before_doc -> 'data') || (before_doc - 'data');
    after_doc := (after_doc -> 'data') || (after_doc - 'data');
  elsif tg_table_name = 'admins' then
    before_doc := before_doc || jsonb_build_object('author',
      (select u.email from auth.users u where u.id = (before_doc ->> 'user_id')::uuid));
    after_doc := after_doc || jsonb_build_object('author',
      (select u.email from auth.users u where u.id = (after_doc ->> 'user_id')::uuid));
  end if;
  doc := coalesce(after_doc, before_doc);

  if tg_op = 'UPDATE' then
    select
      (select jsonb_object_agg(o.key, o.value) from jsonb_each(before_doc) o
        where after_doc -> o.key is distinct from o.value),
      (select jsonb_object_agg(n.key, n.value) from jsonb_each(after_doc) n
        where before_doc -> n.key is distinct from n.value)
      into before_doc, after_doc;
    if before_doc is null and after_doc is null then return null; end if;
  end if;

  insert into public.admin_log
    (actor_id, actor_email, actor_name, action, section, item_id, item_label, old_values, new_values)
  values (
    actor,
    (select u.email from auth.users u where u.id = actor),
    (select nullif(p.full_name, '') from public.profiles p where p.id = actor),
    tg_op,
    case when tg_table_name = 'content_items' then doc ->> 'collection' else tg_table_name end,
    coalesce(doc ->> 'id', doc ->> 'key', doc ->> 'user_id'),
    left(coalesce(doc ->> 'name', doc ->> 'title', doc ->> 'author', doc ->> 'customer_name',
      doc ->> 'full_name', doc ->> 'topLabel', doc ->> 'label', ''), 200),
    before_doc - private_keys,
    after_doc - private_keys
  );
  return null;
end;
$$;

revoke execute on function public.log_admin_change() from public, anon, authenticated;

create trigger log_admin_change after insert or update or delete on public.content_items
  for each row execute function public.log_admin_change();
create trigger log_admin_change after insert or update or delete on public.site_texts
  for each row execute function public.log_admin_change();
create trigger log_admin_change after insert or delete on public.admins
  for each row execute function public.log_admin_change();
-- Clients create these rows. Only what happens next is an admin action.
create trigger log_admin_change after update of status or delete on public.reservations
  for each row execute function public.log_admin_change();
create trigger log_admin_change after update of status or delete on public.contact_messages
  for each row execute function public.log_admin_change();
create trigger log_admin_change after update of status or delete on public.reviews
  for each row execute function public.log_admin_change();

-- Everyone who appears in the journal, under their latest name.
create function public.admin_log_actors()
returns table (actor_id uuid, actor_email text, actor_name text)
language sql
stable
set search_path = ''
as $$
  select distinct on (l.actor_id) l.actor_id, l.actor_email, l.actor_name
  from public.admin_log l
  order by l.actor_id, l.id desc;
$$;

revoke execute on function public.admin_log_actors() from public, anon;
grant execute on function public.admin_log_actors() to authenticated;

-- Photos can be added but no longer replaced or deleted, which the journal
-- would not show. The admin area never does either.
drop policy "Admins manage site images" on storage.objects;
create policy "Admins read site images" on storage.objects
  for select to authenticated
  using (bucket_id = 'site-media' and (select public.is_admin()));
create policy "Admins add site images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-media' and (select public.is_admin()));
