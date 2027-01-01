import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, Menu, Search, X } from "lucide-react";
import { getProduct, sizeLabel } from "@/lib/catalog";
import { useCart, useCount } from "@/lib/cart";
import { money, PLANS, productCharge, promoRate, summarize } from "@/lib/commerce";
import { cn } from "@/lib/cn";
import { btn, fieldClass } from "@/lib/ui";
import { AlsoBought, Photo, QtyStepper, useCutoff } from "./widgets";

function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", light ? "text-paper" : "text-ink")}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M9 23 16 8l7 15M12.2 18h7.6"
          fill="none"
          strokeWidth="1.8"
          className={light ? "stroke-ink" : "stroke-paper"}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl tracking-tight">Axiom</span>
        <span className={cn("mt-1 text-xs tracking-kicker", light ? "text-paper/60" : "text-ink/50")}>
          Research use only
        </span>
      </span>
    </span>
  );
}

function Announcement() {
  const cut = useCutoff();
  return (
    <div className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-0.5 px-4 py-2 sm:flex-row sm:justify-between">
        <p className="text-sm font-medium">Free shipping on every order</p>
        <p className="hidden text-sm text-paper/70 md:block">Family owned · 90-day satisfaction guarantee</p>
        <p className="text-xs tabular-nums text-paper/80 sm:text-sm">
          {cut.shipsToday ? "Ships today" : "Ships tomorrow"} · {cut.h}:{cut.m}:{cut.s}
        </p>
      </div>
    </div>
  );
}

