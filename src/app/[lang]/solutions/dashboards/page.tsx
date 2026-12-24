import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { LayoutDashboard } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { ServiceHero } from "@/components/solutions/ServiceHero";
import { ServiceCapabilities } from "@/components/solutions/ServiceCapabilities";
import { DashboardPreview } from "@/components/solutions/DashboardPreview";
import { ServiceTrust } from "@/components/solutions/ServiceTrust";
import { ServiceCta } from "@/components/solutions/ServiceCta";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary } from "@/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/solutions/dashboards");
}

export default async function DashboardsPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const content = t.dashboardsPage;

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1">
        <PageJsonLd path="/solutions/dashboards" name={content.hero.eyebrow} />
        <ServiceHero locale={locale} content={content} icon={LayoutDashboard} />
        <ServiceCapabilities locale={locale} content={content} />
        <DashboardPreview locale={locale} content={content} />
        <ServiceTrust locale={locale} content={content} />
        <RelatedProducts locale={locale} service="/solutions/dashboards" />
        <ServiceCta locale={locale} content={content} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
