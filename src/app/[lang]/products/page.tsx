import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, PageHero, PageShell } from "@/components/pages/Sections";
import { ProductFrame } from "@/components/products/ProductFrame";
import { ProductIcon } from "@/components/products/ProductIcon";
import { ProductJsonLd } from "@/components/products/ProductJsonLd";
import { getLocale } from "@/i18n/get-locale";
import { localizeHref } from "@/i18n/paths";
import { buildMetadata } from "@/lib/seo";
import { seo } from "@/messages/seo";
import { demoHref, productUi } from "@/products/ui";
import { PRODUCT_PREVIEW, visibleProducts } from "@/products/visibility";
import { productVisuals } from "@/products/visuals";
import type { FamilyId } from "@/products/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = productUi[locale];
  const metadata = buildMetadata("/products", locale, t.seoTitle, t.landingLead);
  return PRODUCT_PREVIEW && visibleProducts().some((p) => !p.published)
    ? { ...metadata, robots: { index: false } }
    : metadata;
}

export default async function ProductsPage() {
  const locale = await getLocale();
  const products = visibleProducts();
  if (products.length === 0) notFound();
  const t = productUi[locale];
  const families = (["enterprise", "fintech"] as FamilyId[]).filter((f) => products.some((p) => p.family === f));
  const services = [...new Set(products.flatMap((p) => p.relatedServices))];

  return (
    <PageShell locale={locale}>
      <ProductJsonLd locale={locale} />
      <PageHero
        locale={locale}
        crumbs={[{ label: t.home, href: "/" }, { label: t.products }]}
        heading={t.landingTitle}
        lead={t.landingLead}
        cta={{ label: t.requestDemo, href: demoHref() }}
      />
      {families.map((family, f) => (
        <section key={family} className={`${f % 2 ? "bg-surface-muted" : "bg-surface"} py-16 lg:py-24`}>
          <div className="container-page">
            <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{t.families[family]}</h2>
            <div className="mt-12 space-y-16 lg:space-y-24">
              {products
                .filter((p) => p.family === family)
                .map((p, i) => (
                  <article key={p.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                      <ProductIcon id={p.id} size={32} color={p.accent.light} />
                      <h3 className="mt-4 text-2xl font-bold text-navy">
                        <bdi>{p.name}</bdi>
                      </h3>
                      <p className="mt-1 font-medium" style={{ color: p.accent.light }}>
                        {p.descriptor[locale]}
                      </p>
                      <p className="mt-4 text-base leading-8 text-ink-muted">{p.content[locale].summary}</p>
                      <div className="mt-6 flex flex-wrap items-center gap-5">
                        <a href={localizeHref(demoHref(p.id), locale)} className="btn btn-primary btn-md">
                          {t.requestDemo}
                        </a>
                        <a href={localizeHref(`/products/${p.id}`, locale)} className="link-arrow">
                          {t.explore}
                        </a>
                      </div>
                    </div>
                    <div className="lg:col-span-7">
                      <ProductFrame accent={p.accent.light} note={t.previewNote}>{productVisuals(p, locale)[0].node}</ProductFrame>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>
      ))}
      <section className="border-t border-border bg-surface py-14">
        <div className="container-page">
          <h2 className="text-xl font-bold text-navy">{t.relatedServices}</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {services.map((path) => (
              <li key={path}>
                <a href={localizeHref(path, locale)} className="link-arrow">
                  {seo[locale][path as keyof (typeof seo)["ar"]].title.replace(/ \| NUNCERA$/, "")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} heading={t.ctaHeading} text={t.ctaText} label={t.requestDemo} href={demoHref()} />
    </PageShell>
  );
}
