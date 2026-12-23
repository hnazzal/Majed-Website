import { ArrowLeft, ArrowRight, Target, Cloud, BrainCircuit, ShieldCheck } from "lucide-react";
import type { ComponentType } from "react";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

const icons: ComponentType<{ size?: number; className?: string }>[] = [
  Target,
  Cloud,
  BrainCircuit,
  ShieldCheck,
];

export function Services({ locale }: { locale: Locale }) {
  const { services } = getDictionary(locale);

  return (
    <section id="solutions" className="bg-surface pb-20 pt-10 lg:pb-28 lg:pt-14">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-3xl">
            <span className="eyebrow">{services.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {services.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
              {services.description}
            </p>
          </div>
          <a href={services.link.href} className="link-arrow group shrink-0">
            {services.link.label}
            <span className="inline-flex transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1">
              <ArrowRight size={16} className="rtl:hidden" />
              <ArrowLeft size={16} className="hidden rtl:block" />
            </span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <a
                key={item.title}
                href={item.href}
                className="card card-interactive group flex flex-col gap-4 p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
              >
                <span className="icon-chip">
                  <Icon size={22} />
                </span>
                <span className="text-lg font-semibold leading-snug text-navy">
                  {item.title}
                </span>
                <span className="text-sm leading-7 text-ink-muted">{item.description}</span>
                <span className="mt-auto pt-2 text-royal" aria-hidden>
                  <span className="inline-flex transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1">
                    <ArrowRight size={18} className="rtl:hidden" />
                    <ArrowLeft size={18} className="hidden rtl:block" />
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
