/**
 * Online orders: types, totals and the storage gateway.
 *
 * The storefront talks only to `orderGateway`. This is the CONNECTED site: it uses
 * `connectedOrderGateway` (below). The browser gateway stays for reference. The sites:
 *  - connected site: POST to the inventory clone's storefront API (order lands in its Online Orders queue)
 *  - standalone site: POST to its own /api/orders backed by its own Supabase database
 * No payment is taken online: COD, bank transfer or pay at pickup, confirmed on WhatsApp.
 */
import { BUSINESS, formatPkr } from '@/data/business';
import type { Product } from '@/data/catalog';

export type Fulfilment = 'delivery' | 'pickup';
export type PaymentMethod = 'cod' | 'bank' | 'pay_at_pickup';
export type OrderStatus = 'pending' | 'confirmed' | 'ready' | 'dispatched' | 'completed' | 'cancelled';

export interface OrderItem {
  code: string;
  brand: string;
  model: string;
  name: string;
  qty: number;
  unitPkr: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  city: string;
  address: string;
}

export interface Order {
  ref: string;
  createdAt: string;
  customer: OrderCustomer;
  fulfilment: Fulfilment;
  payment: PaymentMethod;
  note: string;
  items: OrderItem[];
  subtotalPkr: number;
  shippingPkr: number;
  totalPkr: number;
  status: OrderStatus;
  history: Array<{ status: OrderStatus; at: string }>;
}

export interface PlaceOrderInput {
  customer: OrderCustomer;
  fulfilment: Fulfilment;
  payment: PaymentMethod;
  note: string;
  items: Array<{ product: Product; qty: number }>;
}

export interface OrderGateway {
  place(input: PlaceOrderInput): Promise<Order>;
  lookup(ref: string, phone: string): Promise<Order | null>;
  get(ref: string): Promise<Order | null>;
}

export const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  cod: 'Cash on delivery',
  bank: 'Bank transfer (IBFT)',
  pay_at_pickup: 'Pay at the shop on pickup',
};

export const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: 'Waiting for confirmation',
  confirmed: 'Confirmed',
  ready: 'Ready for pickup',
  dispatched: 'Dispatched',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function shippingFor(fulfilment: Fulfilment, subtotalPkr: number): number {
  if (fulfilment === 'pickup') return 0;
  return subtotalPkr >= BUSINESS.freeShippingThresholdPkr ? 0 : BUSINESS.standardShippingPkr;
}

/** Pakistani mobile numbers: 03XXXXXXXXX, +923XXXXXXXXX or 923XXXXXXXXX. Returns 03XXXXXXXXX or null. */
export function normalisePkPhone(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, '');
  let m = digits.match(/^(?:\+?92)(3\d{9})$/);
  if (m) return `0${m[1]}`;
  m = digits.match(/^(03\d{9})$/);
  return m ? m[1] : null;
}

export function orderWhatsappText(order: Order): string {
  const lines = [
    `Assalam o Alaikum, please confirm my order ${order.ref}.`,
    '',
    ...order.items.map((i) => `${i.qty} × ${i.brand} ${i.model} (${i.code}) — ${formatPkr(i.unitPkr * i.qty)}`),
    '',
    `Subtotal: ${formatPkr(order.subtotalPkr)}`,
    `Delivery: ${order.shippingPkr === 0 ? 'Free' : formatPkr(order.shippingPkr)}`,
    `Total: ${formatPkr(order.totalPkr)}`,
    `${order.fulfilment === 'pickup' ? 'Pickup at Serai Road shop' : `Deliver to: ${order.customer.address}, ${order.customer.city}`}`,
    `Payment: ${PAYMENT_LABEL[order.payment]}`,
    `Name: ${order.customer.name}`,
  ];
  if (order.note) lines.push(`Note: ${order.note}`);
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Prototype gateway: browser storage. Replaced per site (see header comment).
// ---------------------------------------------------------------------------

const KEY = 'abs_orders_v1';

function readAll(): Order[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

function writeAll(orders: Order[]) {
  window.localStorage.setItem(KEY, JSON.stringify(orders.slice(0, 50)));
}

function newRef(existing: Order[]): string {
  const year = new Date().getFullYear();
  for (;;) {
    const ref = `ABS-${year}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    if (!existing.some((o) => o.ref === ref)) return ref;
  }
}

export const browserOrderGateway: OrderGateway = {
  async place(input) {
    const all = readAll();
    const items: OrderItem[] = input.items.map(({ product, qty }) => ({
      code: product.code,
      brand: product.brand,
      model: product.model,
      name: product.name,
      qty,
      unitPkr: product.pricePkr ?? 0,
    }));
    const subtotalPkr = items.reduce((s, i) => s + i.unitPkr * i.qty, 0);
    const shippingPkr = shippingFor(input.fulfilment, subtotalPkr);
    const now = new Date().toISOString();
    const order: Order = {
      ref: newRef(all),
      createdAt: now,
      customer: input.customer,
      fulfilment: input.fulfilment,
      payment: input.payment,
      note: input.note,
      items,
      subtotalPkr,
      shippingPkr,
      totalPkr: subtotalPkr + shippingPkr,
      status: 'pending',
      history: [{ status: 'pending', at: now }],
    };
    writeAll([order, ...all]);
    return order;
  },
  async lookup(ref, phone) {
    const p = normalisePkPhone(phone);
    if (!p) return null;
    const r = ref.trim().toUpperCase();
    return readAll().find((o) => o.ref === r && o.customer.phone === p) ?? null;
  },
  async get(ref) {
    return readAll().find((o) => o.ref === ref) ?? null;
  },
};

/**
 * Connected site: orders go to this site's /api/orders, which passes them to the
 * inventory software with the private key. The inventory recomputes every price.
 * The confirmation page reads the order just placed from this tab's sessionStorage,
 * so an order can never be opened by its reference alone.
 */
const PLACED_KEY = 'abs_placed_orders_v1';

function rememberPlaced(order: Order) {
  try {
    const list = JSON.parse(window.sessionStorage.getItem(PLACED_KEY) ?? '[]') as Order[];
    window.sessionStorage.setItem(PLACED_KEY, JSON.stringify([order, ...list.filter((o) => o.ref !== order.ref)].slice(0, 5)));
  } catch {
    /* private mode: the confirmation page falls back to order lookup */
  }
}

export class OrderPlacementError extends Error {}

export const connectedOrderGateway: OrderGateway = {
  async place(input) {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        customer: input.customer,
        fulfilment: input.fulfilment,
        payment: input.payment,
        note: input.note,
        items: input.items.map(({ product, qty }) => ({ code: product.code, qty })),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { order?: Order; error?: string };
    if (!res.ok || !data.order) throw new OrderPlacementError(data.error ?? 'Could not place the order. Please try again or order on WhatsApp.');
    rememberPlaced(data.order);
    return data.order;
  },
  async lookup(ref, phone) {
    const res = await fetch('/api/orders/lookup', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ref, phone }),
    });
    const data = (await res.json().catch(() => ({}))) as { order?: Order | null };
    return data.order ?? null;
  },
  async get(ref) {
    try {
      const list = JSON.parse(window.sessionStorage.getItem(PLACED_KEY) ?? '[]') as Order[];
      return list.find((o) => o.ref === ref) ?? null;
    } catch {
      return null;
    }
  },
};

export const orderGateway: OrderGateway = connectedOrderGateway;
