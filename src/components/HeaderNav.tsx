"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ProductIcon } from "@/components/products/ProductIcon";
import { productUi } from "@/products/ui";
import type { FamilyId, ProductLink } from "@/products/types";
import { Logo } from "@/components/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary } from "@/i18n/dictionary";
import { localizeHref } from "@/i18n/paths";
import type { Locale } from "@/i18n/types";

// overlay: يُستخدم فوق الهيرو السينمائي في الصفحة الرئيسية — شفاف في الأعلى ثم يصبح
// زجاجياً داكناً عند التمرير. بقية الصفحات تستخدم الهيدر الفاتح المعتاد.
export function HeaderNav({
  locale,
  overlay = false,
  products,
}: {
  locale: Locale;
  overlay?: boolean;
  products: ProductLink[];
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const t = getDictionary(locale);
  const p = productUi[locale];

  useEffect(() => {
    if (!isProductsOpen) return;
    const close = (e: Event) => {
      const escape = e instanceof KeyboardEvent && e.key === "Escape";
      const outside = e.type === "pointerdown" && !productsRef.current?.contains(e.target as Node);
      if (escape || outside) setIsProductsOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [isProductsOpen]);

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

  const ctaClass = "btn btn-primary btn-md whitespace-nowrap";

  const families = (["enterprise", "fintech"] as FamilyId[]).filter((f) => products.some((x) => x.family === f));

  const productList = (onDark: boolean) =>
    families.map((family) => (
      <div key={family}>
        <p className={`px-3 text-xs font-semibold ${onDark ? "text-white/55" : "text-ink-muted"}`}>{p.families[family]}</p>
        <ul className="mt-2">
          {products.filter((x) => x.family === family).map((x) => (
            <li key={x.id}>
              <a
                href={localizeHref(`/products/${x.id}`, locale)}
                className={`flex items-start gap-3 rounded-md px-3 py-2.5 ${onDark ? "hover:bg-white/10" : "hover:bg-tint"}`}
              >
                <ProductIcon id={x.id} size={20} color={onDark ? x.accent.dark : x.accent.light} className="mt-0.5 shrink-0" />
                <span>
                  <span className={`block text-sm font-semibold ${onDark ? "text-white" : "text-navy"}`}>
                    <bdi>{x.name}</bdi>
                  </span>
                  <span className={`block text-xs leading-5 ${onDark ? "text-white/60" : "text-ink-muted"}`}>{x.descriptor}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    ));

  return (
    <header className={headerClass}>
      <div
        className={`container-page flex items-center justify-between ${dark ? "h-20 lg:h-24" : "h-20"}`}
      >
        <a href={localizeHref("/", locale)} className="shrink-0">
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

        <nav className={`hidden items-center whitespace-nowrap lg:flex ${dark ? "gap-5 xl:gap-10" : "gap-5 xl:gap-8"}`}>
          {products.length > 0 && (
            <div ref={productsRef} className="relative">
              <button
                type="button"
                aria-expanded={isProductsOpen}
                aria-controls="products-menu"
                onClick={() => setIsProductsOpen((open) => !open)}
                className={`${linkClass} flex cursor-pointer items-center gap-1`}
              >
                {p.products}
                <ChevronDown size={16} className={isProductsOpen ? "rotate-180" : ""} aria-hidden />
              </button>
              {isProductsOpen && (
                <div
                  id="products-menu"
                  className="absolute start-0 top-full z-50 mt-3 w-[600px] rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card-hover)]"
                >
                  <div className="grid grid-cols-2 gap-4">{productList(false)}</div>
                  <a href={localizeHref("/products", locale)} className="link-arrow mt-4 px-3">
                    {p.allProducts}
                  </a>
                </div>
              )}
            </div>
          )}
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

        <div className="flex items-center gap-1.5 lg:hidden">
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
          <nav className="container-page flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto py-4">
            {products.length > 0 && (
              <details className="group">
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-base font-medium ${
                    dark ? "text-white/85" : "text-ink-muted"
                  }`}
                >
                  {p.products}
                  <ChevronDown size={18} className="transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="space-y-4 pb-2 ps-2">
                  {productList(dark)}
                  <a
                    href={localizeHref("/products", locale)}
                    className={`block px-3 py-2 text-sm font-semibold ${dark ? "text-cyan-300" : "text-royal"}`}
                  >
                    {p.allProducts}
                  </a>
                </div>
              </details>
            )}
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
