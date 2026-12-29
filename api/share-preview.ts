// Preview of a product or a style for the apps where its link is shared. Facebook,
// WhatsApp and the others do not run the site's JavaScript, so vercel.json
// sends only their robots here. Visitors always get the site itself.

interface SharedData {
  name?: string;
  price?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

async function findItem(collection: 'products' | 'styles', id: string): Promise<SharedData | null> {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key || !id) return null;
  const query = new URLSearchParams({
    select: 'data',
    collection: `eq.${collection}`,
    id: `eq.${id}`,
    visible: 'eq.true',
    limit: '1',
  });
  try {
    const response = await fetch(`${url}/rest/v1/content_items?${query}`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as Array<{ data: SharedData }>;
    return rows[0]?.data ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: Request): Promise<Response> {
  const requested = new URL(request.url, 'https://afropinas.vercel.app');
  const host = request.headers.get('x-forwarded-host') ?? requested.host;
  const origin = `https://${host}`;
  const isStyle = requested.searchParams.get('type') === 'style';
  const id = requested.searchParams.get('id') ?? '';
  const item = await findItem(isStyle ? 'styles' : 'products', id);

  const title = item?.name || (isStyle ? 'AFROPINAS Styles' : 'AFROPINAS Shop');
  const description = isStyle
    ? [item?.description || item?.imageAlt, 'Book this style at AFROPINAS, in Pasig or Taguig.'].filter(Boolean).join(' · ')
    : [item?.price, item?.description].filter(Boolean).join(' · ') ||
      'Wigs, hair care, makeup and facial care, for pickup at our Pasig and Taguig studios.';
  // The drawings that replace missing photos are SVG files, which these apps do not show.
  const picture = item?.imageSrc && !item.imageSrc.endsWith('.svg') ? item.imageSrc : '/og-image.jpg';
  const image = new URL(picture, origin).href;
  const listPath = isStyle ? '/services' : '/shop';
  const itemPath = isStyle ? '/services/style' : '/shop/p';
  const address = item ? `${origin}${itemPath}/${encodeURIComponent(id)}` : `${origin}${listPath}`;

  const meta = [
    ['og:site_name', 'AFROPINAS'],
    ['og:type', item && !isStyle ? 'product' : 'website'],
    ['og:title', title],
    ['og:description', description],
    ['og:url', address],
    ['og:image', image],
    ['og:image:alt', title],
  ]
    .map(([property, content]) => `<meta property="${property}" content="${escapeHtml(content)}" />`)
    .join('\n');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(title)} | AFROPINAS</title>
<meta name="description" content="${escapeHtml(description)}" />
${meta}
<meta name="twitter:card" content="summary_large_image" />
<link rel="canonical" href="${escapeHtml(address)}" />
</head>
<body>
<h1>${escapeHtml(title)}</h1>
<p>${escapeHtml(description)}</p>
<img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" />
</body>
</html>`;

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
