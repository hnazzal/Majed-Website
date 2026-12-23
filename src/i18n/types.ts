// الأنواع المشتركة لمحتوى الموقع ثنائي اللغة. كل حقل نصي هنا يُترجم في
// src/messages/ar.ts و src/messages/en.ts — لا تضف نصوصاً مباشرة هنا.

export type Locale = "ar" | "en";

import type {
  BudgetId,
  ContactMethodId,
  ProjectStageId,
  ServiceId,
  StartTimingId,
} from "@/lib/consultation/types";

export type NavLink = {
  label: string;
  href: string;
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export type AboutContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  cta: { label: string; href: string };
  process: ProcessStep[];
};

export type Industry = {
  title: string;
  // عنوان فرعي مختصر يُعرض داخل لوحة التفاصيل. اتركه فارغاً لإخفائه.
  shortLabel: string;
  description: string;
  capabilities: string[];
  // نافذة تفصيلية اختيارية تظهر بزر إضافي داخل لوحة القطاع (مثل الاستشارات البنكية).
  advisory?: IndustryAdvisory;
};

export type IndustryAdvisory = {
  buttonLabel: string;
  closeLabel: string;
  eyebrow: string;
  heading: string;
  description: string;
  sectionEyebrow: string;
  sectionHeading: string;
  sectionDescription: string;
  items: { title: string; bullets: string[] }[];
  cta: { heading: string; label: string; href: string };
};

export type IndustriesContent = {
  eyebrow: string;
  heading: string;
  description: string;
  capabilitiesLabel: string;
  cta: { label: string; href: string };
  items: Industry[];
};

export type CaseStudyResult = {
  value: string;
  label: string;
};

export type CaseStudy = {
  title: string;
  description: string;
  // مسار صورة واقعية (اختياري). اتركه فارغاً لاستخدام الرسم التوضيحي البديل ريثما تتوفر صور حقيقية.
  image: string;
  results: CaseStudyResult[];
  href: string;
};

export type Strength = {
  title: string;
  description: string;
};

export type TrustStat = {
  value: string;
  label: string;
};

export type WhyUsContent = {
  // يُركَّب مع اسم الشركة: "{eyebrowPrefix} {companyName}" مثل "لماذا [اسم الشركة]" أو "Why [Company Name]".
  eyebrowPrefix: string;
  heading: string;
  description: string;
  strengths: Strength[];
  trustStats: TrustStat[];
};

export type FinalCtaContent = {
  heading: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export type SolutionItem = {
  title: string;
  description: string;
  href: string;
};

export type SolutionsPageContent = {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  items: SolutionItem[];
  cardCta: string;
  cta: {
    heading: string;
    button: { label: string; href: string };
  };
};

export type Capability = {
  title: string;
  description: string;
};

export type ProcessStage = {
  index: string;
  title: string;
};

export type ServiceResult = {
  value: string;
  label: string;
};

export type ServicePageContent = {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
  };
  capabilitiesHeading: string;
  capabilities: Capability[];
  process: {
    heading: string;
    stages: ProcessStage[];
  };
  trust: {
    heading: string;
    points: string[];
  };
  cta: {
    heading: string;
    button: { label: string; href: string };
  };
};

export type AiPageContent = Omit<ServicePageContent, "trust"> & {
  results: {
    heading: string;
    items: ServiceResult[];
  };
};

export type CustomizationPageContent = ServicePageContent;

export type DataManagementPageContent = Omit<ServicePageContent, "process"> & {
  process: {
    heading: string;
    // مخطط رحلة البيانات — عناوين المراحل فقط بترتيب التدفق (الأول ← الأخير).
    stages: string[];
  };
};

export type DashboardKpi = {
  label: string;
  value: string;
};

export type DashboardsPageContent = Omit<ServicePageContent, "process"> & {
  dashboardPreview: {
    heading: string;
    // بيانات توضيحية فقط لعرض شكل الواجهة — بدون أي وظائف أو بيانات حقيقية.
    kpis: DashboardKpi[];
    lineChartLabel: string;
    donutChartLabel: string;
  };
};

export type ConsultationPageContent = ServicePageContent;
export type ImplementationPageContent = ServicePageContent;
export type ProjectManagementPageContent = ServicePageContent;
export type QualityAssurancePageContent = ServicePageContent;
export type InfrastructurePageContent = ServicePageContent;
export type CybersecurityPageContent = ServicePageContent;

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterLinkGroup = {
  title: string;
  links: FooterLink[];
};

