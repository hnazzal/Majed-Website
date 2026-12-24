// بوابة النشر. المسودات تظهر في التطوير المحلي، وفي Netlify Deploy Preview (مع noindex)،
// أو في بناء محلي مع PRODUCT_PREVIEW=1. ولا تظهر أبداً في بناء الإنتاج.
import "server-only";
import type { Locale } from "@/i18n/types";
import { PRODUCTS } from "@/products/catalog";
import type { Product, ProductLink } from "@/products/types";

export const PRODUCT_PREVIEW =
  process.env.CONTEXT !== "production" &&
  (process.env.CONTEXT === "deploy-preview" ||
    process.env.NODE_ENV === "development" ||
    process.env.PRODUCT_PREVIEW === "1");

for (const p of PRODUCTS) {
  if (p.published && (!p.scopeConfirmed || !p.readiness)) {
    throw new Error(`Product "${p.id}" is published without a confirmed scope and readiness status.`);
  }
}

export function visibleProducts(): Product[] {
  return PRODUCTS.filter((p) => p.published || PRODUCT_PREVIEW);
}

export function findProduct(id: string): Product | undefined {
  return visibleProducts().find((p) => p.id === id);
}

export function productLinks(locale: Locale): ProductLink[] {
  return visibleProducts().map(({ id, name, family, accent, descriptor }) => ({
    id,
    name,
    family,
    accent,
    descriptor: descriptor[locale],
  }));
}
