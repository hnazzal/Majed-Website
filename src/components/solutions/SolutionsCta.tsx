import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

export function SolutionsCta({ locale }: { locale: Locale }) {
  const { solutionsPage } = getDictionary(locale);
  const { cta } = solutionsPage;

  return (
    <section className="bg-surface-muted">
      <div className="container-page flex flex-col items-center gap-8 py-20 text-center lg:py-24">
        <h2 className="max-w-2xl text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl">
          {cta.heading}
        </h2>
        <a
          href={cta.button.href}
          className="btn btn-primary btn-lg"
        >
          {cta.button.label}
        </a>
      </div>
    </section>
  );
}
