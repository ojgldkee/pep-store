import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CATEGORIES, filterProducts } from "@/lib/catalog";
import { fieldClass } from "@/lib/ui";
import { ProductCard } from "@/components/widgets";

type ShopSearch = { q: string; cat: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    q: typeof search.q === "string" ? search.q : "",
    cat: typeof search.cat === "string" ? search.cat : "all",
  }),
  head: () => ({ meta: [{ title: "Shop · Axiom Research" }] }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const cat = CATEGORIES.some((c) => c.id === search.cat) ? search.cat : "all";
  const items = filterProducts(search.q, cat);

  function update(next: Partial<ShopSearch>) {
    void navigate({
      to: "/shop",
      search: { q: next.q ?? search.q, cat: next.cat ?? cat },
      replace: true,
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs tracking-kicker text-ink/50">Catalog</p>
      <h1 className="mt-2 font-serif text-5xl">Research compounds</h1>
      <p className="mt-3 max-w-xl text-ink/70">
        Every peptide is above 99% purity. USA finished. Research use only. Free shipping.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={search.q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="Search RETA, GHK-Cu, BPC…"
          aria-label="Search the catalog"
          className={fieldClass + " h-12 sm:max-w-sm"}
        />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => update({ cat: c.id })}
              className={
                cat === c.id
                  ? "h-10 rounded-full bg-ink px-4 text-sm text-paper"
                  : "h-10 rounded-full border border-line bg-card px-4 text-sm"
              }
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-ink/50">{items.length} compounds</p>
      {items.length === 0 ? (
        <div className="py-16">
          <p className="font-serif text-3xl">Nothing matches that.</p>
          <button type="button" className="mt-4 text-sm text-pine" onClick={() => update({ q: "", cat: "all" })}>
            Clear search
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
