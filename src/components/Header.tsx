"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";

// overlay: يُستخدم فوق الهيرو السينمائي في الصفحة الرئيسية — شفاف في الأعلى ثم يصبح
// زجاجياً داكناً عند التمرير. بقية الصفحات تستخدم الهيدر الفاتح المعتاد.
export function Header({
  locale,
  overlay = false,
}: {
  locale: Locale;
  overlay?: boolean;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = getDictionary(locale);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const dark = overlay;
  const solid = overlay && (scrolled || isMenuOpen);

  const headerClass = dark
    ? `fixed inset-x-0 top-0 z-50 w-full border-b transition-colors duration-300 ${
        solid
          ? "border-white/10 bg-[#051544]/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`
    : "sticky top-0 z-50 w-full border-b border-border/80 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80";

  const linkClass = dark
    ? "group relative py-2 text-[15px] font-semibold tracking-[0.01em] text-white/85 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-cyan-300 after:transition-transform after:duration-300 hover:after:scale-x-100"
    : "group relative py-2 text-[15px] font-semibold tracking-[0.01em] text-ink-muted transition-colors hover:text-royal after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-royal after:transition-transform after:duration-300 hover:after:scale-x-100";

  const ctaClass = "btn btn-primary btn-md";

  return (
    <header className={headerClass}>
      <div
        className={`container-page flex items-center justify-between ${dark ? "h-20 lg:h-24" : "h-20"}`}
      >
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/#home" className="shrink-0">
          <Logo
            locale={locale}
            tone={dark ? "light" : "default"}
            className={
              dark
                ? "h-12 w-auto drop-shadow-[0_2px_14px_rgba(5,21,68,0.65)]"
                : "h-10 w-auto"
            }
          />
        </a>

        <nav className={`hidden items-center lg:flex ${dark ? "gap-10" : "gap-8"}`}>
          {t.nav.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} tone={dark ? "light" : "default"} />
          <a href={t.cta.href} className={ctaClass}>
            {t.cta.label}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={locale} tone={dark ? "light" : "default"} />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`flex h-10 w-10 items-center justify-center rounded-md ${
              dark ? "text-white" : "text-navy"
            }`}
            aria-label={isMenuOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className={`border-t lg:hidden ${
            dark ? "border-white/10 bg-[#051544]/95" : "border-border bg-surface"
          }`}
        >
          <nav className="container-page flex flex-col gap-1 py-4">
            {t.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-md px-3 py-3 text-base font-medium transition-colors ${
                  dark
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : "text-ink-muted hover:bg-tint hover:text-royal"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={t.cta.href}
              onClick={() => setIsMenuOpen(false)}
              className="btn btn-primary btn-md mt-2"
            >
              {t.cta.label}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
