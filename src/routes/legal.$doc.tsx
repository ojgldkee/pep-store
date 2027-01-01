import { createFileRoute, Link } from "@tanstack/react-router";

const DOCS: Record<string, { title: string; body: string[] }> = {
  disclaimer: {
    title: "Research disclaimer",
    body: [
      "All products sold by Axiom Research are intended strictly for in vitro laboratory research. They are not for human or veterinary use.",
      "Nothing on this site is medical advice, and nothing here is a drug, supplement, or cosmetic. Statements have not been evaluated by the U.S. Food and Drug Administration. Products are not intended to diagnose, treat, cure, or prevent any disease.",
      "By entering the site you confirm you are at least 21 and a qualified researcher.",
    ],
  },
  terms: {
    title: "Terms",
    body: [
      "You may buy only if you are 21 or older and you are purchasing for laboratory research. You are responsible for using materials in line with the laws where you work.",
      "Title to a lot passes when it leaves Austin. Risk of loss in transit is yours unless you kept shipping protection on the order.",
      "Membership discounts do not stack with subscribe & save. The larger of the two applies. Promo codes apply after that. We can refuse an order that looks like it is not for research.",
    ],
  },
  privacy: {
    title: "Privacy",
    body: [
      "Orders, messages, and the age confirmation are stored in this browser so the preview can remember your cart. We do not keep card numbers.",
      "If you write us, we use the name, email, and files you attach only to answer that note.",
      "Don’t send anything you wouldn’t want on a shared computer. Clearing site data removes the cart and past orders on this device.",
    ],
  },
  shipping: {
    title: "Shipping",
    body: [
      "Shipping is free on every order inside the United States. There is no minimum.",
      "The cutoff is 3:00 PM Eastern, every day. Orders in before then leave the same day. Orders after it leave the next day.",
      "Shipping protection is $4.95. It is selected in the cart and you can turn it off before you pay. It covers loss or damage in transit. It is not the 90-day satisfaction guarantee.",
    ],
  },
  guarantee: {
    title: "90-day satisfaction guarantee",
    body: [
      "If a lot does not match the certificate we published for it, you have 90 days from delivery. We replace the lot or refund the compound.",
      "Write support@axiomresearch.com with the order number, the lot, and what doesn’t match. Photos of the label help.",
      "The guarantee is about the certificate. It is not a promise about any use outside the laboratory, because these compounds are not for use outside the laboratory.",
    ],
  },
};

export const Route = createFileRoute("/legal/$doc")({
  component: LegalPage,
});

function LegalPage() {
  const { doc } = Route.useParams();
  const page = DOCS[doc];
  if (!page) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <h1 className="font-serif text-4xl">That page isn’t here.</h1>
        <Link to="/" className="mt-4 inline-block text-pine">
          Home
        </Link>
      </div>
    );
  }
  return (
    <article className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="font-serif text-5xl">{page.title}</h1>
      <div className="mt-6 space-y-4 text-ink/80">
        {page.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </article>
  );
}
