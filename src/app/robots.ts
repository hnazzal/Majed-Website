import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// محركات البحث وبحث الذكاء الاصطناعي (ومنها Google-Extended) مسموحة عبر "*".
// المحظور هنا رموز التدريب الموثّقة لدى أصحابها. الالتزام بالملف طوعي من الزاحف.
const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "CCBot",
  "Applebot-Extended",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
