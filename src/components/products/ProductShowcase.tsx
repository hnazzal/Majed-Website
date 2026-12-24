"use client";

// قسم المنتجات في الرئيسية: قائمة واختيار على الشاشات الكبيرة، وتكديس كامل على الجوال.
import { useState, type ReactNode } from "react";
import { ProductIcon } from "@/components/products/ProductIcon";
import { localizeHref } from "@/i18n/paths";
import { demoHref, productUi } from "@/products/ui";
import type { FamilyId, ProductLink } from "@/products/types";
import type { Locale } from "@/i18n/types";

export function ProductShowcase({
  locale,
  products,
}: {
  locale: Locale;
  products: (ProductLink & { visual: ReactNode })[];
}) {
  const [active, setActive] = useState(products[0].id);
  const t = productUi[locale];
  const families = (["enterprise", "fintech"] as FamilyId[]).filter((f) => products.some((p) => p.family === f));

  const actions = (p: ProductLink) => (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <a href={localizeHref(demoHref(p.id), locale)} className="btn btn-primary btn-md">
        {t.requestDemo}
      </a>
      <a href={localizeHref(`/products/${p.id}`, locale)} className="text-sm font-semibold text-white underline underline-offset-4">
        {t.explore}
      </a>
    </div>
  );

  // قائمة واحدة: على الشاشات الكبيرة يظهر المختار فقط، وعلى الجوال تظهر كلها.
  return (
    <div className="mt-12 lg:grid lg:grid-cols-[320px_1fr] lg:gap-12">
      <div className="hidden lg:block">
        {families.map((family) => (
          <div key={family} className="mb-7 last:mb-0">
            <h3 className="text-sm font-semibold text-white/60">{t.families[family]}</h3>
            <ul className="mt-3">
              {products.filter((p) => p.family === family).map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-pressed={p.id === active}
                    onClick={() => setActive(p.id)}
                    className={`flex w-full cursor-pointer items-center gap-3 border-s-2 px-4 py-3 text-start transition-colors ${
                      p.id === active ? "bg-white/10 text-white" : "border-white/15 text-white/70 hover:text-white"
                    }`}
                    style={p.id === active ? { borderColor: p.accent.dark } : undefined}
                  >
                    <ProductIcon id={p.id} color={p.accent.dark} />
                    <span className="font-semibold" dir="ltr">{p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul className="min-w-0 space-y-12 lg:space-y-0">
        {products.map((p) => (
          <li key={p.id} className={p.id === active ? "" : "lg:hidden"}>
            <p className="flex items-center gap-3 text-lg font-semibold text-white lg:hidden">
              <ProductIcon id={p.id} color={p.accent.dark} />
              <span dir="ltr">{p.name}</span>
            </p>
            <p className="mb-4 mt-1 text-sm leading-6 text-white/70 lg:text-lg lg:font-semibold lg:text-white">{p.descriptor}</p>
            <div className="text-white">{p.visual}</div>
            {actions(p)}
          </li>
        ))}
      </ul>
    </div>
  );
}
