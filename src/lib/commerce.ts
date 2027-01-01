import { getProduct, sizeOf } from "./catalog";

export const PROTECTION = 4.95;
export const SUB_RATE = 0.2;

export const PLANS = {
  circle: { month: 24, year: 240, rate: 0.1, label: "Circle" },
  founder: { month: 72, year: 720, rate: 0.15, label: "Founder" },
} as const;

export type PlanId = keyof typeof PLANS;
export type Cycle = "month" | "year";

export const PROMOS: Record<string, number> = {
  WELCOME10: 0.1,
  LAB15: 0.15,
};

export type ProductLine = {
  type: "product";
  id: string;
  slug: string;
  mg: number;
  qty: number;
  subscribe: boolean;
};

export type MemberLine = {
  type: "member";
  id: "member";
  plan: PlanId;
  cycle: Cycle;
};

export type Line = ProductLine | MemberLine;

export type OrderItem = { name: string; detail: string; qty: number; total: number };

export type Order = {
  id: string;
  email: string;
  name: string;
  address: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  protection: number;
  total: number;
  shipsToday: boolean;
  created: number;
  memberPlan: PlanId | null;
};

export function money(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

export function cents(n: number) {
  return Math.round(n * 100) / 100;
}

export function promoRate(code: string | null) {
  if (!code) return 0;
  return PROMOS[code.trim().toUpperCase()] ?? 0;
}

export function lineRate(subscribe: boolean, plan: PlanId | null) {
  const sub = subscribe ? SUB_RATE : 0;
  const mem = plan ? PLANS[plan].rate : 0;
  if (sub >= mem && sub > 0) return { rate: sub, kind: "subscribe" as const };
  if (mem > 0) return { rate: mem, kind: "member" as const };
  return { rate: 0, kind: "none" as const };
}

export function productCharge(
  slug: string,
  mg: number,
  qty: number,
  subscribe: boolean,
  plan: PlanId | null,
) {
  const product = getProduct(slug);
  if (!product) return { gross: 0, net: 0, rate: 0, kind: "none" as const };
  const gross = sizeOf(product, mg).price * qty;
  const info = lineRate(subscribe, plan);
  return { gross: cents(gross), net: cents(gross * (1 - info.rate)), rate: info.rate, kind: info.kind };
}

export function summarize(
  lines: Line[],
  promoCode: string | null,
  protection: boolean,
  savedPlan: PlanId | null = null,
) {
  const member = lines.find((l): l is MemberLine => l.type === "member") ?? null;
  const plan = member?.plan ?? savedPlan;
  let raw = 0;
  let subscribeOff = 0;
  let memberOff = 0;
  for (const line of lines) {
    if (line.type !== "product") continue;
    const product = getProduct(line.slug);
    if (!product) continue;
    const gross = sizeOf(product, line.mg).price * line.qty;
    raw += gross;
    const info = lineRate(line.subscribe, plan);
    const off = gross * info.rate;
    if (info.kind === "subscribe") subscribeOff += off;
    if (info.kind === "member") memberOff += off;
  }
  const memberFee = member ? PLANS[member.plan][member.cycle] : 0;
  const after = raw - subscribeOff - memberOff;
  const promoOff = after * promoRate(promoCode);
  const hasProduct = lines.some((l) => l.type === "product");
  const protect = protection && hasProduct ? PROTECTION : 0;
  const subtotal = cents(raw + memberFee);
  const discount = cents(subscribeOff + memberOff + promoOff);
  return {
    subtotal,
    subscribeOff: cents(subscribeOff),
    memberOff: cents(memberOff),
    promoOff: cents(promoOff),
    discount,
    protect: cents(protect),
    memberFee: cents(memberFee),
    total: cents(Math.max(0, subtotal - discount + protect)),
    member,
    plan,
    hasProduct,
  };
}

const ORDER_KEY = "axiom-orders-v1";

function loadOrders(): Order[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDER_KEY);
    const parsed = raw ? (JSON.parse(raw) as Order[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order) {
  const all = [order, ...loadOrders()].slice(0, 20);
  localStorage.setItem(ORDER_KEY, JSON.stringify(all));
}

export function loadOrder(id: string) {
  return loadOrders().find((o) => o.id === id) ?? null;
}
