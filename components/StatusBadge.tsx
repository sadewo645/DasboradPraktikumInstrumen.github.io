import type { ReactNode } from "react";
import { Droplets, Leaf, TriangleAlert } from "lucide-react";
import { SoilStatus } from "@/types/sensor";

const statusConfig: Record<SoilStatus, { className: string; icon: ReactNode }> = {
  KERING: {
    className: "bg-red-100 text-red-700 border-red-200",
    icon: <TriangleAlert className="h-4 w-4" />
  },
  LEMBAB: {
    className: "bg-amber-100 text-amber-700 border-amber-200",
    icon: <Droplets className="h-4 w-4" />
  },
  BASAH: {
    className: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: <Leaf className="h-4 w-4" />
  }
};

export function StatusBadge({ status }: { status: SoilStatus }) {
  const cfg = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${cfg.className}`}>
      {cfg.icon}
      {status}
    </span>
  );
}
