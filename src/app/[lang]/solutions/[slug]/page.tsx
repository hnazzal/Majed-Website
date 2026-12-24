import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageJsonLd } from "@/components/JsonLd";
import { Cards, Checklist, CtaBand, Faq, PageHero, PageShell, Section, Steps } from "@/components/pages/Sections";
import { getLocale } from "@/i18n/get-locale";
import { localizeHref } from "@/i18n/paths";
import { pageMetadata } from "@/lib/seo";
import { brand } from "@/messages/brand";
import { LANDING_SLUGS, landing, type LandingSlug } from "@/messages/landing";
import { seo, type SeoPath } from "@/messages/seo";
import { RelatedProducts } from "@/components/products/RelatedProducts";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_SLUGS.map((slug) => ({ slug }));
}

async function resolve(params: PageProps<"/[lang]/solutions/[slug]">["params"]) {
  const { slug } = await params;
  if (!(LANDING_SLUGS as readonly string[]).includes(slug)) notFound();
  return slug as LandingSlug;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/[slug]">): Promise<Metadata> {
  return pageMetadata(`/solutions/${await resolve(params)}`);
}

export default async function LandingPage({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const slug = await resolve(params);
  const locale = await getLocale();
  const { service, related } = landing[slug];
  const copy = landing[slug][locale];
  const { labels } = brand[locale];
  const consultation = `/consultation?service=${service}`;

  return (
    <PageShell locale={locale}>
      <PageJsonLd path={`/solutions/${slug}`} name={copy.name} />
      <PageHero
        locale={locale}
        crumbs={[{ label: labels.home, href: "/" }, { label: labels.solutions, href: "/solutions" }, { label: copy.name }]}
        heading={copy.heading}
        lead={copy.lead}
        cta={{ label: labels.cta, href: consultation }}
      />
      <Section title={labels.challenges}>
        <Cards items={copy.challenges} />
      </Section>
      <Section title={labels.audience} muted>
        <Checklist items={copy.audience} />
        <h2 className="mt-12 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{labels.outcomes}</h2>
        <div className="mt-8">
          <Checklist items={copy.outcomes} />
        </div>
      </Section>
      <Section title={labels.approach}>
        <Steps items={copy.approach} />
      </Section>
      <Section title={labels.capabilities} muted>
        <ul className="flex flex-wrap gap-3">
          {copy.capabilities.map((item) => (
            <li key={item} className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-navy">
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title={labels.useCases} note={labels.useCasesNote}>
        <Cards items={copy.useCases} />
      </Section>
      <Section title={labels.faq} muted>
        <Faq items={copy.faq} />
      </Section>
      <Section title={labels.related}>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {related.map((path) => (
            <li key={path}>
              <a href={localizeHref(path, locale)} className="link-arrow">
                {seo[locale][path as SeoPath].title.replace(/ \| NUNCERA$/, "")}
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <RelatedProducts locale={locale} service={`/solutions/${slug}`} />
      <CtaBand locale={locale} heading={labels.ctaHeading} text={labels.ctaText} label={labels.cta} href={consultation} />
    </PageShell>
  );
}
