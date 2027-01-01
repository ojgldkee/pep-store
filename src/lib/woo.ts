import { createServerFn } from "@tanstack/react-start";

export type WooConfig = { url: string; key: string; secret: string };

export type WooProduct = {
  id: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  permalink: string;
  blurb: string;
};

const STORAGE = "axiom-woo";

export function readWooConfig(): WooConfig | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<WooConfig>;
    if (!data.url) return null;
    return { url: data.url, key: data.key ?? "", secret: data.secret ?? "" };
  } catch {
    return null;
  }
}

export function saveWooConfig(config: WooConfig | null) {
  if (config?.url) localStorage.setItem(STORAGE, JSON.stringify(config));
  else localStorage.removeItem(STORAGE);
}

function strip(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8211;/g, "–")
    .replace(/\s+/g, " ")
    .trim();
}

function originOf(url: string) {
  const parsed = new URL(url.trim());
  const local = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
  if (parsed.protocol !== "https:" && !local) throw new Error("Use an https:// store URL.");
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error("That URL is not a store.");
  return parsed.origin;
}

function mapProduct(raw: Record<string, unknown>): WooProduct | null {
  const name = String(raw.name ?? "").replace(/<[^>]+>/g, "").trim();
  if (!name) return null;
  const images = raw.images as { src?: string }[] | undefined;
  const prices = raw.prices as { price?: string; currency_minor_unit?: number } | undefined;
  let price = 0;
  if (prices?.price != null) {
    const unit = Number(prices.currency_minor_unit ?? 2);
    price = Number(prices.price) / 10 ** unit;
  } else if (raw.price != null && raw.price !== "") {
    price = Number(raw.price) || 0;
  }
  return {
    id: Number(raw.id) || 0,
    name,
    slug: String(raw.slug ?? ""),
    price,
    image: images?.[0]?.src ?? "",
    permalink: String(raw.permalink ?? ""),
    blurb: strip(String(raw.short_description ?? "")).slice(0, 180),
  };
}

async function pull(config: WooConfig): Promise<WooProduct[]> {
  const origin = originOf(config.url);
  const headers = new Headers({ Accept: "application/json" });
  const authed = Boolean(config.key && config.secret);
  const path = authed
    ? "/wp-json/wc/v3/products?per_page=24&status=publish"
    : "/wp-json/wc/store/v1/products?per_page=24";
  if (authed) headers.set("Authorization", `Basic ${btoa(`${config.key}:${config.secret}`)}`);
  const res = await fetch(origin + path, { headers, signal: AbortSignal.timeout(12000) });
  if (res.status === 401 || res.status === 403) {
    throw new Error("WooCommerce rejected the key. Check the consumer key and secret, and set permission to Read.");
  }
  if (!res.ok) {
    throw new Error(`The store responded ${res.status}. Confirm WooCommerce is active at that URL.`);
  }
  const body = (await res.json()) as unknown;
  if (!Array.isArray(body)) throw new Error("That URL did not return a product list.");
  return body.map((row) => mapProduct(row as Record<string, unknown>)).filter((p): p is WooProduct => Boolean(p));
}

export const fetchWooProducts = createServerFn({ method: "POST" })
  .validator((input: WooConfig) => ({
    url: String(input?.url ?? ""),
    key: String(input?.key ?? ""),
    secret: String(input?.secret ?? ""),
  }))
  .handler(async ({ data }) => {
    try {
      const products = await pull(data);
      return { ok: true as const, products, error: "" };
    } catch (err) {
      const error = err instanceof Error ? err.message : "Could not reach the store.";
      return { ok: false as const, products: [] as WooProduct[], error };
    }
  });
