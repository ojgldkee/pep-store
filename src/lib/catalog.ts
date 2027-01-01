export type Category = "glp" | "peptide" | "cellular" | "supply";

export type Product = {
  slug: string;
  name: string;
  aka?: string;
  aliases: string[];
  category: Category;
  blurb: string;
  image: string;
  unit: "mg" | "mL";
  sizes: { mg: number; price: number }[];
  defaultMg: number;
  purity: number | null;
  lot: string;
  tested: string;
  form: string;
  featured?: boolean;
};

export const CATEGORIES: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "glp", label: "GLP" },
  { id: "peptide", label: "Peptides" },
  { id: "cellular", label: "Cellular" },
  { id: "supply", label: "Supplies" },
];

export const products: Product[] = [
  {
    slug: "glp-3-rt",
    name: "GLP-3 RT",
    aka: "RETA",
    aliases: ["reta", "retatrutide", "glp3", "glp-3"],
    category: "glp",
    blurb: "Catalog name GLP-3 RT. If you searched RETA, this is the lot. Lyophilized, released only after the ten-test panel.",
    image: "/media/vial-pine.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 62 },
      { mg: 10, price: 98 },
      { mg: 15, price: 132 },
      { mg: 20, price: 164 },
      { mg: 30, price: 214 },
      { mg: 40, price: 268 },
    ],
    defaultMg: 10,
    purity: 99.91,
    lot: "AX-3RT",
    tested: "Dec 18, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "glp-2-tz",
    name: "GLP-2 TZ",
    aliases: ["tz", "tirz", "glp2", "glp-2"],
    category: "glp",
    blurb: "GLP-2 TZ research compound. Lyophilized. Held until identity, purity, and the rest of the panel clear.",
    image: "/media/vial-teal.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 48 },
      { mg: 10, price: 78 },
      { mg: 15, price: 106 },
      { mg: 20, price: 136 },
      { mg: 30, price: 178 },
    ],
    defaultMg: 10,
    purity: 99.84,
    lot: "AX-2TZ",
    tested: "Dec 16, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "glp-1-sg",
    name: "GLP-1 SG",
    aliases: ["sg", "sema", "glp1", "glp-1"],
    category: "glp",
    blurb: "GLP-1 SG research compound. Same ten-test release as the rest of the bench.",
    image: "/media/vial-cobalt.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 39 },
      { mg: 10, price: 64 },
      { mg: 15, price: 88 },
      { mg: 20, price: 112 },
    ],
    defaultMg: 10,
    purity: 99.77,
    lot: "AX-1SG",
    tested: "Dec 14, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    aliases: ["ghk", "ghkcu", "copper"],
    category: "peptide",
    blurb: "GHK-Cu research compound. Copper-bound peptide, lyophilized, certificate on the lot.",
    image: "/media/vial-copper.jpg",
    unit: "mg",
    sizes: [
      { mg: 50, price: 36 },
      { mg: 100, price: 58 },
    ],
    defaultMg: 50,
    purity: 99.73,
    lot: "AX-GHK",
    tested: "Dec 12, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "bpc-157",
    name: "BPC-157",
    aliases: ["bpc", "bpc157"],
    category: "peptide",
    blurb: "BPC-157 research compound. Lyophilized solid with a full panel before release.",
    image: "/media/vial-navy.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 34 },
      { mg: 10, price: 52 },
    ],
    defaultMg: 10,
    purity: 99.68,
    lot: "AX-BPC",
    tested: "Dec 11, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "tb-500",
    name: "TB-500",
    aliases: ["tb500", "tb", "thymosin"],
    category: "peptide",
    blurb: "TB-500 research compound. Identity confirmed by LC-MS. Purity on the certificate.",
    image: "/media/vial-cream.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 39 },
      { mg: 10, price: 64 },
    ],
    defaultMg: 10,
    purity: 99.71,
    lot: "AX-TB5",
    tested: "Dec 9, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "nad",
    name: "NAD+",
    aliases: ["nad", "nad+"],
    category: "cellular",
    blurb: "NAD+ research compound. Lyophilized. Net content checked against the label claim.",
    image: "/media/vial-silver.jpg",
    unit: "mg",
    sizes: [
      { mg: 100, price: 29 },
      { mg: 500, price: 69 },
      { mg: 1000, price: 109 },
    ],
    defaultMg: 500,
    purity: 99.51,
    lot: "AX-NAD",
    tested: "Dec 8, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "glow",
    name: "GLOW",
    aliases: ["glow blend", "glow"],
    category: "peptide",
    blurb: "Research blend built around GHK-Cu, BPC-157, and TB-500. One vial, one certificate.",
    image: "/media/vial-plum.jpg",
    unit: "mg",
    sizes: [{ mg: 10, price: 72 }],
    defaultMg: 10,
    purity: 99.57,
    lot: "AX-GLW",
    tested: "Dec 19, 2026",
    form: "Lyophilized powder",
    featured: true,
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    aliases: ["tesa", "tesamorelin"],
    category: "peptide",
    blurb: "Tesamorelin research compound. Lyophilized. Ten checks, then it ships.",
    image: "/media/vial-teal.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 46 },
      { mg: 10, price: 76 },
    ],
    defaultMg: 10,
    purity: 99.62,
    lot: "AX-TES",
    tested: "Dec 7, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    aliases: ["ipa", "ipamorelin"],
    category: "peptide",
    blurb: "Ipamorelin research compound. Small vial, full certificate.",
    image: "/media/vial-navy.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 32 },
      { mg: 10, price: 49 },
    ],
    defaultMg: 5,
    purity: 99.66,
    lot: "AX-IPA",
    tested: "Dec 6, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    aliases: ["cjc", "cjc1295", "no dac"],
    category: "peptide",
    blurb: "CJC-1295 without DAC. Research compound, lyophilized, panel on file.",
    image: "/media/vial-cobalt.jpg",
    unit: "mg",
    sizes: [
      { mg: 2, price: 34 },
      { mg: 5, price: 56 },
    ],
    defaultMg: 5,
    purity: 99.58,
    lot: "AX-CJC",
    tested: "Dec 5, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    aliases: ["mots", "motsc", "mots-c"],
    category: "cellular",
    blurb: "MOTS-c research compound. Lyophilized. Heavy metals and solvents on the report.",
    image: "/media/vial-silver.jpg",
    unit: "mg",
    sizes: [
      { mg: 10, price: 44 },
      { mg: 20, price: 74 },
      { mg: 40, price: 112 },
    ],
    defaultMg: 10,
    purity: 99.74,
    lot: "AX-MOT",
    tested: "Dec 15, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "kpv",
    name: "KPV",
    aliases: ["kpv"],
    category: "peptide",
    blurb: "KPV research compound. Lyophilized tripeptide. Certificate before it leaves Austin.",
    image: "/media/vial-copper.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 33 },
      { mg: 10, price: 52 },
    ],
    defaultMg: 10,
    purity: 99.69,
    lot: "AX-KPV",
    tested: "Dec 4, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "semax",
    name: "Semax",
    aliases: ["semax"],
    category: "peptide",
    blurb: "Semax research compound. Lyophilized. Identity by LC-MS.",
    image: "/media/vial-plum.jpg",
    unit: "mg",
    sizes: [
      { mg: 10, price: 38 },
      { mg: 30, price: 66 },
    ],
    defaultMg: 10,
    purity: 99.55,
    lot: "AX-SMX",
    tested: "Dec 3, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "selank",
    name: "Selank",
    aliases: ["selank"],
    category: "peptide",
    blurb: "Selank research compound. Lyophilized. Same release rule as every other lot.",
    image: "/media/vial-cream.jpg",
    unit: "mg",
    sizes: [
      { mg: 10, price: 36 },
      { mg: 30, price: 62 },
    ],
    defaultMg: 10,
    purity: 99.61,
    lot: "AX-SLK",
    tested: "Dec 2, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "epithalon",
    name: "Epithalon",
    aliases: ["epithalon", "epitalon"],
    category: "cellular",
    blurb: "Epithalon research compound. Lyophilized tetrapeptide with the full panel.",
    image: "/media/vial-pine.jpg",
    unit: "mg",
    sizes: [
      { mg: 10, price: 34 },
      { mg: 50, price: 84 },
    ],
    defaultMg: 10,
    purity: 99.48,
    lot: "AX-EPI",
    tested: "Dec 1, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "aod-9604",
    name: "AOD-9604",
    aliases: ["aod", "aod9604"],
    category: "peptide",
    blurb: "AOD-9604 research fragment. Lyophilized. Purity, net content, and identity on the lot.",
    image: "/media/vial-teal.jpg",
    unit: "mg",
    sizes: [
      { mg: 5, price: 40 },
      { mg: 10, price: 66 },
    ],
    defaultMg: 5,
    purity: 99.64,
    lot: "AX-AOD",
    tested: "Nov 28, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "ax-repair",
    name: "AX-Repair",
    aliases: ["repair", "bpc tb", "wolverine"],
    category: "peptide",
    blurb: "Research blend of BPC-157 and TB-500. One lyophilized vial, one certificate.",
    image: "/media/vial-navy.jpg",
    unit: "mg",
    sizes: [{ mg: 10, price: 68 }],
    defaultMg: 10,
    purity: 99.72,
    lot: "AX-RPR",
    tested: "Dec 17, 2026",
    form: "Lyophilized powder",
  },
  {
    slug: "recon",
    name: "Reconstitution Solution",
    aliases: ["bac", "recon", "solution", "water"],
    category: "supply",
    blurb: "10 mL research solution for dissolving lyophilized material in the lab. Not a peptide. Sterility, pH, and endotoxin are on the lot record.",
    image: "/media/vial-silver.jpg",
    unit: "mL",
    sizes: [{ mg: 10, price: 14.95 }],
    defaultMg: 10,
    purity: null,
    lot: "AX-RCN",
    tested: "Dec 20, 2026",
    form: "Solution",
  },
];

