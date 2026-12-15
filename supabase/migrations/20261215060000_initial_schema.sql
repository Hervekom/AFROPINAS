-- AFROPINAS: client profiles, beauty bag, reservations and contact messages.
-- Staff read reservations and messages in the Supabase dashboard, which is not
-- subject to the row level security policies below.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text not null default '' check (char_length(phone) <= 40),
  preferred_branch_id text not null default 'pasig'
    check (preferred_branch_id in ('pasig', 'taguig')),
  created_at timestamptz not null default now()
);

create table public.cart_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id text not null check (char_length(product_id) <= 80),
  quantity smallint not null check (quantity between 1 and 10),
  primary key (user_id, product_id)
);

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  user_id uuid references auth.users (id) on delete set null,
  type text not null check (type in ('appointment', 'product', 'bag')),
  branch_id text not null check (branch_id in ('pasig', 'taguig')),
  customer_name text not null check (char_length(customer_name) between 2 and 120),
  phone text not null check (char_length(phone) between 10 and 40),
  summary text not null check (char_length(summary) between 1 and 1000),
  preferred_date date,
  time_window text check (time_window in ('Morning', 'Afternoon', 'Evening')),
  items jsonb check (items is null or char_length(items::text) <= 8192),
  notes text check (char_length(notes) <= 2000)
);

create index reservations_user_id_created_at_idx
  on public.reservations (user_id, created_at desc);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'answered', 'archived')),
  branch_id text not null check (branch_id in ('pasig', 'taguig')),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 254),
  phone text not null check (char_length(phone) between 10 and 40),
  topic text not null check (char_length(topic) between 1 and 120),
  message text not null check (char_length(message) between 10 and 4000)
);

-- Create a profile for every new account from the sign-up form values.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, phone, preferred_branch_id)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    left(coalesce(new.raw_user_meta_data ->> 'phone', ''), 40),
    case when new.raw_user_meta_data ->> 'preferred_branch_id' = 'taguig'
      then 'taguig' else 'pasig' end
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.cart_items enable row level security;
alter table public.reservations enable row level security;
alter table public.contact_messages enable row level security;

-- Grant only what the website needs. Visitors cannot set status or created_at.
revoke all on public.profiles, public.cart_items, public.reservations, public.contact_messages
  from anon, authenticated;

grant select, update (full_name, phone, preferred_branch_id) on public.profiles to authenticated;
grant select, insert, update, delete on public.cart_items to authenticated;
grant select on public.reservations to authenticated;
grant insert (id, user_id, type, branch_id, customer_name, phone, summary,
              preferred_date, time_window, items, notes)
  on public.reservations to anon, authenticated;
grant insert (branch_id, full_name, email, phone, topic, message)
  on public.contact_messages to anon, authenticated;

create policy "Clients read their own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "Clients update their own profile" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "Clients manage their own bag" on public.cart_items
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "Clients read their own reservations" on public.reservations
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Guests create reservations" on public.reservations
  for insert to anon with check (user_id is null);
create policy "Clients create their own reservations" on public.reservations
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "Anyone can send a contact message" on public.contact_messages
  for insert to anon, authenticated with check (true);