export type FooterContent = {
  contactHeading: string;
  linkGroups: FooterLinkGroup[];
  contact: {
    city: string;
    address: string;
  };
  legalLinks: FooterLink[];
  // النص الذي يلي اسم الشركة في سطر الحقوق، مثل "جميع الحقوق محفوظة." أو "All rights reserved."
  copyrightSuffix: string;
};

export type Dictionary = {
  companyName: string;
  logoSrc: string;
  // نسخة الشعار ذات النص الأبيض والخلفية الشفافة، تُستخدم فوق الخلفيات الداكنة.
  logoLightSrc: string;
  description: string;
  nav: NavLink[];
  cta: { label: string; href: string };
  // نصوص قصيرة مشتركة بين عدة مكونات غير مرتبطة بقسم محدد.
  common: {
    openMenu: string;
    closeMenu: string;
    imagePlaceholder: string;
  };
  hero: {
    eyebrow: string;
    // العنوان على سطرين: السطر الثاني يُعرض بلون التمييز.
    title: string;
    titleAccent: string;
    description: string;
    pillars: { title: string; subtitle: string }[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    // النصوص داخل الرسم التوضيحي لنموذج لوحة المعلومات في الـHero (DashboardMockup).
    mockup: {
      ariaLabel: string;
      kpis: { label: string; value: string }[];
      lineChartTitle: string;
      barChartTitle: string;
    };
  };
  stats: { value: string; label: string }[];
  services: {
    eyebrow: string;
    title: string;
    description: string;
    link: { label: string; href: string };
    items: { title: string; description: string; href: string }[];
  };
  about: AboutContent;
  industries: IndustriesContent;
  whyUs: WhyUsContent;
  finalCta: FinalCtaContent;
  footer: FooterContent;
  solutionsPage: SolutionsPageContent;
  aiPage: AiPageContent;
  customizationPage: CustomizationPageContent;
  dataManagementPage: DataManagementPageContent;
  dashboardsPage: DashboardsPageContent;
  consultationPage: ConsultationPageContent;
  consultationRequest: ConsultationRequestContent;
  implementationPage: ImplementationPageContent;
  projectManagementPage: ProjectManagementPageContent;
  qualityAssurancePage: QualityAssurancePageContent;
  infrastructurePage: InfrastructurePageContent;
  cybersecurityPage: CybersecurityPageContent;
};

// ---------------------------------------------------------------------------
// صفحة طلب الاستشارة (/consultation)
// ---------------------------------------------------------------------------
type Opt<T extends string> = { id: T; label: string };

export type ConsultationRequestContent = {
  metaTitle: string;
  intro: { eyebrow: string; heading: string; description: string };
  progressLabel: string;
  // يحتوي {current} و{total}
  stepStatus: string;
  steps: [string, string, string];
  optionalLabel: string;
  requiredLabel: string;
  nav: { next: string; back: string; submit: string };
  feedback: {
    sending: string;
    successHeading: string;
    successMessage: string;
    errorMessage: string;
    sendAnother: string;
    backHome: string;
    privacyLink: string;
  };
  step1: {
    heading: string;
    description: string;
    options: Opt<ServiceId>[];
    otherLabel: string;
    otherPlaceholder: string;
    errors: { required: string };
  };
  step2: {
    heading: string;
    goal: {
      label: string;
      placeholder: string;
      hint: string;
      errors: { required: string; min: string; max: string };
    };
    stage: { label: string; options: Opt<ProjectStageId>[]; error: string };
    startTiming: { label: string; options: Opt<StartTimingId>[] };
    budget: { label: string; options: Opt<BudgetId>[] };
  };
  step3: {
    heading: string;
    fullName: { label: string; error: string };
    company: { label: string };
    email: {
      label: string;
      placeholder: string;
      errors: { required: string; invalid: string };
    };
    phone: {
      label: string;
      codeLabel: string;
      placeholder: string;
      error: string;
      countries: { code: string; label: string }[];
    };
    contactMethod: { label: string; options: Opt<ContactMethodId>[] };
    notes: { label: string };
    consent: { label: string; error: string };
  };
};
