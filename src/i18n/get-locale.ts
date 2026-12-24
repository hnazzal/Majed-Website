import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale } from "@/i18n/constants";
import type { Locale } from "@/i18n/types";

// اللغة من عنوان الصفحة (مقطع [lang])، لا من الكوكي. Server Components فقط.
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}
