import type { Metadata } from "next";
import { getLocale } from "@/i18n/get-locale";
import { localizeHref } from "@/i18n/paths";
import { seo, type SeoPath } from "@/messages/seo";
import type { Locale } from "@/i18n/types";

export const SITE_URL = "https://nuncera.tech";

// روابط hreflang المتبادلة؛ x-default هي العربية.
export function languageAlternates(path: string) {
  return { ar: path, en: localizeHref(path, "en"), "x-default": path };
}

// Next يدمج openGraph دمجاً سطحياً، لذا تُعاد كل الحقول لكل صفحة.
export async function pageMetadata(path: SeoPath): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description } = seo[locale][path];
  return buildMetadata(path, locale, title, description);
}

export function buildMetadata(path: string, locale: Locale, title: string, description: string): Metadata {
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: "NUNCERA" };

  const url = localizeHref(path, locale);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      alternateLocale: locale === "ar" ? "en_US" : "ar_JO",
      siteName: "NUNCERA",
      locale: locale === "ar" ? "ar_JO" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
