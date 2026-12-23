"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * ظهور هادئ لمحتوى الأقسام عند التمرير. المحتوى ظاهر افتراضياً (بلا JavaScript أو مع
 * تقليل الحركة)، ولا يُخفى إلا ما هو أسفل الشاشة وقت التحميل.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main section:not(#home) .container-page > *"),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.dataset.reveal = "in";
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    const done = (event: AnimationEvent) => {
      const el = event.target as HTMLElement;
      if (el.dataset?.reveal === "in") delete el.dataset.reveal;
    };
    document.addEventListener("animationend", done);

    targets.forEach((el) => {
      el.dataset.reveal = "pending";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.removeEventListener("animationend", done);
      targets.forEach((el) => delete el.dataset.reveal);
    };
  }, [pathname]);

  return null;
}
