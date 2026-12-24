// بيانات منظمة (schema.org) بحقائق مؤكدة فقط: بلا عنوان أو تسجيل أو تقييمات.
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/get-locale";
import { localizeHref } from "@/i18n/paths";
import { CONTACT_EMAIL } from "@/lib/contact";
import { SITE_URL } from "@/lib/seo";
import { brand } from "@/messages/brand";
import { seo, type SeoPath } from "@/messages/seo";

const ORG_ID = `${SITE_URL}/#organization`;

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export async function SiteJsonLd() {
  const locale = await getLocale();
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": ORG_ID,
            name: "NUNCERA",
            alternateName: "Nuncera.tech",
            url: SITE_URL,
            logo: `${SITE_URL}/logo.png`,
            email: CONTACT_EMAIL,
            description: getDictionary(locale).description,
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: "NUNCERA",
            url: SITE_URL,
            inLanguage: ["ar", "en"],
            publisher: { "@id": ORG_ID },
          },
        ],
      }}
    />
  );
}

// مسار التنقل، ومعه Service لصفحات الخدمات.
export async function PageJsonLd({ path, name }: { path: SeoPath; name: string }) {
  const locale = await getLocale();
  const { labels } = brand[locale];
  const url = (p: string) => new URL(localizeHref(p, locale), SITE_URL).toString();
  const isService = path.startsWith("/solutions/");
  const trail = [
    { name: labels.home, item: url("/") },
    ...(isService ? [{ name: labels.solutions, item: url("/solutions") }] : []),
    { name, item: url(path) },
  ];

  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: trail.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
          },
          ...(isService
            ? [
                {
                  "@type": "Service",
                  name,
                  description: seo[locale][path].description,
                  url: url(path),
                  provider: { "@id": ORG_ID },
                },
              ]
            : []),
        ],
      }}
    />
  );
}