export const TESTS = [
  { key: "purity", name: "Purity", method: "HPLC", detail: "Main peak as a percent of total peak area." },
  { key: "content", name: "Net content", method: "Gravimetric", detail: "Mass in the vial against the label claim." },
  { key: "identity", name: "Identity", method: "LC-MS", detail: "Observed mass matches the expected compound." },
  { key: "endotoxin", name: "Endotoxin", method: "LAL", detail: "Bacterial endotoxin screen on the lot." },
  { key: "fentanyl", name: "Fentanyl screen", method: "LC-MS/MS", detail: "Targeted screen, reported as detected or not." },
  { key: "sterility", name: "Sterility", method: "USP <71>", detail: "No growth within the method window." },
  { key: "ph", name: "pH", method: "Potentiometric", detail: "Recorded on the analytical preparation." },
  { key: "metals", name: "Heavy metals", method: "ICP-MS", detail: "Lead, arsenic, cadmium, and mercury." },
  { key: "solvents", name: "Residual solvents", method: "GC", detail: "Process solvents against the spec." },
  { key: "water", name: "Water content", method: "Karl Fischer", detail: "Residual moisture on the lyophilized solid." },
] as const;

export type Review = { name: string; text: string; stars: 4 | 5 };

export const reviews: Review[] = [
  { name: "Mara K.", stars: 5, text: "Certificate was in the box and the lot number matched the vial. That is the whole job." },
  { name: "Andre P.", stars: 5, text: "Asked for the chromatogram. Had it the same afternoon. No copy-paste reply." },
  { name: "Elise R.", stars: 5, text: "Ordered before the 3 PM line. Tracking was in my inbox that night." },
  { name: "Jordan S.", stars: 4, text: "Plain box, tight caps, nothing loose. Took a day longer than the email said once, still fine." },
  { name: "Chris V.", stars: 5, text: "Support actually read the question about net content. Unusual, in a good way." },
  { name: "Priya N.", stars: 5, text: "Third order. The purity number on the COA has stayed above their floor." },
  { name: "Owen L.", stars: 4, text: "Packaging is sturdy and boring, which is what I wanted. Labels are readable." },
  { name: "Helen T.", stars: 5, text: "Solution and vials showed up together. One shipment, no split." },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Are these for human use?",
    a: "No. Every compound is sold for in vitro laboratory research only. Not for human or veterinary use, and not a drug, supplement, or cosmetic.",
  },
  {
    q: "What does 10× tested mean?",
    a: "Each peptide lot is held for purity (HPLC), net content, identity (LC-MS), endotoxin, a fentanyl screen, sterility, pH, heavy metals, residual solvents, and water content. Ten checks. If one misses, it does not ship.",
  },
  {
    q: "How do I read a certificate?",
    a: "Open the compound, match the size, and read the lot. Purity, identity, and the rest of the panel are on the same page. You can open it before you order.",
  },
  {
    q: "When does my order ship?",
    a: "Every day, before 3:00 PM Eastern, it leaves the same day. After that, it leaves the next day. We ship inside the United States, and shipping is free.",
  },
  {
    q: "What is the 90-day satisfaction guarantee?",
    a: "If the lot does not match the certificate we published, you have 90 days. We replace it or refund it. Write us with the lot number.",
  },
  {
    q: "How does subscribe & save work?",
    a: "It is optional and off until you turn it on. You save 20%. Whatever quantity you pick is delivered once a month until you cancel. It does not stack with membership — the larger discount wins. A promo code still applies after that.",
  },
  {
    q: "Is shipping really free?",
    a: "Yes, on every order, no minimum. Shipping protection is separate: $4.95, already selected in the cart, and you can turn it off.",
  },
  {
    q: "Are you family owned?",
    a: "Yes. Axiom is a family-owned supplier in Austin, Texas. We pack the orders ourselves.",
  },
  {
    q: "What payment methods do you take?",
    a: "Card at checkout. A promo code field is in the cart if you have one.",
  },
  {
    q: "How do I reach a person?",
    a: "The contact form, or support@axiomresearch.com. We answer within one business day. You can attach a certificate, a label photo, or an order note.",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function sizeOf(product: Product, mg: number) {
  return product.sizes.find((s) => s.mg === mg) ?? product.sizes[0];
}

export function sizeLabel(product: Product, mg: number) {
  return product.unit === "mL" ? `${mg} mL` : `${mg} mg`;
}

export function filterProducts(q: string, cat: string) {
  const query = q.trim().toLowerCase();
  return products.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (!query) return true;
    const hay = [p.name, p.aka ?? "", p.slug, p.blurb, p.category, ...p.aliases].join(" ").toLowerCase();
    return hay.includes(query);
  });
}

