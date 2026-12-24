// روابط المنتجات المرتبطة بصفحة خدمة. لا يعرض شيئاً إن لم يكن هناك منتج ظاهر.
import { localizeHref } from "@/i18n/paths";
import { productUi } from "@/products/ui";
import { visibleProducts } from "@/products/visibility";
import type { Locale } from "@/i18n/types";

export function RelatedProducts({ locale, service }: { locale: Locale; service: string }) {
  const products = visibleProducts().filter((p) => p.relatedServices.includes(service));
  if (products.length === 0) return null;

  return (
    <section className="border-t border-border bg-surface py-12">
      <div className="container-page">
        <h2 className="text-xl font-bold text-navy">{productUi[locale].relatedProducts}</h2>
        <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {products.map((p) => (
            <li key={p.id}>
              <a href={localizeHref(`/products/${p.id}`, locale)} className="link-arrow">
                <bdi>{p.name}</bdi>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
