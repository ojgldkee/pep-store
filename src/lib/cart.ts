import { create } from "zustand";
import {
  cents,
  type Cycle,
  type Line,
  type MemberLine,
  type PlanId,
  type ProductLine,
} from "./commerce";

const KEY = "axiom-cart-v1";

type Persisted = {
  lines: Line[];
  promoCode: string | null;
  protection: boolean;
  memberPlan: PlanId | null;
};

type State = Persisted & {
  promoDraft: string;
  promoError: string;
  open: boolean;
  hydrated: boolean;
  hydrate: () => void;
  setOpen: (open: boolean) => void;
  addProduct: (slug: string, mg: number, qty: number, subscribe: boolean) => void;
  addMember: (plan: PlanId, cycle: Cycle) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  setProtection: (on: boolean) => void;
  setPromoDraft: (value: string) => void;
  applyPromo: () => void;
  clearPromo: () => void;
  finishOrder: (plan: PlanId | null) => void;
};

function sanitize(lines: unknown): Line[] {
  if (!Array.isArray(lines)) return [];
  const out: Line[] = [];
  for (const raw of lines) {
    if (!raw || typeof raw !== "object") continue;
    const line = raw as Line;
    if (line.type === "member" && (line.plan === "circle" || line.plan === "founder")) {
      const cycle = line.cycle === "year" ? "year" : "month";
      out.push({ type: "member", id: "member", plan: line.plan, cycle });
      continue;
    }
    if (line.type === "product" && typeof line.slug === "string" && line.qty > 0) {
      out.push({
        type: "product",
        id: `${line.slug}:${line.mg}:${line.subscribe ? "sub" : "once"}`,
        slug: line.slug,
        mg: Number(line.mg) || 0,
        qty: Math.min(20, Math.max(1, Math.round(line.qty))),
        subscribe: Boolean(line.subscribe),
      });
    }
  }
  return out;
}

function persist(state: State) {
  if (!state.hydrated || typeof localStorage === "undefined") return;
  const data: Persisted = {
    lines: state.lines,
    promoCode: state.promoCode,
    protection: state.protection,
    memberPlan: state.memberPlan,
  };
  localStorage.setItem(KEY, JSON.stringify(data));
}

export const useCart = create<State>((set, get) => ({
  lines: [],
  promoCode: null,
  promoDraft: "",
  promoError: "",
  protection: true,
  memberPlan: null,
  open: false,
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) return;
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        set({ hydrated: true });
        return;
      }
      const data = JSON.parse(raw) as Partial<Persisted>;
      set({
        lines: sanitize(data.lines),
        promoCode: typeof data.promoCode === "string" ? data.promoCode : null,
        protection: data.protection !== false,
        memberPlan: data.memberPlan === "circle" || data.memberPlan === "founder" ? data.memberPlan : null,
        hydrated: true,
      });
    } catch {
      set({ hydrated: true });
    }
  },
  setOpen: (open) => set({ open }),
  addProduct: (slug, mg, qty, subscribe) => {
    const id = `${slug}:${mg}:${subscribe ? "sub" : "once"}`;
    const add = Math.min(20, Math.max(1, Math.round(qty)));
    const lines = get().lines.map((l) => ({ ...l }));
    const found = lines.find((l): l is ProductLine => l.type === "product" && l.id === id);
    if (found) found.qty = Math.min(20, found.qty + add);
    else lines.push({ type: "product", id, slug, mg, qty: add, subscribe });
    set({ lines, open: true });
    persist(get());
  },
  addMember: (plan, cycle) => {
    const lines = get().lines.filter((l) => l.type !== "member");
    const member: MemberLine = { type: "member", id: "member", plan, cycle };
    set({ lines: [...lines, member], open: true });
    persist(get());
  },
  setQty: (id, qty) => {
    const next = Math.min(20, Math.max(1, Math.round(qty)));
    set({
      lines: get().lines.map((l) => (l.type === "product" && l.id === id ? { ...l, qty: next } : l)),
    });
    persist(get());
  },
  remove: (id) => {
    set({ lines: get().lines.filter((l) => l.id !== id) });
    persist(get());
  },
  setProtection: (on) => {
    set({ protection: on });
    persist(get());
  },
  setPromoDraft: (value) => set({ promoDraft: value, promoError: "" }),
  applyPromo: () => {
    const code = get().promoDraft.trim().toUpperCase();
    if (!code) {
      set({ promoCode: null, promoError: "" });
      persist(get());
      return;
    }
    if (code !== "WELCOME10" && code !== "LAB15") {
      set({ promoError: "That code isn’t active." });
      return;
    }
    set({ promoCode: code, promoError: "", promoDraft: code });
    persist(get());
  },
  clearPromo: () => {
    set({ promoCode: null, promoDraft: "", promoError: "" });
    persist(get());
  },
  finishOrder: (plan) => {
    set({
      lines: [],
      promoCode: null,
      promoDraft: "",
      promoError: "",
      protection: true,
      memberPlan: plan,
      open: false,
    });
    persist(get());
  },
}));

export function useCount() {
  return useCart((s) => s.lines.reduce((n, l) => n + (l.type === "product" ? l.qty : 0), 0));
}

export function usePlan(): PlanId | null {
  return useCart((s) => {
    const line = s.lines.find((l): l is MemberLine => l.type === "member");
    return line?.plan ?? s.memberPlan;
  });
}

export function cartMemberPlan(lines: Line[], saved: PlanId | null): PlanId | null {
  const line = lines.find((l): l is MemberLine => l.type === "member");
  return line?.plan ?? saved;
}

export { cents };
