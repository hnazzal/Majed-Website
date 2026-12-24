import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

// رسالة الميزانية المعتمدة. compact لصفحة الاستشارة (بلا زر).
export function BudgetNote({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const { budgetNote } = getDictionary(locale);

  const body = (
    <div
      className={`mx-auto max-w-3xl rounded-2xl border border-royal/15 bg-tint text-center ${compact ? "p-6" : "p-8 sm:p-12"}`}
    >
      <h2 className={`font-bold tracking-tight text-navy ${compact ? "text-xl" : "text-2xl sm:text-3xl"}`}>
        {budgetNote.heading}
      </h2>
      {budgetNote.paragraphs.map((paragraph) => (
        <p key={paragraph} className={`mt-3 text-ink-muted ${compact ? "text-sm leading-7" : "text-base leading-8"}`}>
          {paragraph}
        </p>
      ))}
      {!compact && (
        <a href={budgetNote.cta.href} className="btn btn-primary btn-md mt-7">
          {budgetNote.cta.label}
        </a>
      )}
    </div>
  );

  if (compact) return <div className="mt-8">{body}</div>;
  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="container-page">{body}</div>
    </section>
  );
}
