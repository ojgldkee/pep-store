import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/lib/cart";
import { PLANS, type Cycle, type PlanId } from "@/lib/commerce";
import { money } from "@/lib/commerce";
import { btn } from "@/lib/ui";

export const Route = createFileRoute("/membership")({
  head: () => ({ meta: [{ title: "Membership · Axiom Research" }] }),
  component: MembershipPage,
});

const PERKS: Record<"free" | PlanId, string[]> = {
  free: ["Full catalog", "Free shipping", "Certificate on every lot", "Same-day cutoff"],
  circle: ["10% off one-time orders", "Lot notices first", "Replies within one business day", "Everything in Researcher"],
  founder: ["15% off one-time orders", "First look when a lot is tight", "A direct line to the desk", "Everything in Circle"],
};

function MembershipPage() {
  const [annual, setAnnual] = useState(true);
  const addMember = useCart((s) => s.addMember);
  const cycle: Cycle = annual ? "year" : "month";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-center text-xs tracking-kicker text-ink/50">Membership</p>
      <h1 className="mx-auto mt-2 max-w-2xl text-center font-serif text-5xl leading-display">
        Get more out of every order.
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-ink/70">
        Member pricing does not stack with subscribe & save. The larger discount wins, then a promo code applies.
        Cancel anytime.
      </p>
      <div className="mt-8 flex justify-center">
        <div className="inline-flex rounded-full bg-ink/5 p-1">
          <button
            type="button"
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
            className={!annual ? "h-10 rounded-full bg-ink px-4 text-sm text-paper" : "h-10 rounded-full px-4 text-sm"}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
            className={annual ? "h-10 rounded-full bg-ink px-4 text-sm text-paper" : "h-10 rounded-full px-4 text-sm"}
          >
            Annual · 2 months on us
          </button>
        </div>
      </div>

      <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">
        <PlanCard
          name="Researcher"
          price="Free"
          note="No fee"
          perks={PERKS.free}
          action={
            <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("line", "w-full")}>
              Shop the catalog
            </Link>
          }
        />
        <PlanCard
          name="Circle"
          badge="Most chosen"
          price={money(PLANS.circle[cycle])}
          note={annual ? "2 months on us · $20 a month" : "Billed monthly"}
          perks={PERKS.circle}
          emphasized
          action={
            <button type="button" className={btn("solid", "w-full")} onClick={() => addMember("circle", cycle)}>
              Choose Circle
            </button>
          }
        />
        <PlanCard
          name="Founder"
          price={money(PLANS.founder[cycle])}
          note={annual ? "2 months on us · $60 a month" : "Billed monthly"}
          perks={PERKS.founder}
          action={
            <button type="button" className={btn("line", "w-full")} onClick={() => addMember("founder", cycle)}>
              Choose Founder
            </button>
          }
        />
      </div>

      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        <Note title="Pick a plan" body="Circle or Founder drops into the cart. Researcher is just the catalog, no fee." />
        <Note title="Price applies now" body="While the membership is in the cart, compound prices use that rate." />
        <Note title="Subscribe is separate" body="Subscribe & save is 20% and monthly. If that’s larger, it wins. They don’t stack." />
      </section>
    </div>
  );
}

function PlanCard({
  name,
  price,
  note,
  perks,
  action,
  badge,
  emphasized,
}: {
  name: string;
  price: string;
  note: string;
  perks: string[];
  action: React.ReactNode;
  badge?: string;
  emphasized?: boolean;
}) {
  return (
    <article className={emphasized ? "flex flex-col rounded-3xl border-2 border-ink bg-card p-6 lg:-translate-y-2" : "flex flex-col rounded-3xl border border-line bg-card p-6"}>
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-lg font-medium">{name}</h2>
        {badge ? <span className="rounded-full bg-ink px-2 py-1 text-xs text-paper">{badge}</span> : null}
      </div>
      <p className="mt-4 font-serif text-4xl">{price}</p>
      <p className="mt-1 text-sm text-ink/60">{note}</p>
      <ul className="mt-5 flex-1 space-y-2 text-sm">
        {perks.map((perk) => (
          <li key={perk} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
            {perk}
          </li>
        ))}
      </ul>
      <div className="mt-6">{action}</div>
    </article>
  );
}

function Note({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <h3 className="font-sans text-base font-medium">{title}</h3>
      <p className="mt-2 text-sm text-ink/70">{body}</p>
    </div>
  );
}
