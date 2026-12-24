// عناوين وأوصاف محركات البحث لكل صفحة. ملف مستقل كي لا يدخل حزمة المتصفح.
// لا تضف أرقاماً أو ادعاءات غير مثبتة.
import type { Locale } from "@/i18n/types";

export const SEO_PATHS = [
  "/",
  "/solutions",
  "/solutions/ai",
  "/solutions/customization",
  "/solutions/data-management",
  "/solutions/dashboards",
  "/solutions/consultation",
  "/solutions/implementation",
  "/solutions/project-management",
  "/solutions/quality-assurance",
  "/solutions/infrastructure",
  "/solutions/cybersecurity",
  "/solutions/banking-fintech",
  "/solutions/web-mobile-apps",
  "/solutions/process-automation",
  "/solutions/startup-mvp",
  "/solutions/digital-transformation",
  "/about",
  "/how-we-work",
  "/faq",
  "/consultation",
  "/privacy",
] as const;

export type SeoPath = (typeof SEO_PATHS)[number];

type SeoEntry = { title: string; description: string };

export const seo: Record<Locale, Record<SeoPath, SeoEntry>> = {
  ar: {
    "/": {
      title: "NUNCERA | شريك تقني متكامل في الأردن والخليج",
      description:
        "حلول ذكاء اصطناعي وبرمجيات مخصصة وبيانات واستشارات تقنية للمؤسسات والمنشآت المالية والشركات الصغيرة والمتوسطة والناشئة والأفراد.",
    },
    "/solutions": {
      title: "الحلول والخدمات التقنية | NUNCERA",
      description:
        "استعرض خدمات NUNCERA: الذكاء الاصطناعي، تطوير البرمجيات، إدارة البيانات، لوحات المعلومات، الاستشارات، التنفيذ، الجودة، البنية التحتية والأمن السيبراني.",
    },
    "/solutions/ai": {
      title: "حلول الذكاء الاصطناعي للأعمال | NUNCERA",
      description:
        "مساعدون ووكلاء ذكيون وأتمتة وتحليلات تنبؤية ودمج للذكاء الاصطناعي في أنظمتك، بدءاً من تحديد حالة الاستخدام وجاهزية البيانات.",
    },
    "/solutions/customization": {
      title: "تطوير البرمجيات وتطبيقات الويب والموبايل | NUNCERA",
      description:
        "أنظمة مخصصة وتطبيقات ويب وموبايل وتحديث للأنظمة القديمة وربط للأنظمة، مصممة حول طريقة عمل منشأتك.",
    },
    "/solutions/data-management": {
      title: "إدارة وحوكمة البيانات | NUNCERA",
      description:
        "مستودعات وبحيرات بيانات وتكامل وحوكمة وترحيل للبيانات، لبناء بيانات موثوقة تدعم قراراتك.",
    },
    "/solutions/dashboards": {
      title: "لوحات المعلومات وذكاء الأعمال | NUNCERA",
      description:
        "لوحات تنفيذية وتشغيلية ومتابعة مؤشرات الأداء والتقارير التحليلية في مكان واحد واضح.",
    },
    "/solutions/consultation": {
      title: "الاستشارات التقنية والتحول الرقمي | NUNCERA",
      description:
        "استراتيجية تقنية وهندسة حلول وتحول رقمي وتقييم تقني، لقرارات أوضح قبل الاستثمار.",
    },
    "/solutions/implementation": {
      title: "تنفيذ وإطلاق الأنظمة | NUNCERA",
      description:
        "تخطيط وإعداد وتكامل وترحيل بيانات وتدريب وإطلاق للأنظمة بخطوات واضحة.",
    },
    "/solutions/project-management": {
      title: "إدارة المشاريع التقنية ومكتب PMO | NUNCERA",
      description:
        "حوكمة وتخطيط وإدارة تسليم ومخاطر للمشاريع التقنية من تحديد النطاق حتى التسليم.",
    },
    "/solutions/quality-assurance": {
      title: "فحص البرمجيات وضمان الجودة | NUNCERA",
      description:
        "اختبار وظيفي وأتمتة اختبارات واختبار أداء للتأكد من جودة الحلول قبل وصولها للمستخدم.",
    },
    "/solutions/infrastructure": {
      title: "البنية التحتية والأجهزة | NUNCERA",
      description: "بنية تقنية قوية وآمنة وقابلة للتوسع تدعم أنظمتك ونمو أعمالك.",
    },
    "/solutions/cybersecurity": {
      title: "خدمات الأمن السيبراني | NUNCERA",
      description: "حماية استباقية للبيانات والأصول الرقمية والأنظمة المهمة.",
    },
    "/solutions/banking-fintech": {
      title: "استشارات التقنية المصرفية والمالية | NUNCERA",
      description:
        "استشارات للبنوك والمؤسسات المالية في الإجراءات والأنظمة والمتطلبات والضوابط.",
    },
    "/solutions/web-mobile-apps": {
      title: "تطوير تطبيقات الويب والموبايل | NUNCERA",
      description:
        "تصميم وتطوير تطبيقات ويب وiOS وAndroid بالعربية والإنجليزية، على مراحل تبدأ بالأهم.",
    },
    "/solutions/process-automation": {
      title: "أتمتة إجراءات الأعمال | NUNCERA",
      description:
        "تبسيط وأتمتة الطلبات والموافقات ومسارات العمل وربطها بأنظمتك.",
    },
    "/solutions/startup-mvp": {
      title: "بناء المنتج الأولي MVP للمشاريع الناشئة | NUNCERA",
      description:
        "حوّل فكرتك إلى نسخة أولى مركّزة تختبرها مع مستخدمين حقيقيين.",
    },
    "/solutions/digital-transformation": {
      title: "استشارات التحول الرقمي | NUNCERA",
      description:
        "تقييم الوضع الحالي وترتيب الأولويات وبناء خارطة طريق مرحلية للتحول الرقمي.",
    },
    "/about": {
      title: "من نحن | NUNCERA",
      description:
        "NUNCERA شريك تقني متكامل يرحب بالمشاريع من الأردن والسعودية والإمارات ودول الخليج.",
    },
    "/how-we-work": {
      title: "كيف نعمل | NUNCERA",
      description:
        "منهجيتنا: الفهم، الاستكشاف، التحديد، التنفيذ، القياس، التوسّع.",
    },
    "/faq": {
      title: "الأسئلة الشائعة | NUNCERA",
      description:
        "إجابات عن خدماتنا ومن نعمل معهم والميزانية وكيف تبدأ.",
    },
    "/consultation": {
      title: "احجز استشارة تقنية | NUNCERA",
      description:
        "أخبرنا عن مشروعك أو التحدي الذي تواجهه، وسيتواصل معك فريقنا لمناقشة الحلول المناسبة.",
    },
    "/privacy": {
      title: "سياسة الخصوصية | NUNCERA",
      description: "كيف تتعامل NUNCERA مع البيانات التي ترسلها عبر الموقع.",
    },
  },
  en: {
    "/": {
      title: "NUNCERA | Full-Service Technology Partner for Jordan and the GCC",
      description:
        "AI, custom software, data and technology consulting for enterprises, financial institutions, SMEs, startups, entrepreneurs and individuals.",
    },
    "/solutions": {
      title: "Technology Solutions and Services | NUNCERA",
      description:
        "NUNCERA services: AI, software development, data management, dashboards, consulting, implementation, quality assurance, infrastructure and cybersecurity.",
    },
    "/solutions/ai": {
      title: "AI Solutions for Business | NUNCERA",
      description:
        "AI assistants and agents, automation, forecasting and AI integration, starting from the use case and data readiness.",
    },
    "/solutions/customization": {
      title: "Custom Software, Web and Mobile App Development | NUNCERA",
      description:
        "Custom systems, web and mobile applications, legacy modernization and systems integration built around how you work.",
    },
    "/solutions/data-management": {
      title: "Data Management and Governance | NUNCERA",
      description:
        "Data warehouses, data lakes, integration, governance and migration for reliable data behind your decisions.",
    },
    "/solutions/dashboards": {
      title: "Dashboards and Business Intelligence | NUNCERA",
      description:
        "Executive and operational dashboards, KPI monitoring and analytical reporting in one clear place.",
    },
    "/solutions/consultation": {
      title: "Technology Consulting and Digital Transformation | NUNCERA",
      description:
        "Technology strategy, solution architecture, digital transformation and assessments for clearer decisions before you invest.",
    },
    "/solutions/implementation": {
      title: "System Implementation and Go-Live | NUNCERA",
      description:
        "Planning, setup, integration, data migration, training and go-live in clear stages.",
    },
    "/solutions/project-management": {
      title: "Technology Project Management and PMO | NUNCERA",
      description:
        "Governance, planning, delivery and risk management for technology projects, from scope to handover.",
    },
    "/solutions/quality-assurance": {
      title: "Software Testing and Quality Assurance | NUNCERA",
      description:
        "Functional, automated and performance testing to check quality before your solution reaches users.",
    },
    "/solutions/infrastructure": {
      title: "IT Infrastructure and Hardware | NUNCERA",
      description:
        "Secure, scalable technology infrastructure that supports your systems and business growth.",
    },
    "/solutions/cybersecurity": {
      title: "Cybersecurity Services | NUNCERA",
      description: "Proactive protection for your data, digital assets and critical systems.",
    },
    "/solutions/banking-fintech": {
      title: "Banking and Fintech Technology Advisory | NUNCERA",
      description:
        "Advisory for banks and financial institutions on processes, systems, requirements and controls.",
    },
    "/solutions/web-mobile-apps": {
      title: "Web and Mobile App Development | NUNCERA",
      description:
        "Design and development of web, iOS and Android applications in Arabic and English, delivered in phases.",
    },
    "/solutions/process-automation": {
      title: "Business Process Automation | NUNCERA",
      description:
        "Simplify and automate requests, approvals and workflows, connected to your systems.",
    },
    "/solutions/startup-mvp": {
      title: "Startup and MVP Development | NUNCERA",
      description:
        "Turn an idea into a focused first version you can test with real users.",
    },
    "/solutions/digital-transformation": {
      title: "Digital Transformation Consulting | NUNCERA",
      description:
        "Assess where you are, set priorities and build a phased digital transformation roadmap.",
    },
    "/about": {
      title: "About | NUNCERA",
      description:
        "NUNCERA is a full-service technology partner welcoming projects from Jordan, Saudi Arabia, the UAE and the GCC.",
    },
    "/how-we-work": {
      title: "How We Work | NUNCERA",
      description:
        "Our delivery approach: understand, explore, define, deliver, measure and scale.",
    },
    "/faq": {
      title: "Frequently Asked Questions | NUNCERA",
      description:
        "Answers about our services, who we work with, budgets and how to start.",
    },
    "/consultation": {
      title: "Request a Technology Consultation | NUNCERA",
      description:
        "Tell us about your project or business challenge, and our team will get in touch to discuss suitable options.",
    },
    "/privacy": {
      title: "Privacy Policy | NUNCERA",
      description: "How NUNCERA handles the information you send through this website.",
    },
  },
};
