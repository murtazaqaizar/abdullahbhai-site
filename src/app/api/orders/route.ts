import { inventoryFetch } from '@/lib/catalog-source';

// The browser posts the order here; this server adds the private key and passes it
// to the inventory software, which checks it and recomputes every price.
export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > 20_000) return Response.json({ error: 'Order too large.' }, { status: 413 });
  try {
    const res = await inventoryFetch('/api/storefront/orders', { method: 'POST', body });
    return new Response(await res.text(), { status: res.status, headers: { 'content-type': 'application/json' } });
  } catch (e) {
    console.error('order relay failed', e);
    return Response.json({ error: 'The shop system is not reachable. Please order on WhatsApp.' }, { status: 502 });
  }
}