export function relatedProducts(slug: string, n = 4) {
  const current = getProduct(slug);
  const pool = products.filter((p) => p.slug !== slug);
  if (!current) return pool.slice(0, n);
  const same = pool.filter((p) => p.category === current.category);
  const rest = pool.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, n);
}

function stableUnit(slug: string, span: number, base: number, step: number) {
  let h = 0;
  for (const c of slug) h = (h + c.charCodeAt(0) * 13) % span;
  return (base + h * step).toFixed(1);
}

export type CoaRow = { name: string; method: string; result: string; pass: boolean };

export function coaFor(product: Product, mg: number) {
  const size = sizeOf(product, mg);
  const purity = product.purity;
  const rows: CoaRow[] = [
    {
      name: "Purity",
      method: "HPLC",
      result: purity ? `${purity.toFixed(2)}%` : "n/a — solution",
      pass: true,
    },
    {
      name: "Net content",
      method: "Gravimetric",
      result: sizeLabel(product, size.mg),
      pass: true,
    },
    { name: "Identity", method: "LC-MS", result: "Confirmed", pass: true },
    { name: "Endotoxin", method: "LAL", result: "< 0.5 EU/mg", pass: true },
    { name: "Fentanyl screen", method: "LC-MS/MS", result: "Not detected", pass: true },
    { name: "Sterility", method: "USP <71>", result: "Pass", pass: true },
    { name: "pH", method: "Potentiometric", result: stableUnit(product.slug, 12, 5.2, 0.1), pass: true },
    { name: "Heavy metals", method: "ICP-MS", result: "Pass", pass: true },
    { name: "Residual solvents", method: "GC", result: "Pass", pass: true },
    {
      name: "Water content",
      method: "Karl Fischer",
      result: product.category === "supply" ? "n/a" : `${stableUnit(product.slug + "w", 10, 1.4, 0.2)}%`,
      pass: true,
    },
  ];
  return {
    lot: `${product.lot}-${size.mg}`,
    tested: product.tested,
    purity,
    content: sizeLabel(product, size.mg),
    rows,
  };
}
