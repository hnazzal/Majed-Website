import { SiteJsonLd } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { LOCALES } from "@/i18n/constants";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary } from "@/i18n/dictionary";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  // بدون preload: الملفات تُطلب من CSS للأوزان المستخدمة فقط، ولا تُحمَّل على الصفحات الإنجليزية.
  preload: false,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  // بدون خط بديل مولَّد: وإلا يلتقط الحروف العربية قبل IBM Plex Sans Arabic.
  adjustFontFallback: false,
});

// اللغة جزء من العنوان: العربية على المسارات الأصلية، والإنجليزية تحت /en (انظر next.config.ts).
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    // تُضبط قيم التحقق من متغيرات بيئة Netlify عند الحاجة؛ بدونها لا يُطبع أي وسم.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    title: t.companyName,
    description: t.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${ibmPlexSansArabic.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-ink font-sans">
        <SiteJsonLd />
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
