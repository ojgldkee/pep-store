import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Minus, Plus, X } from "lucide-react";
import { coaFor, getProduct, relatedProducts, reviews, sizeLabel, type Product, type Review } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { money, productCharge, type PlanId } from "@/lib/commerce";
import { cutoffState } from "@/lib/cutoff";
import { cn } from "@/lib/cn";
import { btn } from "@/lib/ui";

export function useCutoff() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (now === null) return { ready: false as const, shipsToday: true, h: "00", m: "00", s: "00" };
  return { ready: true as const, ...cutoffState(now) };
}

export function TrustStars({ score, size = "md" }: { score: number; size?: "sm" | "md" | "lg" }) {
  const box = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-7 w-7" : "h-5 w-5";
  return (
    <span className="inline-flex gap-0.5" aria-label={`${score} out of 5 on Trustpilot`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, score - i));
        return (
          <span key={i} className={cn("relative overflow-hidden rounded-sm bg-star", box)}>
            <span className="absolute inset-y-0 left-0 bg-trust" style={{ width: `${fill * 100}%` }} />
            <svg viewBox="0 0 24 24" className="relative h-full w-full p-0.5 text-paper" aria-hidden>
              <path
                fill="currentColor"
                d="M12 2.4 14.6 8l6.2.9-4.5 4.3 1.1 6.1L12 16.6 6.6 19.3l1.1-6.1L3.2 8.9 9.4 8 12 2.4Z"
              />
            </svg>
          </span>
        );
      })}
    </span>
  );
}

export function TrustLockup({ score = 4.7, size = "md" }: { score?: number; size?: "sm" | "md" | "lg" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <TrustStars score={score} size={size} />
      <span className="text-sm font-medium text-trust">Trustpilot</span>
    </span>
  );
}

export function Photo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="grid aspect-square place-items-center bg-paper px-6 text-center">
        <div>
          <p className="font-serif text-3xl">{alt}</p>
          <p className="mt-2 text-xs tracking-kicker text-ink/50">AXIOM</p>
        </div>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className="aspect-square w-full object-contain"
      onError={() => setFailed(true)}
    />
  );
}

export function ProductCard({ product }: { product: Product }) {
  const addProduct = useCart((s) => s.addProduct);
  const mg = product.defaultMg;
  const charge = productCharge(product.slug, mg, 2, false, null);
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-card transition-transform duration-200 hover:-translate-y-0.5">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block overflow-hidden rounded-t-2xl bg-paper"
      >
        <Photo src={product.image} alt={product.name} />
        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-medium">
          USA made
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-medium">
          {product.purity ? "99%+ purity" : "Lab tested"}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs tracking-kicker text-ink/50">Research use only</p>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="font-sans text-lg font-medium">
          {product.name}
        </Link>
        <p className="text-sm text-ink/70">
          {sizeLabel(product, mg)} · {money(sizeOfPrice(product))}
        </p>
        <button
          type="button"
          className={btn("solid", "mt-auto w-full")}
          onClick={() => addProduct(product.slug, mg, 2, false)}
        >
          Add 2 · {money(charge.gross)}
        </button>
      </div>
    </article>
  );
}

function sizeOfPrice(product: Product) {
  return product.sizes.find((s) => s.mg === product.defaultMg)?.price ?? product.sizes[0].price;
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="w-80 shrink-0 rounded-2xl border border-line bg-card p-5">
      <TrustStars score={review.stars} size="sm" />
      <p className="mt-3 text-sm leading-relaxed">{review.text}</p>
      <p className="mt-4 text-sm font-medium">{review.name}</p>
    </article>
  );
}

export function ReviewMarquee() {
  const loop = [...reviews, ...reviews];
  return (
    <div className="marquee">
      <div className="marquee-track py-2">
        {loop.map((review, i) => (
          <div key={`${review.name}-${i}`} aria-hidden={i >= reviews.length ? true : undefined}>
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CoaDialog({
  product,
  mg,
  onClose,
}: {
  product: Product | null;
  mg: number;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;
  const coa = coaFor(product, mg);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-ink/50" aria-label="Close certificate" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="coa-title"
        className="relative max-h-full w-full max-w-lg overflow-y-auto rounded-3xl bg-card p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs tracking-kicker text-ink/50">Sable Analytical</p>
            <h2 id="coa-title" className="mt-1 font-serif text-3xl">
              Certificate of analysis
            </h2>
          </div>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5" onClick={onClose} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-4 font-serif text-5xl leading-none">{coa.purity ? `${coa.purity.toFixed(2)}%` : "Released"}</p>
        <p className="mt-1 text-sm text-ink/60">{coa.purity ? "Purity by HPLC" : "Solution lot, panel complete"}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-ink/50">Compound</dt>
            <dd className="font-medium">{product.name}</dd>
          </div>
          <div>
            <dt className="text-ink/50">Size</dt>
            <dd className="font-medium">{coa.content}</dd>
          </div>
          <div>
            <dt className="text-ink/50">Lot</dt>
            <dd className="font-medium">{coa.lot}</dd>
          </div>
          <div>
            <dt className="text-ink/50">Tested</dt>
            <dd className="font-medium">{coa.tested}</dd>
          </div>
        </dl>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {coa.rows.map((row) => (
            <li key={row.name} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span>
                <span className="font-medium">{row.name}</span>
                <span className="text-ink/50"> · {row.method}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-pine">
                <Check className="h-4 w-4" />
                {row.result}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-ink/60">
          10 of 10 passed. Independent laboratory panel for research documentation. Not a medical record. Research use only.
        </p>
      </div>
    </div>
  );
}

export function QtyStepper({
  qty,
  onChange,
  label = "Quantity",
}: {
  qty: number;
  onChange: (n: number) => void;
  label?: string;
}) {
  return (
    <div className="inline-flex h-11 items-center rounded-full border border-line bg-card">
      <button
        type="button"
        className="grid h-11 w-11 place-items-center"
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(1, qty - 1))}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        className="grid h-11 w-11 place-items-center"
        aria-label={`Increase ${label}`}
        onClick={() => onChange(Math.min(20, qty + 1))}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function AlsoBought({ slug }: { slug: string }) {
  const addProduct = useCart((s) => s.addProduct);
  const items = relatedProducts(slug, 4);
  return (
    <div>
      <h2 className="font-sans text-xl font-medium">Frequently researched together</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => {
          const mg = item.defaultMg;
          return (
            <article key={item.slug} className="rounded-2xl border border-line bg-card p-3">
              <Link to="/product/$slug" params={{ slug: item.slug }} className="block rounded-xl bg-paper">
                <Photo src={item.image} alt={item.name} />
              </Link>
              <p className="mt-2 text-sm font-medium">{item.name}</p>
              <p className="text-xs text-ink/60">{sizeLabel(item, mg)}</p>
              <button
                type="button"
                className={btn("line", "mt-2 h-10 w-full px-3 text-xs")}
                onClick={() => addProduct(item.slug, mg, 2, false)}
              >
                Add 2
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function productOrNull(slug: string) {
  return getProduct(slug);
}

export function planLabel(plan: PlanId | null) {
  if (plan === "founder") return "Founder price";
  if (plan === "circle") return "Circle price";
  return "";
}
