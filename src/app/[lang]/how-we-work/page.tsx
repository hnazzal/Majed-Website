import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import { Cards, CtaBand, PageHero, PageShell, Section, Steps } from "@/components/pages/Sections";
import { getLocale } from "@/i18n/get-locale";
import { pageMetadata } from "@/lib/seo";
import { brand } from "@/messages/brand";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/how-we-work");
}

export default async function HowWeWorkPage() {
  const locale = await getLocale();
  const { labels, how: copy } = brand[locale];

  return (
    <PageShell locale={locale}>
      <PageJsonLd path="/how-we-work" name={copy.name} />
      <PageHero
        locale={locale}
        crumbs={[{ label: labels.home, href: "/" }, { label: copy.name }]}
        heading={copy.heading}
        lead={copy.lead}
      />
      <Section title={labels.approach}>
        <Steps items={copy.steps} />
      </Section>
      <Section title={copy.principlesTitle} muted>
        <Cards items={copy.principles} />
      </Section>
      <CtaBand locale={locale} heading={labels.ctaHeading} text={labels.ctaText} label={labels.cta} href="/consultation" />
    </PageShell>
  );
}
