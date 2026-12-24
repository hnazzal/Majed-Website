// المعاينات الثلاث لكل منتج، كعناصر جاهزة من الخادم (لا تدخل بياناتها حزمة العميل).
import "server-only";
import { ProductMockup } from "@/components/products/ProductMockup";
import { brokerage, oms, portfolio } from "@/products/mockups/fintech";
import { projects, support } from "@/products/mockups/enterprise";
import type { Mockup, T } from "@/products/mockups/types";
import { productUi } from "@/products/ui";
import type { Product, ProductId } from "@/products/types";
import type { Locale } from "@/i18n/types";

export const MOCKUPS: Record<ProductId, (t: T) => Mockup[]> = { projects, support, portfolio, oms, brokerage };

export function productVisuals(product: Product, locale: Locale) {
  const t: T = (en, ar) => (locale === "ar" ? ar : en);
  return MOCKUPS[product.id](t).map((mockup) => ({
    caption: mockup.caption,
    node: (
      <ProductMockup id={product.id} name={product.name} accent={product.accent.light} mockup={mockup} label={productUi[locale].illustrative} />
    ),
  }));
}
