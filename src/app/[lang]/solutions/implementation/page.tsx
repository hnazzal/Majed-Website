import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { Rocket } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { ServiceHero } from "@/components/solutions/ServiceHero";
import { ServiceCapabilities } from "@/components/solutions/ServiceCapabilities";
import { ServiceProcess } from "@/components/solutions/ServiceProcess";
import { ServiceTrust } from "@/components/solutions/ServiceTrust";
import { ServiceCta } from "@/components/solutions/ServiceCta";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary } from "@/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/solutions/implementation");
}

export default async function ImplementationPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const content = t.implementationPage;

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1">
        <PageJsonLd path="/solutions/implementation" name={content.hero.eyebrow} />
        <ServiceHero locale={locale} content={content} icon={Rocket} />
        <ServiceCapabilities locale={locale} content={content} />
        <ServiceProcess locale={locale} content={content} />
        <ServiceTrust locale={locale} content={content} />
        <RelatedProducts locale={locale} service="/solutions/implementation" />
        <ServiceCta locale={locale} content={content} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
