import { inventoryFetch } from '@/lib/catalog-source';

// Order tracking. Reference and phone go in the body, never in the URL.
export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > 1_000) return Response.json({ order: null }, { status: 413 });
  try {
    const res = await inventoryFetch('/api/storefront/orders/lookup', { method: 'POST', body });
    return new Response(await res.text(), {
      status: res.status,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  } catch (e) {
    console.error('lookup relay failed', e);
    return Response.json({ order: null, error: 'unreachable' }, { status: 502 });
  }
}
