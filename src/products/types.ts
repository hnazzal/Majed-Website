import type { Locale } from "@/i18n/types";

export const PRODUCT_IDS = ["projects", "support", "portfolio", "oms", "brokerage"] as const;
export type ProductId = (typeof PRODUCT_IDS)[number];
export type FamilyId = "enterprise" | "fintech";
export type Readiness = "available" | "early-access" | "in-development";

export type ProductContent = {
  seo: { title: string; description: string };
  tagline: string;
  summary: string;
  challenges: string[];
  capabilities: { title: string; items: string[] }[];
  differentiators: string[];
  outcomes: string[];
  useCases: string[];
  demoText: string;
  customers: string[];
  faq: [string, string][];
};

export type Product = {
  id: ProductId;
  name: string;
  family: FamilyId;
  // لمسة لونية ضمن ألوان العلامة: light على الخلفيات الفاتحة، dark على الكحلي.
  accent: { light: string; dark: string };
  descriptor: Record<Locale, string>;
  relatedServices: string[];
  // بوابة النشر: لا يظهر المنتج للعامة إلا عند true مع اكتمال ما يلي.
  published: boolean;
  readiness: Readiness | null;
  content: Record<Locale, ProductContent>;
  // يصبح true فقط بعد تأكيد مالك العمل أن القدرات المذكورة موجودة.
  scopeConfirmed: boolean;
};

// ملخص آمن للمرور إلى مكونات العميل (بلا محتوى المسودات).
export type ProductLink = {
  id: ProductId;
  name: string;
  family: FamilyId;
  descriptor: string;
  accent: { light: string; dark: string };
};
