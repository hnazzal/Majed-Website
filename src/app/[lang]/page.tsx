import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HomeProducts } from "@/components/products/HomeProducts";
import { About } from "@/components/About";
import { Industries } from "@/components/Industries";
import { WhyUs } from "@/components/WhyUs";
import { BudgetNote } from "@/components/BudgetNote";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { getLocale } from "@/i18n/get-locale";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/");
}

export default async function Home() {
  const locale = await getLocale();

  return (
    <>
      <Header locale={locale} overlay />
      <main className="flex-1">
        <Hero locale={locale} />
        <Services locale={locale} />
        <HomeProducts locale={locale} />
        <About locale={locale} />
        <Industries locale={locale} />
        <WhyUs locale={locale} />
        <BudgetNote locale={locale} />
        <FinalCta locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
