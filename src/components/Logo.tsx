import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

// tone="light": نسخة بنص أبيض للاستخدام فوق الخلفيات الداكنة (الرمز نفسه لا يتغيّر).
export function Logo({
  locale,
  tone = "default",
  className = "h-10 w-auto",
}: {
  locale: Locale;
  tone?: "default" | "light";
  className?: string;
}) {
  const t = getDictionary(locale);
  const src = tone === "light" && t.logoLightSrc ? t.logoLightSrc : t.logoSrc;

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img
        src={src}
        alt={t.companyName}
        width={640}
        height={145}
        loading={tone === "light" ? "lazy" : "eager"}
        className={className}
      />;
  }

  return (
    <span className="flex items-center gap-2 text-xl font-semibold tracking-tight text-navy">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="" className="h-9 w-auto" aria-hidden />
      {t.companyName}
    </span>
  );
}
