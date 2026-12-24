import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionsGrid } from "@/components/solutions/SolutionsGrid";
import { SolutionsCta } from "@/components/solutions/SolutionsCta";
import { getLocale } from "@/i18n/get-locale";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/solutions");
}

export default async function SolutionsPage() {
  const locale = await getLocale();

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1">
        <SolutionsHero locale={locale} />
        <SolutionsGrid locale={locale} />
        <SolutionsCta locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
