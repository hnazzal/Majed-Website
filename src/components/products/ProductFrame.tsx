// إطار نافذة المعاينة، مع تصريح ظاهر بأنها توضيحية.
import type { ReactNode } from "react";

export function ProductFrame({ accent, note, children }: { accent: string; note: string; children: ReactNode }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-card-hover)]">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface-muted px-3 py-2" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
        </div>
        {children}
      </div>
      <figcaption className="mt-2 text-xs opacity-70">{note}</figcaption>
    </figure>
  );
}
