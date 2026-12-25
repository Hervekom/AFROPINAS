// Everything saved in the admin area, in a single compressed answer kept by
// Vercel close to the visitors. A phone on a slow network, or one that cannot
// reach the database, gets the whole shop from the same address as the site.
// It only returns what the public key can read: the visible entries.

const PAGE_ROWS = 1000;

async function readRows(table: string, params: Record<string, string>): Promise<unknown[]> {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('The database is not configured');
  const all: unknown[] = [];
  for (let offset = 0; ; offset += PAGE_ROWS) {
    const query = new URLSearchParams({ ...params, limit: String(PAGE_ROWS), offset: String(offset) });
    const response = await fetch(`${url}/rest/v1/${table}?${query}`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`${table}: ${response.status}`);
    const rows = (await response.json()) as unknown[];
    all.push(...rows);
    if (rows.length < PAGE_ROWS) return all;
  }
}

export async function GET(): Promise<Response> {
  try {
    const [items, texts] = await Promise.all([
      readRows('content_items', {
        select: 'collection,id,data',
        visible: 'eq.true',
        order: 'position,collection,id',
      }),
      readRows('site_texts', { select: 'key,value', order: 'key' }),
    ]);
    return Response.json(
      { items, texts },
      // A change made in the admin area shows within a minute or so.
      { headers: { 'cache-control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600' } },
    );
  } catch (error) {
    console.error('Site content is unavailable:', error);
    return Response.json({ error: 'unavailable' }, { status: 502, headers: { 'cache-control': 'no-store' } });
  }
}
