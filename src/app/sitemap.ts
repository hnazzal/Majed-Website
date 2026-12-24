import type { MetadataRoute } from "next";
import { localizeHref } from "@/i18n/paths";
import { SITE_URL } from "@/lib/seo";
import { SEO_PATHS } from "@/messages/seo";

const absolute = (path: string) => new URL(path, SITE_URL).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return SEO_PATHS.flatMap((path) => {
    const ar = absolute(path);
    const en = absolute(localizeHref(path, "en"));
    const alternates = { languages: { ar, en, "x-default": ar } };
    return [
      { url: ar, alternates },
      { url: en, alternates },
    ];
  });
}
