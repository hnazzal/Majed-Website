import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, Faq, PageShell, Section } from "@/components/pages/Sections";
import { ProductFrame } from "@/components/products/ProductFrame";
import { ProductIcon } from "@/components/products/ProductIcon";
import { ProductJsonLd } from "@/components/products/ProductJsonLd";
import { getLocale } from "@/i18n/get-locale";
import { localizeHref } from "@/i18n/paths";
import { buildMetadata } from "@/lib/seo";
import { seo } from "@/messages/seo";
import { demoHref, productUi } from "@/products/ui";
import { findProduct, visibleProducts } from "@/products/visibility";
import { productVisuals } from "@/products/visuals";

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleProducts().map((p) => ({ slug: p.id }));
}

async function resolve(params: PageProps<"/[lang]/products/[slug]">["params"]) {
  const { slug } = await params;
  return findProduct(slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const product = await resolve(params);
  const locale = await getLocale();
  const metadata = buildMetadata(
    `/products/${product.id}`,
    locale,
    product.content[locale].seo.title,
    product.content[locale].seo.description,
  );
  return product.published ? metadata : { ...metadata, robots: { index: false } };
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const product = await resolve(params);
  const locale = await getLocale();
  const t = productUi[locale];
  const copy = product.content[locale];
  const { id, name, accent } = product;
  const visuals = productVisuals(product, locale);
  const href = (p: string) => localizeHref(p, locale);
  const related = visibleProducts().filter((p) => p.family === product.family && p.id !== id);
  const anchors = ["overview", "capabilities", "screenshots", "faq"] as const;
  return (
    <PageShell locale={locale}>
      <ProductJsonLd
        locale={locale}
        product={{
          id,
          name,
          description: copy.summary,
          category: product.family === "fintech" ? "FinanceApplication" : "BusinessApplication",
        }}
      />

      <section className="band-navy relative overflow-hidden">
        <ProductIcon id={id} size={460} color={accent.dark} className="pointer-events-none absolute -bottom-24 -end-20 opacity-[0.07]" />
        <div className="container-page relative py-14 lg:py-20">
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/60">
            <a href={href("/")} className="hover:text-cyan">{t.home}</a>
            <span aria-hidden>/</span>
            <a href={href("/products")} className="hover:text-cyan">{t.products}</a>
            <span aria-hidden>/</span>
            <span aria-current="page" style={{ color: accent.dark }}><bdi>{name}</bdi></span>
          </nav>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 text-sm font-semibold" style={{ color: accent.dark }}>
                <ProductIcon id={id} />
                {t.families[product.family]}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white lg:text-5xl">
                <bdi>{name}</bdi>
              </h1>
              <p className="mt-3 text-xl leading-8 text-white/90">{product.descriptor[locale]}</p>
              <p className="mt-4 text-base font-semibold leading-8 text-white">{copy.tagline}</p>
              <p className="mt-2 text-base leading-8 text-white/70">{copy.summary}</p>
              <p className="mt-6 inline-block rounded-full border px-4 py-1.5 text-sm text-white" style={{ borderColor: accent.dark }}>
                {product.readiness ? t.readiness[product.readiness] : t.readinessPending}
              </p>
              <div className="mt-6">
                <a href={href(demoHref(id))} className="btn btn-primary btn-lg">{t.requestDemo}</a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="text-white">
                <ProductFrame accent={accent.light} note={t.previewNote}>{visuals[0].node}</ProductFrame>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-20 z-40 border-b border-border bg-surface/95 backdrop-blur">
        <div className="container-page flex items-center justify-between gap-4">
          <nav className="flex gap-6 overflow-x-auto whitespace-nowrap py-3 text-sm text-ink-muted">
            {anchors.map((key) => (
              <a key={key} href={`#${key}`} className="hover:text-royal">{t.sections[key]}</a>
            ))}
          </nav>
          <a href={href(demoHref(id))} className="hidden shrink-0 text-sm font-semibold text-royal sm:block">{t.requestDemo}</a>
        </div>
      </div>

      <div id="overview" className="scroll-mt-32">
        <Section title={t.sections.challenges}>
          <ol className="grid gap-x-14 md:grid-cols-2">
            {copy.challenges.map((item, i) => (
              <li key={item} className="flex gap-5 border-t border-border py-5">
                <span className="text-2xl font-bold tabular-nums" style={{ color: accent.light }} aria-hidden>{`0${i + 1}`}</span>
                <span className="pt-1 text-base leading-7 text-ink">{item}</span>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-lg font-bold text-navy">{t.sections.customers}</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {copy.customers.map((item) => (
              <li key={item} className="rounded-full border border-border px-4 py-2 text-sm text-navy">{item}</li>
            ))}
          </ul>
        </Section>
      </div>

      <div id="capabilities" className="scroll-mt-32">
        <Section title={t.sections.capabilities} muted>
          <p className="mb-8 text-sm text-ink-muted">{t.scopeNote}</p>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {copy.capabilities.map((group) => (
              <div key={group.title}>
                <h3 className="border-s-4 ps-4 text-xl font-bold text-navy" style={{ borderColor: accent.light }}>{group.title}</h3>
                <ul className="mt-4 divide-y divide-border">
                  {group.items.map((item) => (
                    <li key={item} className="py-3 text-sm leading-7 text-ink">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="mt-12 text-lg font-bold text-navy">{t.sections.differentiators}</h3>
          <ul className="mt-4 max-w-3xl divide-y divide-border border-y border-border">
            {copy.differentiators.map((item) => (
              <li key={item} className="py-3 text-base leading-7 text-ink">{item}</li>
            ))}
          </ul>
        </Section>
      </div>

      <section className="band-navy py-16">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.sections.outcomes}</h2>
          <ul className="mt-8 grid gap-x-14 sm:grid-cols-2">
            {copy.outcomes.map((item) => (
              <li key={item} className="border-t py-5 text-lg leading-8 text-white/85" style={{ borderColor: `${accent.dark}55` }}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div id="screenshots" className="scroll-mt-32">
        <Section title={t.sections.screenshots}>
          <div className="space-y-12">
            {visuals.map((visual) => (
              <div key={visual.caption} className="mx-auto max-w-5xl">
                <h3 className="mb-4 text-lg font-bold text-navy">{visual.caption}</h3>
                <ProductFrame accent={accent.light} note={t.previewNote}>{visual.node}</ProductFrame>
              </div>
            ))}
          </div>
          <h3 className="mt-14 text-lg font-bold text-navy">{t.sections.useCases}</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {copy.useCases.map((item) => (
              <li key={item} className="rounded-full border border-border px-4 py-2 text-sm text-navy">{item}</li>
            ))}
          </ul>
        </Section>
      </div>

      <div id="faq" className="scroll-mt-32">
        <Section title={t.sections.faq} muted>
          <Faq items={copy.faq} />
        </Section>
      </div>

      <Section title={t.relatedServices}>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {product.relatedServices.map((path) => (
            <li key={path}>
              <a href={href(path)} className="link-arrow">
                {seo[locale][path as keyof (typeof seo)["ar"]].title.replace(/ \| NUNCERA$/, "")}
              </a>
            </li>
          ))}
        </ul>
        {related.length > 0 && (
          <>
            <h3 className="mt-10 text-lg font-bold text-navy">{t.relatedProducts}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {related.map((p) => (
                <li key={p.id}>
                  <a href={href(`/products/${p.id}`)} className="flex items-center gap-2 font-semibold text-navy hover:text-royal">
                    <ProductIcon id={p.id} color={p.accent.light} />
                    <bdi>{p.name}</bdi>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>
      <CtaBand locale={locale} heading={t.ctaHeading} text={copy.demoText} label={t.requestDemo} href={demoHref(id)} />
    </PageShell>
  );
}
