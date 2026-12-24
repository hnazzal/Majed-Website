import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import { CtaBand, Faq, PageHero, PageShell, Section } from "@/components/pages/Sections";
import { getLocale } from "@/i18n/get-locale";
import { pageMetadata } from "@/lib/seo";
import { brand } from "@/messages/brand";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/faq");
}

export default async function FaqPage() {
  const locale = await getLocale();
  const { labels, faq: copy } = brand[locale];

  return (
    <PageShell locale={locale}>
      <PageJsonLd path="/faq" name={copy.name} />
      <PageHero
        locale={locale}
        crumbs={[{ label: labels.home, href: "/" }, { label: copy.name }]}
        heading={copy.heading}
        lead={copy.lead}
      />
      <Section title={labels.faq}>
        <Faq items={copy.items} />
      </Section>
      <CtaBand locale={locale} heading={labels.ctaHeading} text={labels.ctaText} label={labels.cta} href="/consultation" />
    </PageShell>
  );
}
