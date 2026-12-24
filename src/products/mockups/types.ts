export type Tone = "good" | "warn" | "bad" | "info" | "muted";
export type Cell = string | { chip: string; tone: Tone } | { bar: number };

export type Block =
  | { k: "kpis"; items: [label: string, value: string, note: string][] }
  | { k: "table"; title: string; cols: string[]; rows: Cell[][] }
  | { k: "bars"; title: string; items: [label: string, percent: number, value: string][] }
  | { k: "line"; title: string; points: number[]; labels: string[]; compare?: number[] }
  | { k: "donut"; title: string; items: [label: string, percent: number][] }
  | { k: "gantt"; title: string; months: string[]; rows: [label: string, start: number, span: number, done: number][] }
  | { k: "board"; columns: [title: string, cards: [title: string, meta: string][]][] }
  | { k: "thread"; title: string; messages: [who: string, text: string, mine?: boolean][] }
  | { k: "form"; title: string; fields: [label: string, value: string][]; action: string };

export type Mockup = {
  title: string;
  caption: string;
  nav: string[];
  active: number;
  rows: Block[][];
};

// t(en, ar): نص واجهة المعاينة حسب لغة الصفحة.
export type T = (en: string, ar: string) => string;
