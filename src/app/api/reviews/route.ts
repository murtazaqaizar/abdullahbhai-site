import { inventoryFetch } from '@/lib/catalog-source';

// The browser posts a review here; this server adds the private key and passes it
// to the inventory software, where it waits in Website reviews until published.
export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > 5_000) return Response.json({ error: 'Review too long.' }, { status: 413 });
  try {
    const res = await inventoryFetch('/api/storefront/reviews', { method: 'POST', body });
    return new Response(await res.text(), { status: res.status, headers: { 'content-type': 'application/json' } });
  } catch (e) {
    console.error('review relay failed', e);
    return Response.json({ error: 'Could not send the review right now. Please try again later.' }, { status: 502 });
  }
}
