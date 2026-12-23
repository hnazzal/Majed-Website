import {
  Layers,
  Workflow,
  BadgeCheck,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

const strengthIcons: LucideIcon[] = [Layers, Workflow, BadgeCheck, LineChart];

export function WhyUs({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { whyUs } = t;

  return (
    <section id="why-us" className="bg-surface-muted">
      <div className="container-page py-20 lg:py-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          <div className="lg:w-[320px] lg:shrink-0">
            <span className="eyebrow">
              {whyUs.eyebrowPrefix} {t.companyName}
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl">
              {whyUs.heading}
            </h2>
            <p className="mt-5 text-base leading-7 text-ink-muted">
              {whyUs.description}
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
            {whyUs.strengths.map((item, index) => {
              const Icon = strengthIcons[index];
              return (
                <div
                  key={item.title}
                  className="card card-interactive group flex flex-col gap-4 p-6"
                >
                  <span className="icon-chip">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