function Header() {
  const navigate = useNavigate();
  const count = useCount();
  const setOpen = useCart((s) => s.setOpen);
  const [menu, setMenu] = useState(false);
  const [find, setFind] = useState(false);
  const [q, setQ] = useState("");
  const [searchReady, setSearchReady] = useState(false);

  useEffect(() => setSearchReady(true), []);

  function go(value: string) {
    setMenu(false);
    setFind(false);
    void navigate({ to: "/shop", search: { q: value, cat: "all" } });
  }

  return (
    <header className="border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/" className="shrink-0" onClick={() => setMenu(false)}>
          <Mark />
        </Link>
        <nav className="ml-4 hidden items-center gap-5 text-sm md:flex">
          <Link to="/shop" search={{ q: "", cat: "all" }} className="hover:text-pine">
            Shop
          </Link>
          <Link to="/quality" className="hover:text-pine">
            Quality
          </Link>
          <Link to="/membership" className="hover:text-pine">
            Membership
          </Link>
          <Link to="/about" className="hover:text-pine">
            About
          </Link>
          <Link to="/contact" className="hover:text-pine">
            Contact
          </Link>
          <Link to="/connect" className="hover:text-pine">
            WooCommerce
          </Link>
        </nav>
        {searchReady ? (
          <form
            className="ml-auto hidden md:block"
            onSubmit={(e) => {
              e.preventDefault();
              go(q);
            }}
          >
            <label className="relative block">
              <span className="sr-only">Search compounds</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search RETA, GHK-Cu"
                className="h-10 w-56 rounded-full border border-line bg-card pl-9 pr-3 text-sm outline-none focus-visible:border-pine"
              />
            </label>
          </form>
        ) : (
          <div className="ml-auto hidden h-10 w-56 md:block" />
        )}
        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center md:hidden"
            aria-label="Search"
            onClick={() => {
              setFind((v) => !v);
              setMenu(false);
            }}
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center"
            aria-label="Open cart"
            onClick={() => setOpen(true)}
          >
            <Bag />
            {count > 0 ? (
              <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-pine px-1 text-xs text-paper">
                {count}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center md:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => {
              setMenu((v) => !v);
              setFind(false);
            }}
          >
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {find ? (
        <form
          className="border-t border-line px-4 py-3 md:hidden"
          onSubmit={(e) => {
            e.preventDefault();
            go(q);
          }}
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search compounds"
            className={fieldClass + " h-12"}
            aria-label="Search compounds"
          />
        </form>
      ) : null}
      {menu ? (
        <nav className="flex flex-col gap-1 border-t border-line px-4 py-3 md:hidden">
          <Link to="/shop" search={{ q: "", cat: "all" }} className="h-11 py-2 text-lg" onClick={() => setMenu(false)}>
            Shop
          </Link>
          <Link to="/quality" className="h-11 py-2 text-lg" onClick={() => setMenu(false)}>
            Quality
          </Link>
          <Link to="/membership" className="h-11 py-2 text-lg" onClick={() => setMenu(false)}>
            Membership
          </Link>
          <Link to="/about" className="h-11 py-2 text-lg" onClick={() => setMenu(false)}>
            About
          </Link>
          <Link to="/contact" className="h-11 py-2 text-lg" onClick={() => setMenu(false)}>
            Contact
          </Link>
          <Link to="/connect" className="h-11 py-2 text-lg" onClick={() => setMenu(false)}>
            WooCommerce
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

function Bag() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper" data-app-shell="">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Mark light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
            Family-owned in Austin. Research compounds, ten tests on every peptide lot, free shipping.
          </p>
          <p className="mt-4 text-sm text-paper/70">support@axiomresearch.com</p>
        </div>
        <div>
          <p className="text-xs tracking-kicker text-paper/50">Shop</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/shop" search={{ q: "", cat: "all" }} className="hover:text-paper">
                All compounds
              </Link>
            </li>
            <li>
              <Link to="/quality" className="hover:text-paper">
                Quality & certificates
              </Link>
            </li>
            <li>
              <Link to="/membership" className="hover:text-paper">
                Membership
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-kicker text-paper/50">Help</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/contact" className="hover:text-paper">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/connect" className="hover:text-paper">
                WooCommerce
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-paper">
                About
              </Link>
            </li>
            <li>
              <Link to="/" hash="questions" className="hover:text-paper">
                Questions
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-kicker text-paper/50">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/legal/$doc" params={{ doc: "disclaimer" }} className="hover:text-paper">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link to="/legal/$doc" params={{ doc: "terms" }} className="hover:text-paper">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/legal/$doc" params={{ doc: "privacy" }} className="hover:text-paper">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/legal/$doc" params={{ doc: "shipping" }} className="hover:text-paper">
                Shipping
              </Link>
            </li>
            <li>
              <Link to="/legal/$doc" params={{ doc: "guarantee" }} className="hover:text-paper">
                90-day guarantee
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-paper/60">
          <p>
            USA made · 99%+ purity on every compound · Research use only. Products have not been evaluated by the
            U.S. Food and Drug Administration. Not for human or veterinary use. Not intended to diagnose, treat, cure,
            or prevent any disease.
          </p>
          <p className="mt-3">© 2027 Axiom Research · Austin, Texas</p>
        </div>
      </div>
    </footer>
  );
}

function AgeGate() {
  const hydrate = useCart((s) => s.hydrate);
  const [verified, setVerified] = useState<boolean | null>(null);
  const [age, setAge] = useState(false);
  const [research, setResearch] = useState(false);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    hydrate();
    setVerified(localStorage.getItem("axiom-gate") === "1");
  }, [hydrate]);

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-app-shell]");
    nodes.forEach((node) => {
      if (verified === true) node.removeAttribute("inert");
      else node.setAttribute("inert", "");
    });
  }, [verified]);

  useEffect(() => {
    if (verified === true) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [verified]);

  if (verified === true) return null;

  function accept() {
    if (!age || !research) return;
    localStorage.setItem("axiom-gate", "1");
    setVerified(true);
  }

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-paper text-ink lg:grid lg:grid-cols-2 lg:overflow-hidden">
      <div className="hidden flex-col justify-between bg-ink p-12 text-paper lg:flex">
        <Mark light />
        <div>
          <p className="font-serif text-5xl leading-display">For the bench, not the body.</p>
          <p className="mt-4 max-w-sm text-paper/70">
            Research compounds with a ten-test certificate on every lot. Average purity 99.648%.
          </p>
        </div>
        <p className="text-sm text-paper/50">Family owned · Austin, Texas</p>
      </div>
      <div className="flex min-h-full flex-col justify-center px-5 py-6 sm:px-12 sm:py-10">
        <div className="lg:hidden">
          <Mark />
        </div>
        {verified === null ? <div className="mt-16 h-40" /> : null}
        {verified === false && !exit ? (
          <div className="mx-auto mt-6 w-full max-w-md lg:mt-0">
            <h1 className="font-serif text-3xl leading-display sm:text-4xl">Researcher verification</h1>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Axiom supplies research compounds for in vitro laboratory work only. Confirm before you continue.
            </p>
            <label className="mt-4 flex cursor-pointer gap-3 rounded-2xl border border-line bg-card p-3">
              <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} className="mt-0.5 h-5 w-5 accent-pine" />
              <span className="text-sm">I am at least 21 years of age.</span>
            </label>
            <label className="mt-2 flex cursor-pointer gap-3 rounded-2xl border border-line bg-card p-3">
              <input
                type="checkbox"
                checked={research}
                onChange={(e) => setResearch(e.target.checked)}
                className="mt-0.5 h-5 w-5 accent-pine"
              />
              <span className="text-sm">
                I am a qualified researcher buying for laboratory research only — not for human or veterinary use.
              </span>
            </label>
            <button type="button" className={btn("solid", "mt-3 w-full")} disabled={!age || !research} onClick={accept}>
              Enter Axiom
            </button>
            <button type="button" className="mt-3 text-sm text-pine" onClick={() => setExit(true)}>
              Not a researcher? Exit
            </button>
            <p className="mt-3 text-xs leading-relaxed text-ink/60">
              By continuing you confirm the statements above. Products are for laboratory research only, not for human
              or veterinary use, and have not been evaluated by the FDA.
            </p>
          </div>
        ) : null}
        {verified === false && exit ? (
          <div className="mx-auto mt-10 w-full max-w-md lg:mt-0">
            <h1 className="font-serif text-4xl leading-display">This catalog stops here.</h1>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Axiom is limited to qualified researchers, 21 and older. The compounds are not for human or veterinary use.
            </p>
            <button type="button" className={btn("line", "mt-6")} onClick={() => setExit(false)}>
              Back
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function CartDrawer() {
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const lines = useCart((s) => s.lines);
  const promoCode = useCart((s) => s.promoCode);
  const promoDraft = useCart((s) => s.promoDraft);
  const promoError = useCart((s) => s.promoError);
  const protection = useCart((s) => s.protection);
  const memberPlan = useCart((s) => s.memberPlan);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const setProtection = useCart((s) => s.setProtection);
  const setPromoDraft = useCart((s) => s.setPromoDraft);
  const applyPromo = useCart((s) => s.applyPromo);
  const clearPromo = useCart((s) => s.clearPromo);
  const count = useCount();
  const summary = summarize(lines, promoCode, protection, memberPlan);
  const suggest = lines.find((l) => l.type === "product");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Close cart" onClick={() => setOpen(false)} />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-card" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-3xl">Your cart ({count})</h2>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Close" onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-2">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-3xl">Nothing here yet.</p>
              <button type="button" className={btn("solid", "mt-6")} onClick={() => setOpen(false)}>
                Continue shopping
              </button>
            </div>
          ) : (
            <ul>
              {lines.map((line) => {
                if (line.type === "member") {
                  const price = PLANS[line.plan][line.cycle];
                  return (
                    <li key={line.id} className="flex gap-3 border-b border-line py-4">
                      <div className="grid h-16 w-16 place-items-center rounded-xl bg-paper font-serif text-lg">Ax</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between gap-3">
                          <p className="font-medium">{PLANS[line.plan].label} membership</p>
                          <p className="tabular-nums">{money(price)}</p>
                        </div>
                        <p className="text-sm text-ink/60">{line.cycle === "year" ? "Billed yearly" : "Billed monthly"}</p>
                        <button type="button" className="mt-2 text-sm text-ink/60 underline" onClick={() => remove(line.id)}>
                          Remove
                        </button>
                      </div>
                    </li>
                  );
                }
                const product = getProduct(line.slug);
                if (!product) return null;
                const charge = productCharge(line.slug, line.mg, line.qty, line.subscribe, summary.plan);
                return (
                  <li key={line.id} className="flex gap-3 border-b border-line py-4">
                    <Link to="/product/$slug" params={{ slug: product.slug }} onClick={() => setOpen(false)} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-paper">
                      <Photo src={product.image} alt="" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-3">
                        <p className="font-medium">{product.name}</p>
                        <p className="tabular-nums">{money(charge.net)}</p>
                      </div>
                      <p className="text-sm text-ink/60">
                        {sizeLabel(product, line.mg)}
                        {charge.kind === "subscribe" ? " · Monthly · 20% off" : charge.kind === "member" ? " · Member price" : ""}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <QtyStepper qty={line.qty} onChange={(n) => setQty(line.id, n)} label={product.name} />
                        <button type="button" className="text-sm text-ink/60 underline" onClick={() => remove(line.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          {suggest ? (
            <div className="py-5">
              <AlsoBought slug={suggest.slug} />
            </div>
          ) : null}
        </div>
        {lines.length > 0 ? (
          <div className="border-t border-line px-5 py-4">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                applyPromo();
              }}
            >
              <input
                value={promoDraft}
                onChange={(e) => setPromoDraft(e.target.value)}
                placeholder="Promo code"
                aria-label="Promo code"
                className={fieldClass + " h-11"}
              />
              <button type="submit" className={btn("line", "shrink-0 px-4")}>
                Apply
              </button>
            </form>
            {promoError ? <p className="mt-2 text-sm text-pine">{promoError}</p> : null}
            {promoCode ? (
              <p className="mt-2 flex items-center justify-between text-sm">
                <span>{promoCode} applied · {Math.round(promoRate(promoCode) * 100)}% off</span>
                <button type="button" className="underline" onClick={clearPromo}>
                  Remove
                </button>
              </p>
            ) : null}
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-pine" /> Free shipping included
                </span>
                <span>Free</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">{money(summary.subtotal)}</span>
              </div>
              {summary.subscribeOff > 0 ? (
                <div className="flex justify-between">
                  <span>Subscribe & save</span>
                  <span className="tabular-nums">−{money(summary.subscribeOff)}</span>
                </div>
              ) : null}
              {summary.memberOff > 0 ? (
                <div className="flex justify-between">
                  <span>{summary.member ? PLANS[summary.member.plan].label : "Member"} price</span>
                  <span className="tabular-nums">−{money(summary.memberOff)}</span>
                </div>
              ) : null}
              {summary.promoOff > 0 ? (
                <div className="flex justify-between">
                  <span>{promoCode}</span>
                  <span className="tabular-nums">−{money(summary.promoOff)}</span>
                </div>
              ) : null}
              {summary.hasProduct ? (
                <label className="flex cursor-pointer items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={protection}
                      onChange={(e) => setProtection(e.target.checked)}
                      className="h-4 w-4 accent-pine"
                    />
                    Shipping protection
                  </span>
                  <span className="tabular-nums">{money(summary.protect)}</span>
                </label>
              ) : null}
              <div className="flex justify-between pt-2 text-base font-medium">
                <span>Total</span>
                <span className="tabular-nums">{money(summary.total)}</span>
              </div>
            </div>
            <Link to="/checkout" className={btn("solid", "mt-4 w-full")} onClick={() => setOpen(false)}>
              Proceed to checkout
            </Link>
            <p className="mt-3 text-center text-xs text-ink/50">Research use only · 21+ · Not for human use</p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <AgeGate />
      <div className="sticky top-0 z-40" data-app-shell="">
        <Announcement />
        <Header />
      </div>
      <CartDrawer />
      <main id="main" className="flex-1" data-app-shell="">
        {children}
      </main>
      <Footer />
    </div>
  );
}
