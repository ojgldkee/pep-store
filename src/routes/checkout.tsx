import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct, sizeLabel } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { money, PLANS, saveOrder, summarize, type Order, type PlanId } from "@/lib/commerce";
import { cutoffState } from "@/lib/cutoff";
import { btn, fieldClass } from "@/lib/ui";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout · Axiom Research" }] }),
  component: CheckoutPage,
});

const STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(
  " ",
);

function CheckoutPage() {
  const navigate = useNavigate();
  const lines = useCart((s) => s.lines);
  const promoCode = useCart((s) => s.promoCode);
  const protection = useCart((s) => s.protection);
  const memberPlan = useCart((s) => s.memberPlan);
  const finishOrder = useCart((s) => s.finishOrder);
  const summary = summarize(lines, promoCode, protection, memberPlan);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("TX");
  const [zip, setZip] = useState("");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl">Your cart is empty.</h1>
        <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("solid", "mt-6")}>
          Shop compounds
        </Link>
      </div>
    );
  }

  function place(e: React.FormEvent) {
    e.preventDefault();
    const digits = card.replace(/\s/g, "");
    if (!email.includes("@") || name.trim().length < 2 || line1.trim().length < 4 || city.trim().length < 2) {
      setError("Check the email and shipping address.");
      return;
    }
    if (!/^\d{5}$/.test(zip)) {
      setError("Use a 5-digit ZIP.");
      return;
    }
    if (!/^\d{13,19}$/.test(digits) || !/^\d{2}\/\d{2}$/.test(exp) || !/^\d{3,4}$/.test(cvc)) {
      setError("Check the card number, expiry, and CVC. Nothing is stored.");
      return;
    }
    if (!agree) {
      setError("Confirm the research-use statement.");
      return;
    }
    const member = lines.find((l) => l.type === "member");
    const plan: PlanId | null = member && member.type === "member" ? member.plan : null;
    const items = lines.flatMap((line) => {
      if (line.type === "member") {
        return [
          {
            name: `${PLANS[line.plan].label} membership`,
            detail: line.cycle === "year" ? "Yearly" : "Monthly",
            qty: 1,
            total: PLANS[line.plan][line.cycle],
          },
        ];
      }
      const product = getProduct(line.slug);
      if (!product) return [];
      const unit = product.sizes.find((s) => s.mg === line.mg)?.price ?? 0;
      const rate = line.subscribe ? 0.2 : plan ? PLANS[plan].rate : 0;
      const best = Math.max(line.subscribe ? 0.2 : 0, plan ? PLANS[plan].rate : 0);
      return [
        {
          name: product.name,
          detail: `${sizeLabel(product, line.mg)}${line.subscribe ? " · monthly" : ""}`,
          qty: line.qty,
          total: Math.round(unit * line.qty * (1 - (rate > 0 || plan ? best : 0)) * 100) / 100,
        },
      ];
    });
    const id = `AX${Math.floor(10000 + Math.random() * 90000)}`;
    const cut = cutoffState(Date.now());
    const order: Order = {
      id,
      email: email.trim(),
      name: name.trim(),
      address: `${line1.trim()}, ${city.trim()}, ${state} ${zip}`,
      items,
      subtotal: summary.subtotal,
      discount: summary.discount,
      protection: summary.protect,
      total: summary.total,
      shipsToday: cut.shipsToday,
      created: Date.now(),
      memberPlan: plan,
    };
    saveOrder(order);
    finishOrder(plan);
    void navigate({ to: "/order/$id", params: { id } });
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <form onSubmit={place} className="space-y-4">
        <h1 className="font-serif text-4xl">Checkout</h1>
        <Field label="Email" value={email} onChange={setEmail} type="email" />
        <Field label="Full name" value={name} onChange={setName} />
        <Field label="Address" value={line1} onChange={setLine1} />
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="City" value={city} onChange={setCity} />
          <label className="block text-sm font-medium">
            State
            <select value={state} onChange={(e) => setState(e.target.value)} className={fieldClass + " mt-1 h-12"}>
              {STATES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <Field label="ZIP" value={zip} onChange={setZip} />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Card number" value={card} onChange={setCard} />
          <Field label="Expiry" value={exp} onChange={setExp} placeholder="MM/YY" />
          <Field label="CVC" value={cvc} onChange={setCvc} />
        </div>
        <p className="text-xs text-ink/50">Card details stay in this form. They are not saved.</p>
        <label className="flex gap-3 rounded-2xl border border-line bg-card p-4 text-sm">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 accent-pine" />
          I am 21 or older and I am buying for in vitro laboratory research only, not for human or veterinary use.
        </label>
        {error ? <p className="text-sm text-pine">{error}</p> : null}
        <button type="submit" className={btn("solid", "w-full")}>
          Place order · {money(summary.total)}
        </button>
      </form>
      <aside className="h-fit rounded-3xl border border-line bg-card p-5">
        <h2 className="font-sans text-lg font-medium">Order</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {lines.map((line) => {
            if (line.type === "member") {
              return (
                <li key={line.id} className="flex justify-between gap-3">
                  <span>
                    {PLANS[line.plan].label}
                    <span className="block text-ink/50">{line.cycle === "year" ? "Yearly" : "Monthly"}</span>
                  </span>
                  <span className="tabular-nums">{money(PLANS[line.plan][line.cycle])}</span>
                </li>
              );
            }
            const product = getProduct(line.slug);
            return (
              <li key={line.id} className="flex justify-between gap-3">
                <span>
                  {product?.name} × {line.qty}
                  <span className="block text-ink/50">
                    {product ? sizeLabel(product, line.mg) : ""}
                    {line.subscribe ? " · monthly" : ""}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
          <Row k="Subtotal" v={money(summary.subtotal)} />
          {summary.discount > 0 ? <Row k="Discount" v={`−${money(summary.discount)}`} /> : null}
          <Row k="Shipping" v="Free" />
          {summary.hasProduct ? <Row k="Shipping protection" v={money(summary.protect)} /> : null}
          <div className="flex justify-between pt-2 font-medium">
            <dt>Total</dt>
            <dd className="tabular-nums">{money(summary.total)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={fieldClass + " mt-1 h-12"}
      />
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <dt>{k}</dt>
      <dd className="tabular-nums">{v}</dd>
    </div>
  );
}
