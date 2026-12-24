// معاينة توضيحية لواجهة المنتج: HTML/CSS متجه بلا صور. تُرسم على الخادم فقط.
// كل المقاسات بوحدة em منسوبة لعرض الإطار (cqw)، فتتدرج كأنها صورة.
import type { ReactNode } from "react";
import { ProductIcon } from "@/components/products/ProductIcon";
import type { Block, Cell, Mockup, Tone } from "@/products/mockups/types";
import type { ProductId } from "@/products/types";

const TONES: Record<Tone, string> = {
  good: "bg-[#e3f6ee] text-[#0d6b45]",
  warn: "bg-[#fdf0d8] text-[#8a5300]",
  bad: "bg-[#fde8e8] text-[#a12626]",
  info: "bg-tint text-royal",
  muted: "bg-surface-muted text-ink-muted",
};

const num = (v: string) => <bdi>{v}</bdi>;

function Panel({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-[0.8em] border border-border bg-surface p-[1.1em]">
      {title && <div className="mb-[0.8em] truncate font-semibold text-navy">{title}</div>}
      {children}
    </div>
  );
}

function CellView({ cell, accent }: { cell: Cell; accent: string }) {
  if (typeof cell === "string") return num(cell);
  if ("chip" in cell) return <span className={`inline-block rounded-full px-[0.8em] py-[0.15em] text-[0.9em] ${TONES[cell.tone]}`}>{num(cell.chip)}</span>;
  return (
    <span className="block h-[0.55em] w-full min-w-[4em] rounded-full bg-tint">
      <span className="block h-full rounded-full" style={{ width: `${cell.bar}%`, background: accent }} />
    </span>
  );
}

