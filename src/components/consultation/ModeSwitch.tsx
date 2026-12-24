"use client";

// يختار بين الاستشارة وطلب العرض حسب ‎?intent=demo‎ (الصفحة ثابتة، فالقراءة في المتصفح).
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

export function ModeSwitch({
  demoAvailable,
  demoTitle,
  consultation,
  demo,
}: {
  demoAvailable: boolean;
  demoTitle: string;
  consultation: ReactNode;
  demo: ReactNode;
}) {
  const isDemo = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("intent") === "demo",
    () => false,
  );
  const showDemo = demoAvailable && isDemo;
  // البيانات الوصفية ثابتة للاستشارة، فنضبط عنوان التبويب في وضع العرض.
  useEffect(() => {
    if (!showDemo) return;
    // قد يعيد Next كتابة العنوان بعد التحميل، فنراقب الترويسة.
    const apply = () => {
      if (document.title !== demoTitle) document.title = demoTitle;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [showDemo, demoTitle]);
  return showDemo ? demo : consultation;
}
