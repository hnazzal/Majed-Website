import { ProductShowcase } from "@/components/products/ProductShowcase";
import { ProductFrame } from "@/components/products/ProductFrame";
import { productVisuals } from "@/products/visuals";
import { localizeHref } from "@/i18n/paths";
import { productLinks, visibleProducts } from "@/products/visibility";
import { productUi } from "@/products/ui";
import type { Locale } from "@/i18n/types";

export function HomeProducts({ locale }: { locale: Locale }) {
  const all = visibleProducts();
  if (all.length === 0) return null;
  const t = productUi[locale];
  const products = productLinks(locale).map((p) => ({
    ...p,
    visual: (
      <ProductFrame accent={p.accent.light} note={t.previewNote}>
        {productVisuals(all.find((a) => a.id === p.id)!, locale)[0].node}
      </ProductFrame>
    ),
  }));

  return (
    <section id="products" className="band-navy py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow-light">{t.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.25] tracking-tight text-white sm:text-4xl">{t.homeTitle}</h2>
            <p className="mt-4 text-base leading-7 text-white/75">{t.homeText}</p>
          </div>
          <a href={localizeHref("/products", locale)} className="text-sm font-semibold text-white underline underline-offset-4">
            {t.allProducts}
          </a>
        </div>
        <ProductShowcase locale={locale} products={products} />
      </div>
    </section>
  );
}
