import { ArrowLeftRight, ChartPie, FolderKanban, Headset, Landmark, type LucideIcon } from "lucide-react";
import type { ProductId } from "@/products/types";

const ICONS: Record<ProductId, LucideIcon> = {
  projects: FolderKanban,
  support: Headset,
  portfolio: ChartPie,
  oms: ArrowLeftRight,
  brokerage: Landmark,
};

export function ProductIcon({ id, size = 22, className, color }: { id: ProductId; size?: number; className?: string; color?: string }) {
  const Icon = ICONS[id];
  return <Icon size={size} strokeWidth={1.6} className={className} color={color} aria-hidden />;
}
