import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // العربية تبقى على مساراتها الأصلية وتُخدم داخلياً من /ar. الملفات ذات الامتداد مستثناة.
  async rewrites() {
    return [
      { source: "/", destination: "/ar" },
      { source: "/:path((?!(?:en|ar)(?:/|$)|_next/)[^.]+)", destination: "/ar/:path" },
    ];
  },
  // النسخة المكررة على نطاق Netlify تُحوَّل للنطاق الرسمي. المطابقة للمضيف كاملاً،
  // فلا تتأثر روابط Deploy Preview (deploy-preview-N--...).
  async redirects() {
    return [
      // /ar ليس عنواناً عاماً
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },
      {
        source: "/:path((?!__forms\\.html).*)",
        has: [{ type: "host", value: "majed-website.netlify.app" }],
        destination: "https://nuncera.tech/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    const value = "public, max-age=86400, stale-while-revalidate=604800";
    const cache = ["/logo.webp", "/logo-white.webp", "/og.jpg", "/hero/:file*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value }],
    }));
    // Netlify يضبط CONTEXT وقت البناء؛ كل ما ليس production يُمنع من الفهرسة.
    const context = process.env.CONTEXT;
    if (!context || context === "production") return cache;
    return [...cache, { source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
