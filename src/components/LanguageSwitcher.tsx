"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { basePath, localizeHref } from "@/i18n/paths";
import type { Locale } from "@/i18n/types";

export function LanguageSwitcher({
  locale,
  tone = "default",
}: {
  locale: Locale;
  tone?: "default" | "light";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale: Locale = locale === "ar" ? "en" : "ar";
  const label = locale === "ar" ? "EN" : "العربية";
  // نفس الصفحة باللغة الأخرى
  const href = localizeHref(basePath(pathname), nextLocale);

  return (
    // تنقل داخلي (بلا إعادة تحميل) كي تبقى بيانات النموذج في الذاكرة
    <Link
      href={href}
      prefetch={false}
      hrefLang={nextLocale}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        // الحفاظ على ?query و #anchor عند التبديل
        event.preventDefault();
        const { search, hash } = window.location;
        router.push(href + search + hash);
      }}
      lang={nextLocale}
      dir={nextLocale === "ar" ? "rtl" : "ltr"}
      className={`inline-flex h-9 items-center justify-center rounded-md border px-3 text-sm font-semibold transition-colors ${
        tone === "light"
          ? "border-white/30 text-white hover:border-cyan hover:text-cyan"
          : "border-border text-navy hover:border-royal hover:text-royal"
      }`}
    >
      {label}
    </Link>
  );
}
