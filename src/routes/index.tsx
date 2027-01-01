import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { faqs, products, TESTS } from "@/lib/catalog";
import { btn } from "@/lib/ui";
import { ProductCard, ReviewMarquee, TrustLockup, useCutoff } from "@/components/widgets";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const featured = products.filter((p) => p.featured);
  const cut = useCutoff();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-xs tracking-kicker text-ink/50">Family owned · Austin</p>
          <h1 className="mt-3 font-serif text-5xl leading-display sm:text-6xl">Ten tests. Then it ships.</h1>
          <p className="mt-4 max-w-md text-lg text-ink/70">
            Research compounds finished in the US. Average purity 99.648%. Free shipping. Same-day dispatch before
            3:00 PM Eastern.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("solid")}>
              Shop compounds
            </Link>
            <Link to="/quality" className={btn("line")}>
              Read a certificate
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink/70">
            <span>USA made</span>
            <span className="text-ink/30">·</span>
            <span>99%+ purity</span>
            <span className="text-ink/30">·</span>
            <TrustLockup size="sm" />
          </div>
        </div>
        <div className="relative">
          <img
            src="/media/hero.jpg"
            alt="Three research vials on a dark stone surface"
            className="aspect-video w-full rounded-3xl object-cover"
          />
          <div className="absolute bottom-4 left-4 rounded-2xl bg-card/95 px-4 py-3 shadow-sm">
            <p className="font-serif text-3xl italic leading-none">99.648%</p>
            <p className="mt-1 text-xs text-ink/60">Average purity, trailing twelve months</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-6 text-sm sm:grid-cols-4">
          <Stat k="99.648%" v="Average purity" />
          <Stat k="10×" v="Tests per lot" />
          <Stat k="4.7 / 5" v="Trustpilot" />
          <Stat k="90 days" v="Satisfaction guarantee" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl">Compounds</h2>
            <p className="mt-2 text-ink/70">Ten-test release. USA finished. Research use only.</p>
          </div>
          <Link to="/shop" search={{ q: "", cat: "all" }} className="hidden text-sm text-pine sm:inline">
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs tracking-kicker text-paper/50">The panel</p>
          <h2 className="mt-2 max-w-xl font-serif text-4xl">Every compound. Ten checks. No exceptions.</h2>
          <p className="mt-3 max-w-xl text-paper/70">
            A lot ships when all ten come back in spec. The trailing average across released peptide lots is 99.648% purity.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {TESTS.map((test, i) => (
              <li key={test.key} className="rounded-2xl border border-paper/10 bg-paper/5 p-4">
                <p className="text-xs text-paper/50">0{i + 1}</p>
                <p className="mt-1 font-medium">
                  {test.name} <span className="text-paper/50">· {test.method}</span>
                </p>
                <p className="mt-1 text-sm text-paper/70">{test.detail}</p>
              </li>
            ))}
          </ul>
          <Link to="/quality" className={btn("paper", "mt-8")}>
            Open the certificate library
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-kicker text-ink/50">Dispatch</p>
          <h2 className="mt-2 font-serif text-4xl">Same-day, if you beat 3 PM Eastern.</h2>
          <p className="mt-3 max-w-md text-ink/70">
            Every day. Orders in before the cutoff leave today. After it, they leave tomorrow. Shipping is free either way.
          </p>
          <p className="mt-6 text-sm font-medium">{cut.shipsToday ? "Ships today" : "Ships tomorrow"}</p>
          <div className="mt-3 flex gap-3">
            <Time n={cut.h} label="hrs" />
            <Time n={cut.m} label="min" />
            <Time n={cut.s} label="sec" />
          </div>
          <ul className="mt-6 space-y-2 text-sm text-ink/70">
            <li>Packed in Austin by the family that owns the lab.</li>
            <li>Tracking when it leaves.</li>
            <li>90-day satisfaction guarantee if the lot misses the certificate.</li>
          </ul>
        </div>
        <img src="/media/box.jpg" alt="Open box with three research vials" className="w-full rounded-3xl object-cover" />
      </section>

      <section className="border-y border-line py-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4">
          <div>
            <h2 className="font-serif text-4xl">What researchers write</h2>
            <div className="mt-3 flex items-center gap-3">
              <TrustLockup />
              <span className="text-sm text-ink/60">4.7 out of 5</span>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <ReviewMarquee />
        </div>
      </section>

      <section id="questions" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-serif text-4xl">Good questions.</h2>
          <p className="mt-3 text-ink/70">Straight answers. If yours isn’t here, write us.</p>
          <Link to="/contact" className={btn("solid", "mt-6")}>
            Contact
          </Link>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item, i) => {
            const on = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : i)}
                >
                  <span className="font-medium">{item.q}</span>
                  <span className="text-ink/40">{on ? "–" : "+"}</span>
                </button>
                {on ? <p className="pb-4 text-sm leading-relaxed text-ink/70">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="font-serif text-4xl">The certificate ships with the compound.</h2>
          <p className="mt-3 text-paper/70">Free shipping. Same-day before 3 PM Eastern. 90 days if the lot doesn’t match.</p>
          <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("paper", "mt-6")}>
            Shop compounds
          </Link>
        </div>
      </section>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="font-serif text-2xl">{k}</p>
      <p className="text-ink/60">{v}</p>
    </div>
  );
}

function Time({ n, label }: { n: string; label: string }) {
  return (
    <div className="min-w-16 rounded-2xl border border-line bg-card px-3 py-2 text-center">
      <p className="font-serif text-3xl tabular-nums leading-none">{n}</p>
      <p className="mt-1 text-xs text-ink/50">{label}</p>
    </div>
  );
}
