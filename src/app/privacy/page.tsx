import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary } from "@/i18n/dictionary";
import { privacy } from "@/messages/privacy";
import { CONTACT_EMAIL } from "@/lib/contact";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const content = privacy[locale];
  return {
    title: `${content.metaTitle} | ${getDictionary(locale).companyName}`,
    description: content.intro,
  };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const content = privacy[locale];

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1 bg-surface">
        <section>
          <div className="container-page py-16 lg:py-24">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-3xl font-bold leading-[1.2] tracking-tight text-navy sm:text-4xl">
                {content.heading}
              </h1>
              <p className="mt-3 text-sm text-ink-muted">{content.updated}</p>
              <p className="mt-6 text-base leading-8 text-ink-muted">{content.intro}</p>

              {content.sections.map((section) => (
                <div key={section.title} className="mt-10">
                  <h2 className="text-xl font-bold text-navy">{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-base leading-8 text-ink-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}

              <p className="mt-10 border-t border-border pt-6 text-base leading-8 text-navy">
                {content.contactLabel}{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-royal underline underline-offset-4"
                  dir="ltr"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
