import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/i18n/types";

type ServiceCapabilitiesContent = {
  capabilitiesHeading: string;
  capabilities: { title: string; description: string }[];
};

export function ServiceCapabilities({
  locale,
  content,
}: {
  locale: Locale;
  content: ServiceCapabilitiesContent;
}) {
  void locale;

  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-page">
        <h2 className="text-center text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl">
          {content.capabilitiesHeading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.capabilities.map((capability) => (
            <div
              key={capability.title}
              className="card card-interactive group flex flex-col gap-4 p-7"
            >
              <span className="icon-chip">
                <CheckCircle2 size={22} />
              </span>
              <h3 className="text-base font-semibold text-navy">
                {capability.title}
              </h3>
              <p className="text-sm leading-6 text-ink-muted">
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
