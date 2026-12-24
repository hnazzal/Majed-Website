import { Mail, MapPin } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/contact";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";
import { Logo } from "@/components/Logo";
import { localizeHref } from "@/i18n/paths";
import { productUi } from "@/products/ui";
import { productLinks } from "@/products/visibility";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { footer } = t;
  const products = productLinks(locale);
  const productGroup = {
    title: productUi[locale].products,
    links: products.map((p) => ({ label: p.name, href: localizeHref(`/products/${p.id}`, locale) })),
  };
  const linkGroups = products.length ? [productGroup, ...footer.linkGroups] : footer.linkGroups;

  return (
    <footer className="border-t border-border bg-surface">
      <div className="h-[2px] bg-[image:var(--gradient-brand)]" aria-hidden />

      <div className="container-page py-16 lg:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          <div className="lg:w-[320px] lg:shrink-0">
            <Logo locale={locale} />
            <p className="mt-4 max-w-sm text-sm leading-7 text-ink-muted">
              {t.description}
            </p>
          </div>

          <div className={`grid flex-1 grid-cols-1 gap-10 sm:grid-cols-2 ${products.length ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-navy">{group.title}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-ink-muted transition-colors hover:text-royal"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-sm font-semibold text-navy">{footer.contactHeading}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                <li className="flex items-start gap-2 text-sm text-ink-muted">
                  <Mail size={16} className="mt-1 shrink-0 text-royal" aria-hidden />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="leading-6 transition-colors hover:text-royal"
                    dir="ltr"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-ink-muted">
                  <MapPin size={16} className="mt-1 shrink-0 text-royal" />
                  <span className="flex flex-col gap-0.5 leading-6">
                    <span className="font-medium text-navy">{footer.contact.city}</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-ink-muted">
            © 2026 {t.companyName}. {footer.copyrightSuffix}
          </p>
          <div className="flex items-center gap-6">
            {footer.legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-ink-muted transition-colors hover:text-royal"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
