import { HeaderNav } from "@/components/HeaderNav";
import { productLinks } from "@/products/visibility";
import type { Locale } from "@/i18n/types";

// يمرّر للقائمة المنتجات الظاهرة فقط، فلا تصل المسودات إلى حزمة العميل.
export function Header({ locale, overlay = false }: { locale: Locale; overlay?: boolean }) {
  return <HeaderNav locale={locale} overlay={overlay} products={productLinks(locale)} />;
}
