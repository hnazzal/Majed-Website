import ar from "@/messages/ar";
import en from "@/messages/en";
import { localizeHref } from "@/i18n/paths";
import type { Dictionary, Locale } from "@/i18n/types";

// يضيف /en لكل حقل href داخلي، فتبقى ملفات الرسائل بمسارات مشتركة.
function localizeLinks<T>(node: T, locale: Locale): T {
  if (Array.isArray(node)) return node.map((item) => localizeLinks(item, locale)) as T;
  if (!node || typeof node !== "object") return node;
  return Object.fromEntries(
    Object.entries(node).map(([key, value]) => [
      key,
      key === "href" && typeof value === "string"
        ? localizeHref(value, locale)
        : localizeLinks(value, locale),
    ]),
  ) as T;
}

const dictionaries: Record<Locale, Dictionary> = { ar, en: localizeLinks(en, "en") };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
