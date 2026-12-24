import type { Locale } from "@/i18n/types";

// العربية على المسارات الأصلية، والإنجليزية تحت /en. الروابط غير الداخلية تبقى كما هي.
export function localizeHref(href: string, locale: Locale): string {
  if (locale !== "en" || !href.startsWith("/")) return href;
  if (href === "/") return "/en";
  return href.startsWith("/#") ? `/en${href.slice(1)}` : `/en${href}`;
}

// المسار المشترك بين اللغتين. الخادم قد يرى /ar/... بسبب rewrite والمتصفح لا يراه.
export function basePath(pathname: string): string {
  return pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
}
