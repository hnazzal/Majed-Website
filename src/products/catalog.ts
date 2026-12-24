// كتالوج المنتجات: المصدر الوحيد. يُقرأ على الخادم فقط، فالمستودع عام:
// المحتوى الحالي تموضع أولي، والمعاينات توضيحية (انظر content.ts وmockups/).
//
// لنشر منتج: راجع محتواه، ثم scopeConfirmed وreadiness، ثم published: true.
import { CONTENT } from "@/products/content";
import type { Product } from "@/products/types";

// early-access حالة مقترحة بانتظار اعتماد مالك العمل.
const draft = { published: false, readiness: "early-access" as const, scopeConfirmed: false };

export const PRODUCTS: Product[] = [
  {
    ...draft,
    id: "projects",
    content: CONTENT.projects,
    name: "NUNCERA Projects",
    family: "enterprise",
    accent: { light: "#0a8fd0", dark: "#5ad3ff" },
    descriptor: {
      ar: "منصة إدارة محافظ المشاريع المؤسسية",
      en: "Enterprise Project Portfolio Management Platform",
    },
    relatedServices: ["/solutions/project-management", "/solutions/implementation"],
  },
  {
    ...draft,
    id: "support",
    content: CONTENT.support,
    name: "NUNCERA Support",
    family: "enterprise",
    accent: { light: "#0779b0", dark: "#8fe3ff" },
    descriptor: {
      ar: "منصة دعم العملاء وإدارة الخدمات",
      en: "Customer Support & Service Management Platform",
    },
    relatedServices: ["/solutions/implementation", "/solutions/process-automation"],
  },
  {
    ...draft,
    id: "portfolio",
    content: CONTENT.portfolio,
    name: "NUNCERA Portfolio",
    family: "fintech",
    accent: { light: "#3a62e8", dark: "#9db4ff" },
    descriptor: {
      ar: "منصة إدارة المحافظ الاستثمارية",
      en: "Investment Portfolio Management Platform",
    },
    relatedServices: ["/solutions/banking-fintech", "/solutions/dashboards"],
  },
  {
    ...draft,
    id: "oms",
    content: CONTENT.oms,
    name: "NUNCERA OMS",
    family: "fintech",
    accent: { light: "#1e40c8", dark: "#7d9bff" },
    descriptor: { ar: "نظام إدارة الأوامر", en: "Order Management System" },
    relatedServices: ["/solutions/banking-fintech", "/solutions/implementation"],
  },
  {
    ...draft,
    id: "brokerage",
    content: CONTENT.brokerage,
    name: "NUNCERA Brokerage",
    family: "fintech",
    accent: { light: "#0c2468", dark: "#b9c8ff" },
    descriptor: {
      ar: "منصة العمليات الخلفية لشركات الوساطة",
      en: "Brokerage Backoffice Platform",
    },
    relatedServices: ["/solutions/banking-fintech", "/solutions/customization"],
  },
];
