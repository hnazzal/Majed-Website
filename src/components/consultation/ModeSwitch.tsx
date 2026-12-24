"use client";

// يختار بين الاستشارة وطلب العرض حسب ‎?intent=demo‎ (الصفحة ثابتة، فالقراءة في المتصفح).
import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

export function ModeSwitch({
  demoAvailable,
  consultation,
  demo,
}: {
  demoAvailable: boolean;
  consultation: ReactNode;
  demo: ReactNode;
}) {
  const isDemo = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("intent") === "demo",
    () => false,
  );
  return demoAvailable && isDemo ? demo : consultation;
}
