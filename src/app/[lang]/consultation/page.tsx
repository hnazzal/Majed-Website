import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BudgetNote } from "@/components/BudgetNote";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultationForm } from "@/components/consultation/ConsultationForm";
import { DemoRequestForm } from "@/components/consultation/DemoRequestForm";
import { ModeSwitch } from "@/components/consultation/ModeSwitch";
import { productUi } from "@/products/ui";
import { productLinks } from "@/products/visibility";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary } from "@/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/consultation");
}

function Intro({ eyebrow, heading, description }: { eyebrow: string; heading: string; description: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="mt-3 text-3xl font-bold leading-[1.2] tracking-tight text-navy sm:text-4xl lg:text-5xl">{heading}</h1>
      <p className="mt-5 text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">{description}</p>
    </div>
  );
}

export default async function ConsultationPage() {
  const locale = await getLocale();
  const { consultationRequest: content } = getDictionary(locale);
  const products = productLinks(locale);
  const demo = productUi[locale].demo;

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1 bg-surface">
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-full"
            aria-hidden
          >
            <div className="absolute -top-24 left-[-10%] h-[360px] w-[360px] rounded-full bg-navy-soft blur-3xl" />
            <div className="absolute top-24 right-[-8%] h-[260px] w-[260px] rounded-full bg-tint blur-3xl" />
          </div>

          <div className="container-page relative py-16 lg:py-24">
            <ModeSwitch
              demoAvailable={products.length > 0}
              demoTitle={`${demo.heading} | NUNCERA`}
              consultation={
                <>
                  <Intro {...content.intro} />
                  <div className="mt-12">
                    <ConsultationForm content={content} locale={locale} />
                  </div>
                </>
              }
              demo={
                <>
                  <Intro eyebrow={demo.eyebrow} heading={demo.heading} description={demo.description} />
                  <div className="mt-12">
                    <DemoRequestForm content={content} locale={locale} products={products} />
                  </div>
                </>
              }
            />

            {/* بعد النموذج: وضعها فوقه كان يدفعه عند تحميل الخطوط (CLS) */}
            <BudgetNote locale={locale} compact />
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
