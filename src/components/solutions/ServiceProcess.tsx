import type { Locale } from "@/i18n/types";

type ServiceProcessContent = {
  process: {
    heading: string;
    stages: { index: string; title: string }[];
  };
};

export function ServiceProcess({
  locale,
  content,
}: {
  locale: Locale;
  content: ServiceProcessContent;
}) {
  void locale;
  const { process } = content;

  return (
    <section className="bg-surface-muted py-20 lg:py-28">
      <div className="container-page">
        <h2 className="text-center text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl">
          {process.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.stages.map((stage) => (
            <div
              key={stage.index}
              className="card card-interactive group flex flex-col gap-4 p-7"
            >
              <span className="icon-chip text-sm font-bold">
                {stage.index}
              </span>
              <h3 className="text-base font-semibold text-navy">
                {stage.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
