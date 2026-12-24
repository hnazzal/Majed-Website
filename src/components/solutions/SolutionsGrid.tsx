import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Brain,
  Settings,
  Database,
  LayoutDashboard,
  MessageSquare,
  Rocket,
  ClipboardList,
  CheckCircle,
  Server,
  Landmark,
  Smartphone,
  Workflow,
  Lightbulb,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

const icons: LucideIcon[] = [
  Layers,
  Brain,
  Settings,
  Database,
  LayoutDashboard,
  MessageSquare,
  Rocket,
  ClipboardList,
  CheckCircle,
  Server,
  Landmark,
  Smartphone,
  Workflow,
  Lightbulb,
  Compass,
];

export function SolutionsGrid({ locale }: { locale: Locale }) {
  const { solutionsPage } = getDictionary(locale);
  const { items, cardCta } = solutionsPage;

  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = icons[index] ?? Layers;
            return (
              <a
                key={item.href}
                href={item.href}
                className="card card-interactive group flex flex-col gap-4 p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
              >
                <span className="icon-chip">
                  <Icon size={22} />
                </span>
                <h2 className="text-lg font-semibold leading-7 text-navy">
                  {item.title}
                </h2>
                <p className="flex-1 text-sm leading-6 text-ink-muted">
                  {item.description}
                </p>
                <span className="link-arrow mt-2">
                  {cardCta}
                  <span className="inline-flex transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1">
                    <ArrowLeft size={16} className="hidden rtl:block" />
                    <ArrowRight size={16} className="rtl:hidden" />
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