function BlockView({ block, accent }: { block: Block; accent: string }) {
  switch (block.k) {
    case "kpis":
      return (
        <div className="col-span-full grid gap-[1em]" style={{ gridTemplateColumns: `repeat(${block.items.length}, minmax(0, 1fr))` }}>
          {block.items.map(([label, value, note]) => (
            <Panel key={label}>
              <div className="truncate text-ink-muted">{label}</div>
              <div className="mt-[0.2em] text-[2em] font-bold leading-[1.3] text-navy">{num(value)}</div>
              <div className="truncate text-[0.9em]" style={{ color: accent }}>{num(note)}</div>
            </Panel>
          ))}
        </div>
      );
    case "table":
      return (
        <Panel title={block.title}>
          <table className="w-full text-start">
            <thead>
              <tr className="text-[0.9em] text-ink-muted">
                {block.cols.map((col) => <th key={col} className="border-b border-border pb-[0.5em] pe-[0.6em] text-start font-medium">{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="border-b border-border/60 py-[0.65em] pe-[0.6em] text-ink"><CellView cell={cell} accent={accent} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      );
    case "bars":
      return (
        <Panel title={block.title}>
          <div className="flex flex-1 flex-col justify-around gap-[1em]">
            {block.items.map(([label, percent, value]) => (
              <div key={label}>
                <div className="mb-[0.3em] flex justify-between gap-[1em] text-ink"><span className="truncate">{label}</span><span className="text-ink-muted">{num(value)}</span></div>
                <CellView cell={{ bar: percent }} accent={accent} />
              </div>
            ))}
          </div>
        </Panel>
      );
    case "line": {
      const max = Math.max(...block.points) * 1.1;
      const path = (values: number[]) => values.map((p, i) => `${(i / (values.length - 1)) * 100},${50 - (p / max) * 48}`).join(" ");
      const pts = path(block.points);
      return (
        <Panel title={block.title}>
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="min-h-[9em] w-full flex-1 rtl:-scale-x-100">
            {[12, 25, 38, 49.5].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#dce4f1" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
            <polygon points={`0,50 ${pts} 100,50`} fill={accent} opacity="0.1" />
            {block.compare && <polyline points={path(block.compare)} fill="none" stroke="#475572" strokeWidth="1.5" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />}
            <polyline points={pts} fill="none" stroke={accent} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="mt-[0.5em] flex justify-between text-[0.9em] text-ink-muted">
            {block.labels.map((l) => <span key={l}>{num(l)}</span>)}
          </div>
        </Panel>
      );
    }
    case "donut": {
      const colors = [accent, "#5ad3ff", "#dce4f1"];
      const ends = block.items.map((_, i) => block.items.slice(0, i + 1).reduce((sum, [, percent]) => sum + percent, 0));
      const stops = ends.map((end, i) => `${colors[i]} ${ends[i - 1] ?? 0}% ${end}%`).join(", ");
      return (
        <Panel title={block.title}>
          <div className="flex flex-1 flex-col items-center justify-center gap-[1em]">
            <div className="flex aspect-square w-[10em] items-center justify-center rounded-full" style={{ background: `conic-gradient(${stops})` }}>
              <div className="flex aspect-square w-[6.4em] items-center justify-center rounded-full bg-surface text-[1em] font-bold text-navy">{num(`${block.items[0][1]}%`)}</div>
            </div>
            <ul className="w-full space-y-[0.35em]">
              {block.items.map(([label, percent], i) => (
                <li key={label} className="flex items-center gap-[0.6em] text-ink">
                  <span className="h-[0.7em] w-[0.7em] rounded-sm" style={{ background: colors[i] }} />
                  <span className="truncate">{label}</span>
                  <span className="ms-auto text-ink-muted">{num(`${percent}%`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      );
    }
    case "gantt":
      return (
        <Panel title={block.title}>
          <div className="ms-[28%] flex justify-between border-b border-border pb-[0.5em] text-[0.9em] text-ink-muted">
            {block.months.map((m) => <span key={m}>{m}</span>)}
          </div>
          <div className="flex flex-1 flex-col justify-around">
            {block.rows.map(([label, start, span, done]) => (
              <div key={label} className="flex items-center">
                <span className="w-[28%] shrink-0 truncate pe-[1em] text-ink">{label}</span>
                <span className="relative h-[1.5em] flex-1">
                  <span className="absolute inset-y-0 overflow-hidden rounded-[0.4em] bg-tint-strong" style={{ insetInlineStart: `${start}%`, width: `${span}%` }}>
                    <span className="block h-full" style={{ width: `${done}%`, background: accent }} />
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Panel>
      );
    case "board":
      return (
        <div className="col-span-full grid grid-cols-4 gap-[1em]">
          {block.columns.map(([title, cards]) => (
            <div key={title} className="rounded-[0.8em] bg-tint/60 p-[0.8em]">
              <div className="mb-[0.7em] flex justify-between font-semibold text-navy"><span className="truncate">{title}</span><span className="text-ink-muted">{cards.length}</span></div>
              <div className="space-y-[0.7em]">
                {cards.map(([card, meta]) => (
                  <div key={card} className="rounded-[0.6em] border-s-[0.25em] bg-surface p-[0.7em]" style={{ borderColor: accent }}>
                    <div className="truncate text-ink">{card}</div>
                    <div className="mt-[0.2em] text-[0.9em] text-ink-muted">{meta}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    case "thread":
      return (
        <Panel title={block.title}>
          <div className="flex flex-1 flex-col justify-end gap-[0.9em]">
            {block.messages.map(([who, text, mine], i) => (
              <div key={i} className={`max-w-[85%] rounded-[0.8em] px-[1em] py-[0.7em] ${mine ? "self-end bg-tint" : "self-start bg-surface-muted"}`}>
                <div className="text-[0.9em] font-semibold" style={{ color: accent }}>{who}</div>
                <div className="text-ink">{text}</div>
              </div>
            ))}
          </div>
        </Panel>
      );
    case "form":
      return (
        <Panel title={block.title}>
          <div className="flex flex-1 flex-col gap-[0.7em]">
            {block.fields.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-[1em] rounded-[0.5em] border border-border px-[0.9em] py-[0.55em]">
                <span className="text-ink-muted">{label}</span>
                <span className="truncate font-semibold text-navy">{num(value)}</span>
              </div>
            ))}
            <span className="mt-auto self-end rounded-[0.5em] px-[1.4em] py-[0.6em] font-semibold text-white" style={{ background: "var(--gradient-brand)" }}>{block.action}</span>
          </div>
        </Panel>
      );
  }
}

export function ProductMockup({ id, name, accent, mockup, label }: { id: ProductId; name: string; accent: string; mockup: Mockup; label: string }) {
  return (
    <div role="img" aria-label={`${name}: ${mockup.caption}. ${label}`} className="@container aspect-[16/10] w-full overflow-hidden bg-surface-muted">
      <div aria-hidden className="flex h-full select-none text-[1.35cqw] leading-[1.5] tabular-nums">
        <div className="flex w-[17%] shrink-0 flex-col border-e border-border bg-surface p-[1em]">
          <div className="flex items-center gap-[0.5em] font-bold text-navy">
            <span className="flex h-[2.2em] w-[2.2em] shrink-0 items-center justify-center rounded-[0.5em] bg-tint">
              <ProductIcon id={id} color={accent} className="h-[1.4em] w-[1.4em]" />
            </span>
            <bdi className="text-[0.9em] leading-[1.25]">{name}</bdi>
          </div>
          <ul className="mt-[1.6em] space-y-[0.35em]">
            {mockup.nav.map((item, i) => (
              <li key={item} className={`truncate rounded-[0.5em] px-[0.8em] py-[0.5em] ${i === mockup.active ? "bg-tint font-semibold text-navy" : "text-ink-muted"}`}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-border bg-surface px-[1.4em] py-[0.8em]">
            <span className="text-[1.3em] font-bold text-navy">{mockup.title}</span>
            <span className="h-[2em] w-[2em] rounded-full" style={{ background: accent }} />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-[1em] p-[1.2em]">
            {mockup.rows.map((row, i) => (
              <div
                key={i}
                className={`grid gap-[1em] ${row[0].k === "kpis" ? "shrink-0" : "min-h-0 flex-1"}`}
                style={{ gridTemplateColumns: row.length === 2 ? "minmax(0, 1.6fr) minmax(0, 1fr)" : "minmax(0, 1fr)" }}
              >
                {row.map((block, j) => <BlockView key={j} block={block} accent={accent} />)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
