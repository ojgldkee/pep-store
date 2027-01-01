import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products, TESTS, type Product } from "@/lib/catalog";
import { CoaDialog } from "@/components/widgets";

export const Route = createFileRoute("/quality")({
  head: () => ({ meta: [{ title: "Quality · Axiom Research" }] }),
  component: QualityPage,
});

function QualityPage() {
  const [pick, setPick] = useState<Product | null>(null);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-xs tracking-kicker text-ink/50">Quality</p>
        <h1 className="mt-2 max-w-2xl font-serif text-5xl leading-display">The lot doesn’t ship until the panel does.</h1>
        <p className="mt-4 max-w-xl text-lg text-ink/70">
          Average purity on released peptide lots: 99.648%. Every compound is above 99%. You can open the certificate before you buy.
        </p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl border border-line bg-card p-5">
            <p className="font-serif text-3xl">1</p>
            <p className="mt-2 font-medium">Open the library</p>
            <p className="mt-1 text-sm text-ink/70">Pick the compound. The current lot is the one we would ship.</p>
          </li>
          <li className="rounded-2xl border border-line bg-card p-5">
            <p className="font-serif text-3xl">2</p>
            <p className="mt-2 font-medium">Match the size</p>
            <p className="mt-1 text-sm text-ink/70">Net content is reported against the vial you are looking at.</p>
          </li>
          <li className="rounded-2xl border border-line bg-card p-5">
            <p className="font-serif text-3xl">3</p>
            <p className="mt-2 font-medium">Read all ten</p>
            <p className="mt-1 text-sm text-ink/70">Purity is one line. Identity, endotoxin, metals, and the rest are on the same page.</p>
          </li>
        </ol>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-serif text-4xl">Ten tests</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {TESTS.map((test, i) => (
              <li key={test.key} className="rounded-2xl border border-paper/10 p-4">
                <p className="text-xs text-paper/50">0{i + 1} · {test.method}</p>
                <p className="mt-1 font-medium">{test.name}</p>
                <p className="mt-1 text-sm text-paper/70">{test.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-serif text-4xl">Certificate library</h2>
        <p className="mt-2 text-sm text-ink/60">Research use only. Sample of the report released with the current lot.</p>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {products.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-ink/60">
                  {p.lot} · {p.tested}
                  {p.purity ? ` · ${p.purity.toFixed(2)}%` : " · solution panel"}
                </p>
              </div>
              <button type="button" className="h-10 rounded-full border border-line px-4 text-sm" onClick={() => setPick(p)}>
                View certificate
              </button>
            </li>
          ))}
        </ul>
      </section>
      <CoaDialog product={pick} mg={pick?.defaultMg ?? 0} onClose={() => setPick(null)} />
    </div>
  );
}
