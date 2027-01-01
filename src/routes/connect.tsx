import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { publishedWooUrl } from "@/lib/woo-public";
import { fetchWooProducts, readWooConfig, saveWooConfig, type WooProduct } from "@/lib/woo";
import { btn, fieldClass } from "@/lib/ui";

export const Route = createFileRoute("/connect")({
  head: () => ({ meta: [{ title: "WooCommerce · Axiom Research" }] }),
  component: ConnectPage,
});

function ConnectPage() {
  const [url, setUrl] = useState(publishedWooUrl);
  const [key, setKey] = useState("");
  const [secret, setSecret] = useState("");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [sample, setSample] = useState<WooProduct[]>([]);

  useEffect(() => {
    const existing = readWooConfig();
    if (!existing) return;
    setUrl(existing.url);
    setKey(existing.key);
    setSecret(existing.secret);
  }, []);

  async function test(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setStatus("");
    setSample([]);
    const config = { url: url.trim(), key: key.trim(), secret: secret.trim() };
    const result = await fetchWooProducts({ data: config });
    setPending(false);
    if (!result.ok) {
      setStatus(result.error);
      return;
    }
    saveWooConfig(config);
    setSample(result.products.slice(0, 6));
    setStatus(
      result.products.length
        ? `Connected. ${result.products.length} products are live on the shop in this browser.`
        : "Connected, but that catalog has no published products yet.",
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-xs tracking-kicker text-ink/50">WooCommerce</p>
        <h1 className="mt-2 font-serif text-5xl leading-display">Connect your WordPress store.</h1>
        <p className="mt-3 max-w-xl text-ink/70">
          The keys stay in this browser. They are not written into the repository. The shop then shows your
          WooCommerce products, and each one opens on your store to buy.
        </p>
        <form onSubmit={test} className="mt-8 space-y-4">
          <label className="block text-sm font-medium">
            Store URL
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://yourstore.com"
              className={fieldClass + " mt-1 h-12"}
              required
            />
          </label>
          <label className="block text-sm font-medium">
            Consumer key
            <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="ck_…" className={fieldClass + " mt-1 h-12"} autoComplete="off" />
          </label>
          <label className="block text-sm font-medium">
            Consumer secret
            <input
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="cs_…"
              className={fieldClass + " mt-1 h-12"}
              type="password"
              autoComplete="off"
            />
          </label>
          <p className="text-xs leading-relaxed text-ink/50">
            Leave the key blank to use the public Store API. A read-only key is more reliable if the public route is
            locked down.
          </p>
          {status ? <p className="text-sm text-pine">{status}</p> : null}
          <div className="flex flex-wrap gap-3">
            <button type="submit" className={btn("solid")} disabled={pending}>
              {pending ? "Checking…" : "Save and test"}
            </button>
            <button
              type="button"
              className={btn("line")}
              onClick={() => {
                saveWooConfig(null);
                setUrl("");
                setKey("");
                setSecret("");
                setSample([]);
                setStatus("Disconnected. The shop is back on the sample catalog.");
              }}
            >
              Disconnect
            </button>
          </div>
        </form>
        {sample.length > 0 ? (
          <ul className="mt-6 divide-y divide-line border-y border-line text-sm">
            {sample.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <span>{item.name}</span>
                <a href={item.permalink} className="text-pine" target="_blank" rel="noreferrer">
                  Open
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <Link to="/shop" search={{ q: "", cat: "all" }} className="mt-6 inline-block text-sm text-pine">
          View the shop
        </Link>
      </div>
      <aside className="space-y-4">
        <Step n="1" title="Install the plugin">
          Zip the folder <code className="text-ink">wordpress/axiom-headless</code> from this repo, then in WordPress go
          to Plugins → Add New → Upload. Activate Axiom Headless. It only opens your catalog to this storefront.
        </Step>
        <Step n="2" title="Create a read key">
          WooCommerce → Settings → Advanced → REST API → Add key. Permission: Read. Copy the consumer key and secret
          once. WordPress will not show the secret again.
        </Step>
        <Step n="3" title="Paste them here">
          Save and test. This browser loads your products. Other people still see the sample catalog until the store URL
          is published in <code className="text-ink">docs/woo.json</code> and <code className="text-ink">src/lib/woo-public.ts</code>.
          Do not put the secret in those files.
        </Step>
      </aside>
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <p className="text-xs tracking-kicker text-ink/50">Step {n}</p>
      <h2 className="mt-1 font-sans text-lg font-medium">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">{children}</p>
    </div>
  );
}
