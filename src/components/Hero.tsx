import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ChartColumn, Layers, Target, Zap } from "lucide-react";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";
import { HeroLights } from "@/components/hero/HeroLights";

const pillarIcons = [Target, Layers, Zap, ChartColumn];
// يطابق استعلام .nh-img في globals.css
const MOBILE_HERO = "(max-width: 480px) and (min-height: 600px)";

// الخلفية صورة سينمائية جاهزة؛ الطبقات فوقها (CSS/SVG) خفيفة فقط: وهج الشروق،
// مسارات الضوء، انعكاس على حافة القوس، وانجراف بطيء. الإحداثيات بنظام الصورة (1774×887).
export function Hero({ locale }: { locale: Locale }) {
  const { hero } = getDictionary(locale);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[max(90svh,640px)] flex-col overflow-hidden bg-[#051544] text-white"
    >
      {/* الخلفية السينمائية */}
      <div className="nh-bg absolute inset-0 -z-20" aria-hidden>
        <div className="nh-stage">
          <div className="nh-drift">
            {/* على الموبايل يظهر أقل من نصف عرض المشهد، فيُحمَّل الجزء الظاهر فقط بنفس الدقة (.nh-img) */}
            <picture>
              <source media={MOBILE_HERO} type="image/avif" srcSet="/hero/nuncera-hero-mobile.avif" />
              <source media={MOBILE_HERO} type="image/webp" srcSet="/hero/nuncera-hero-mobile.webp" />
              <img
                src="/hero/nuncera-hero-bg.webp"
                alt=""
                width={1774}
                height={887}
                fetchPriority="high"
                className="nh-img absolute inset-0 h-full w-full select-none"
                draggable={false}
              />
            </picture>

            {/* إضاءة الشروق وانعكاسها على الأرض */}
            <div className="nh-sun" />
            <div className="nh-sun-reflection" />
            {[36, 49, 78, 88].map((left, i) => (
              <div
                key={left}
                className={`nh-ground ${i === 0 || i === 3 ? "nh-ground-warm" : ""}`}
                style={{ left: `${left - 2}%`, animationDelay: `${-i * 4.5}s` }}
              />
            ))}

            {/* مسارات الضوء وانعكاسات حواف القوس */}
            <HeroLights />
          </div>
        </div>
      </div>

      {/* تدرجات لضمان وضوح النص والهيدر */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#051544]/72 via-[#051544]/22 via-45% to-transparent max-lg:from-[#051544]/60 max-lg:via-[#051544]/35 rtl:bg-gradient-to-l"
        aria-hidden
      />
      <div className="nh-scrim absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-[#051544]/70 to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[#051544]/70 to-transparent"
        aria-hidden
      />

      <div className="container-page relative flex flex-1 items-center pb-8 pt-28 lg:pt-32">
        <div className="max-w-2xl [text-shadow:0_2px_28px_rgba(5,21,68,0.55)]">
          <span className="nh-rise nh-d1 block text-[13px] font-semibold tracking-[0.28em] text-cyan uppercase rtl:tracking-normal sm:text-sm">
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] min-[400px]:text-5xl tracking-tight sm:text-6xl lg:text-7xl rtl:leading-[1.25] [@media(max-height:760px)]:lg:text-6xl">
            <span className="nh-rise nh-d2 block">{hero.title}</span>
            <span className="nh-rise nh-d3 block [text-shadow:none] bg-gradient-to-r from-cyan via-sky-300 to-blue-400 bg-clip-text text-transparent rtl:bg-gradient-to-l">
              {hero.titleAccent}
            </span>
          </h1>

          <p className="nh-rise nh-d4 mt-6 max-w-lg text-base leading-8 text-white/80 sm:text-lg">
            {hero.description}
          </p>

          <div className="nh-rise nh-d5 mt-8">
            <a
              href={hero.primaryCta.href}
              className="btn btn-primary btn-lg">
              {hero.primaryCta.label}
              <ArrowRight size={18} className="rtl:hidden" />
              <ArrowLeft size={18} className="hidden rtl:block" />
            </a>
          </div>
        </div>
      </div>

      {/* ركائز القيمة */}
      <div className="nh-rise nh-d6 relative border-t border-white/10 bg-[#051544]/80 backdrop-blur-md">
        <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
          {hero.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <li
                key={pillar.title}
                className="nh-pillar relative flex items-center gap-4 px-2 py-4 sm:px-6 lg:border-s lg:border-white/10 lg:first:border-s-0"
                style={{ "--nh-step": `${index * 1.6}s` } as CSSProperties}
              >
                <span className="nh-pillar-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-cyan ring-1 ring-white/10">
                  <Icon size={22} aria-hidden />
                </span>
                <span className="text-sm leading-5 sm:text-[15px]">
                  <span className="block font-semibold text-white">{pillar.title}</span>
                  <span className="block text-white/60">{pillar.subtitle}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* فاصل رفيع بلون العلامة قبل القسم الأبيض */}
      <div className="relative h-[3px] bg-[image:var(--gradient-brand)]" aria-hidden />
    </section>
  );
}
