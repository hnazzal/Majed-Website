// أقسام مشتركة لصفحات الخدمات والعلامة، بنفس عناصر الهوية الحالية.
import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { localizeHref } from "@/i18n/paths";
import type { Locale } from "@/i18n/types";

type Pair = [string, string];
type Crumb = { label: string; href?: string };

export function PageShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

export function PageHero({
  locale,
  crumbs,
  heading,
  lead,
  cta,
}: {
  locale: Locale;
  crumbs: Crumb[];
  heading: string;
  lead: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="band-navy">
      <div className="container-page py-16 lg:py-24">
        <nav aria-label="breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/60">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {crumb.href ? (
                  <a href={localizeHref(crumb.href, locale)} className="hover:text-cyan">
                    {crumb.label}
                  </a>
                ) : (
                  <span className="text-cyan" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-6 max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {heading}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">{lead}</p>
        {cta && (
          <a href={localizeHref(cta.href, locale)} className="btn btn-primary btn-lg mt-8">
            {cta.label}
          </a>
        )}
      </div>
    </section>
  );
}

export function Section({
  title,
  note,
  muted,
  children,
}: {
  title: string;
  note?: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`${muted ? "bg-surface-muted" : "bg-surface"} py-16 lg:py-20`}>
      <div className="container-page">
        <div>
          <h2 className="text-2xl font-bold leading-[1.3] tracking-tight text-navy sm:text-3xl">{title}</h2>
          {note && <p className="mt-2 text-sm text-ink-muted">{note}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function Cards({ items }: { items: Pair[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, text]) => (
        <div key={title} className="card p-7">
          <h3 className="text-base font-semibold leading-7 text-navy">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-ink-muted">{text}</p>
        </div>
      ))}
    </div>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-7 text-ink">
          <Check size={18} className="mt-1 shrink-0 text-royal" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: Pair[] }) {
  return (
    <ol className="max-w-3xl">
      {items.map(([title, text], i) => (
        <li key={title} className="relative flex gap-5 pb-8 last:pb-0">
          <div className="flex flex-col items-center">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint text-sm font-bold text-royal">
              {i + 1}
            </span>
            {i < items.length - 1 && <span className="mt-2 w-px flex-1 bg-border" aria-hidden />}
          </div>
          <div>
            <h3 className="pt-1 text-base font-semibold text-navy">{title}</h3>
            <p className="mt-1.5 text-sm leading-7 text-ink-muted">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: Pair[] }) {
  return (
    <div className="max-w-3xl divide-y divide-border border-y border-border">
      {items.map(([question, answer]) => (
        <details key={question} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-navy">
            {question}
            <ChevronDown size={18} className="shrink-0 text-royal transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 text-sm leading-7 text-ink-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  locale,
  heading,
  text,
  label,
  href,
}: {
  locale: Locale;
  heading: string;
  text: string;
  label: string;
  href: string;
}) {
  return (
    <section className="band-navy">
      <div className="container-page flex flex-col items-center gap-5 py-16 text-center lg:py-20">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{heading}</h2>
        <p className="max-w-xl text-base leading-7 text-white/75">{text}</p>
        <a href={localizeHref(href, locale)} className="btn btn-primary btn-lg">
          {label}
        </a>
      </div>
    </section>
  );
}
