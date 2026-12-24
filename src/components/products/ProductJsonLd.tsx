// بيانات منظمة بحقائق مؤكدة فقط: بلا سعر أو تقييم أو مراجعات.
import { localizeHref } from "@/i18n/paths";
import { SITE_URL } from "@/lib/seo";
import { productUi } from "@/products/ui";
import type { Locale } from "@/i18n/types";

export function ProductJsonLd({
  locale,
  product,
}: {
  locale: Locale;
  product?: { id: string; name: string; description: string; category: string };
}) {
  const t = productUi[locale];
  const url = (p: string) => new URL(localizeHref(p, locale), SITE_URL).toString();
  const trail = [
    { name: t.home, item: url("/") },
    { name: t.products, item: url("/products") },
    ...(product ? [{ name: product.name, item: url(`/products/${product.id}`) }] : []),
  ];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      },
      ...(product
        ? [
            {
              "@type": "SoftwareApplication",
              name: product.name,
              description: product.description,
              url: url(`/products/${product.id}`),
              applicationCategory: product.category,
              inLanguage: locale,
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ]
        : []),
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}
