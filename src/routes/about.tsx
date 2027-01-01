import { createFileRoute, Link } from "@tanstack/react-router";
import { btn } from "@/lib/ui";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About · Axiom Research" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-xs tracking-kicker text-ink/50">About</p>
      <h1 className="mt-2 font-serif text-5xl leading-display">Family owned. Austin. Ten tests or it stays.</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80">
        <p>
          Axiom Research is a family-owned supplier of research compounds. We started it because the certificates we were
          buying for our own bench were a purity number and a signature nobody could trace.
        </p>
        <p>
          The release rule is simple. Ten tests — purity, net content, identity, endotoxin, a fentanyl screen, sterility,
          pH, heavy metals, residual solvents, and water content — or the lot does not ship. The trailing average on
          released peptide lots is 99.648% purity. Every compound in the catalog is above 99%.
        </p>
        <p>
          Orders placed before 3:00 PM Eastern leave the same day, every day. Shipping is free. If a lot does not match
          the certificate, the 90-day satisfaction guarantee covers a replacement or a refund.
        </p>
        <p>Research use only. Not for human or veterinary use.</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("solid")}>
          Shop compounds
        </Link>
        <Link to="/quality" className={btn("line")}>
          See the panel
        </Link>
      </div>
    </div>
  );
}
