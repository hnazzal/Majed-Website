import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/types";

type ServiceHeroContent = {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
  };
};

export function ServiceHero({
  locale,
  content,
  icon: Icon,
}: {
  locale: Locale;
  content: ServiceHeroContent;
  icon: LucideIcon;
}) {
  const { hero } = content;
  void locale;

  return (
    <section className="band-navy">
      <div className="container-page flex flex-col items-start gap-6 py-20 lg:py-28">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15">
          <Icon size={26} className="text-cyan" />
        </span>
        <span className="eyebrow eyebrow-light">{hero.eyebrow}</span>
        <h1 className="max-w-3xl text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {hero.heading}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
          {hero.description}
        </p>
      </div>
    </section>
  );
}
