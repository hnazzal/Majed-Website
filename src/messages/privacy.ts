// منفصل عن ar.ts/en.ts حتى لا يدخل نص السياسة في حزمة المتصفح.
// يحتاج مراجعة قانونية قبل الاعتماد النهائي.
import type { Locale } from "@/i18n/types";

export type PrivacyContent = {
  metaTitle: string;
  heading: string;
  updated: string;
  intro: string;
  contactLabel: string;
  sections: { title: string; paragraphs: string[] }[];
};

export const privacy: Record<Locale, PrivacyContent> = {
  ar:
  {
    metaTitle: "سياسة الخصوصية",
    heading: "سياسة الخصوصية",
    updated: "آخر تحديث: 24 كانون الأول 2026",
    intro: "توضّح هذه السياسة كيف تتعامل Nuncera.tech (عمّان، الأردن) مع البيانات التي ترسلها لنا عبر هذا الموقع.",
    contactLabel: "للاستفسارات وطلبات الخصوصية:",
    sections: [
      {
        title: "البيانات التي نجمعها",
        paragraphs: [
          "عند إرسال طلب استشارة أو طلب عرض توضيحي: الاسم، البريد الإلكتروني، وإن أضفتها: اسم الجهة ورقم الهاتف وطريقة التواصل المفضلة.",
          "تفاصيل طلبك: في طلب الاستشارة الخدمات المطلوبة والوصف والمرحلة وموعد البدء والميزانية التقديرية والملاحظات، وفي طلب العرض التوضيحي المنتج المختار وأي متطلبات إضافية. كما نسجّل لغة النموذج ووقت الإرسال وموافقتك.",
        ],
      },
      {
        title: "لماذا نستخدمها",
        paragraphs: [
          "للرد على طلبك، ودراسة احتياجك، والتواصل معك بشأنه. لا نبيع بياناتك ولا نستخدمها لإعلانات طرف ثالث.",
          "أساس المعالجة هو موافقتك، ويمكنك سحبها في أي وقت.",
        ],
      },
      {
        title: "من يعالج البيانات",
        paragraphs: [
          "نستضيف الموقع ونستقبل النماذج عبر Netlify، ونستخدم Hostinger للبريد الإلكتروني. قد تُخزَّن البيانات على خوادم خارج بلدك، بما في ذلك الولايات المتحدة.",
          "يسجّل مزوّد الاستضافة بيانات تقنية مثل عنوان IP لأغراض التشغيل والأمان ومنع الرسائل المزعجة.",
        ],
      },
      {
        title: "مدة الاحتفاظ",
        paragraphs: [
          "نحتفظ بالبيانات للمدة اللازمة للرد على طلبك وإدارة أي تعامل ينتج عنه، أو حسب ما يتطلبه القانون، ثم نحذفها. يمكنك طلب حذفها قبل ذلك.",
        ],
      },
      {
        title: "ملفات تعريف الارتباط",
        paragraphs: [
          "لغة الموقع تتحدد من عنوان الصفحة، ولا نستخدم ملفات ارتباط لتذكّرها. لا نستخدم ملفات تتبّع أو إعلانات.",
        ],
      },
      {
        title: "حقوقك",
        paragraphs: [
          "يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها أو الاعتراض على استخدامها، وفق القوانين المطبّقة في بلدك.",
        ],
      },
    ],
  },
  en:
  {
    metaTitle: "Privacy Policy",
    heading: "Privacy Policy",
    updated: "Last updated: 24 December 2026",
    intro: "This policy explains how Nuncera.tech (Amman, Jordan) handles the information you send us through this website.",
    contactLabel: "For questions and privacy requests:",
    sections: [
      {
        title: "Information we collect",
        paragraphs: [
          "When you request a consultation or a product demo: your name and email address and, if you add them, your organization, phone number and preferred contact method.",
          "The details of your request: for a consultation, services, description, stage, start timing, estimated budget and notes; for a demo, the selected product and any additional requirements. We also record the form language, submission time and your consent.",
        ],
      },
      {
        title: "How we use it",
        paragraphs: [
          "To respond to your request, understand your needs and contact you about it. We do not sell your information or use it for third-party advertising.",
          "We process it on the basis of your consent, which you can withdraw at any time.",
        ],
      },
      {
        title: "Who processes it",
        paragraphs: [
          "The website is hosted and forms are received through Netlify, and we use Hostinger for email. Information may be stored on servers outside your country, including in the United States.",
          "The hosting provider records technical data such as IP address for operation, security and spam prevention.",
        ],
      },
      {
        title: "How long we keep it",
        paragraphs: [
          "We keep information for as long as needed to answer your request and manage any resulting relationship, or as required by law, then delete it. You can ask us to delete it sooner.",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "The language is set by the page address, and we do not use a cookie to remember it. We do not use tracking or advertising cookies.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to access, correct or delete your information, or object to its use, under the laws that apply to you.",
        ],
      },
    ],
  },
};
