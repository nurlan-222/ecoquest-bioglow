import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  icon: Icon,
  label,
  value,
  note,
  tone = "mint",
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  note?: string;
  tone?: "mint" | "sun" | "forest" | "sky";
}) {
  const tones = {
    mint: "bg-mint text-forest-700",
    sun: "bg-sun/20 text-[#8a5a05]",
    forest: "bg-forest-800 text-lime",
    sky: "bg-[#e8f3ff] text-[#2b6cb0]",
  };

  return (
    <div className="card flex items-center gap-4 p-4 sm:p-5">
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
          tones[tone],
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-bold tracking-wide text-forest-900/45 uppercase">
          {label}
        </p>
        <p className="mt-0.5 text-xl font-extrabold text-forest-950">{value}</p>
        {note && (
          <p className="truncate text-[11px] font-semibold text-forest-900/40">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}
