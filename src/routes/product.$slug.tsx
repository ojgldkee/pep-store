import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { coaFor, getProduct, sizeLabel } from "@/lib/catalog";
import { useCart, usePlan } from "@/lib/cart";
import { money, productCharge } from "@/lib/commerce";
import { btn } from "@/lib/ui";
import { AlsoBought, CoaDialog, Photo, QtyStepper, TrustLockup, useCutoff } from "@/components/widgets";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => ({ meta: [{ title: `${params.slug} · Axiom Research` }] }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  return <ProductView key={slug} slug={slug} />;
}

function ProductView({ slug }: { slug: string }) {
  const product = getProduct(slug);
  const [mg, setMg] = useState(product?.defaultMg ?? 5);
  const [qty, setQty] = useState(2);
  const [subscribe, setSubscribe] = useState(false);
  const [coa, setCoa] = useState(false);
  const addProduct = useCart((s) => s.addProduct);
  const plan = usePlan();
  const cut = useCutoff();

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24">
        <h1 className="font-serif text-4xl">That compound isn’t in the catalog.</h1>
        <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("solid", "mt-6")}>
          Back to shop
        </Link>
      </div>
    );
  }

  const activeMg = product.sizes.some((s) => s.mg === mg) ? mg : product.defaultMg;
  const charge = productCharge(product.slug, activeMg, qty, subscribe, plan);
  const one = productCharge(product.slug, activeMg, 1, subscribe, plan);
  const report = coaFor(product, activeMg);
  const reason =
    charge.kind === "subscribe" ? "Subscribe & save 20%" : charge.kind === "member" ? "Member price" : null;

  return (
    <div className="pb-24 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-8 lg:grid-cols-2 lg:py-14">
        <div className="relative rounded-3xl bg-paper">
          <Photo src={product.image} alt={product.name} />
          <span className="absolute left-4 top-4 rounded-full bg-card px-3 py-1 text-xs font-medium">USA made</span>
          <span className="absolute right-4 top-4 rounded-full bg-card px-3 py-1 text-xs font-medium">
            {product.purity ? "99%+ purity" : "Lab tested"}
          </span>
        </div>
        <div>
          <p className="text-xs tracking-kicker text-ink/50">Research use only</p>
          <h1 className="mt-2 font-serif text-5xl">{product.name}</h1>
          {product.aka ? <p className="mt-2 text-sm text-ink/60">Also searched as {product.aka}</p> : null}
          <div className="mt-3 flex items-center gap-3">
            <TrustLockup size="sm" />
            <span className="text-sm text-ink/60">4.7</span>
          </div>
          <p className="mt-4 text-ink/70">{product.blurb}</p>
          <p className="mt-2 text-sm text-pine">In stock · lot {report.lot}</p>

          {product.sizes.length > 1 ? (
            <div className="mt-6">
              <p className="text-xs tracking-kicker text-ink/50">Size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s.mg}
                    type="button"
                    aria-pressed={activeMg === s.mg}
                    onClick={() => setMg(s.mg)}
                    className={
                      activeMg === s.mg
                        ? "h-10 rounded-full bg-ink px-4 text-sm text-paper"
                        : "h-10 rounded-full border border-line bg-card px-4 text-sm"
                    }
                  >
                    {sizeLabel(product, s.mg)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-6 text-sm text-ink/60">{sizeLabel(product, activeMg)}</p>
          )}

          <div className="mt-6">
            <p className="font-serif text-4xl tabular-nums">{money(charge.net)}</p>
            {charge.rate > 0 ? (
              <p className="text-sm text-ink/60">
                <span className="line-through">{money(charge.gross)}</span>
                <span className="ml-2">{reason}</span>
              </p>
            ) : (
              <p className="text-sm text-ink/60">
                {qty} × {sizeLabel(product, activeMg)} · {money(one.gross)} each
              </p>
            )}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => {
              const preset = productCharge(product.slug, activeMg, n, subscribe, plan);
              return (
                <button
                  key={n}
                  type="button"
                  aria-pressed={qty === n}
                  onClick={() => setQty(n)}
                  className={
                    qty === n
                      ? "rounded-2xl border-2 border-ink bg-card px-2 py-3 text-left"
                      : "rounded-2xl border border-line bg-card px-2 py-3 text-left"
                  }
                >
                  <span className="block text-sm font-medium">Buy {n}</span>
                  <span className="mt-1 block text-sm tabular-nums">{money(preset.net)}</span>
                  {n === 2 ? <span className="mt-1 block text-xs text-ink/50">Most chosen</span> : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={subscribe}
            onClick={() => setSubscribe((v) => !v)}
            className={
              subscribe
                ? "mt-3 flex w-full items-center justify-between rounded-2xl border border-pine bg-pine/5 px-4 py-3 text-left"
                : "mt-3 flex w-full items-center justify-between rounded-2xl border border-line bg-card px-4 py-3 text-left"
            }
          >
            <span>
              <span className="block font-medium">Subscribe & save 20%</span>
              <span className="mt-1 block text-sm text-ink/60">
                Any quantity, delivered every month. Off until you choose it.
              </span>
            </span>
            <span
              className={
                subscribe
                  ? "grid h-7 w-12 shrink-0 place-items-end rounded-full bg-pine p-1"
                  : "grid h-7 w-12 shrink-0 place-items-start rounded-full bg-line p-1"
              }
              aria-hidden
            >
              <span className="h-5 w-5 rounded-full bg-card" />
            </span>
          </button>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <QtyStepper qty={qty} onChange={setQty} />
            <button
              type="button"
              className={btn("solid", "flex-1")}
              onClick={() => addProduct(product.slug, activeMg, qty, subscribe)}
            >
              Add to cart
            </button>
          </div>
          <button type="button" className={btn("line", "mt-3 w-full")} onClick={() => setCoa(true)}>
            View certificate
          </button>

          <ul className="mt-6 space-y-2 text-sm text-ink/70">
            <li>
              {cut.shipsToday ? "Ships today" : "Ships tomorrow"} if you order within {cut.h}:{cut.m}:{cut.s}. Cutoff is
              3:00 PM Eastern, every day.
            </li>
            <li>Free shipping on every order.</li>
            <li>90-day satisfaction guarantee if the lot misses its certificate.</li>
            <li>USA made · {product.purity ? "99%+ purity" : "Lab tested"} · Research use only.</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-14 px-4 pb-16">
        <AlsoBought slug={product.slug} />
        <section>
          <h2 className="font-serif text-3xl">This lot</h2>
          <p className="mt-2 text-sm text-ink/60">
            {report.lot} · tested {report.tested} · 10 of 10 passed
          </p>
          <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-card">
            {report.rows.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span>
                  {row.name} <span className="text-ink/50">· {row.method}</span>
                </span>
                <span className="text-pine">{row.result}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="grid gap-3 rounded-2xl border border-line bg-card p-4 text-sm sm:grid-cols-4">
          <Spec k="Compound" v={product.name} />
          <Spec k="Form" v={product.form} />
          <Spec k="Purity" v={product.purity ? `${product.purity.toFixed(2)}%` : "Solution panel"} />
          <Spec k="Finish" v="USA" />
        </section>
        <p className="text-sm leading-relaxed text-ink/70">
          Sold for in vitro laboratory research only. Not for human or veterinary use. Not a drug, supplement, or
          cosmetic. Not evaluated by the FDA.
        </p>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card p-3 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{product.name}</p>
            <p className="text-sm tabular-nums">{money(charge.net)}</p>
          </div>
          <button
            type="button"
            className={btn("solid", "ml-auto")}
            onClick={() => addProduct(product.slug, activeMg, qty, subscribe)}
          >
            Add to cart
          </button>
        </div>
      </div>
      <CoaDialog product={coa ? product : null} mg={activeMg} onClose={() => setCoa(false)} />
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="text-ink/50">{k}</p>
      <p className="font-medium">{v}</p>
    </div>
  );
}
