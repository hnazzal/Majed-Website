import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import { Cards, CtaBand, PageHero, PageShell, Section } from "@/components/pages/Sections";
import { getLocale } from "@/i18n/get-locale";
import { pageMetadata } from "@/lib/seo";
import { brand } from "@/messages/brand";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/about");
}

export default async function AboutPage() {
  const locale = await getLocale();
  const { labels, about: copy } = brand[locale];

  return (
    <PageShell locale={locale}>
      <PageJsonLd path="/about" name={copy.name} />
      <PageHero
        locale={locale}
        crumbs={[{ label: labels.home, href: "/" }, { label: copy.name }]}
        heading={copy.heading}
        lead={copy.lead}
      />
      {copy.sections.map((section, i) => (
        <Section key={section.title} title={section.title} muted={i % 2 === 1}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 max-w-3xl text-base leading-8 text-ink-muted first:mt-0">
              {paragraph}
            </p>
          ))}
        </Section>
      ))}
      <Section title={copy.audienceTitle} muted>
        <Cards items={copy.audience} />
      </Section>
      <CtaBand locale={locale} heading={labels.ctaHeading} text={labels.ctaText} label={labels.cta} href="/consultation" />
    </PageShell>
  );
}
