import { Coins } from "lucide-react";
import { cn, formatNumber } from "@/lib/utils";

export function CoinBadge({
  amount,
  size = "md",
  className,
}: {
  amount: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "px-2.5 py-1 text-xs gap-1",
    md: "px-3 py-1.5 text-sm gap-1.5",
    lg: "px-4 py-2 text-base gap-2",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-sun-deep/25 bg-sun/15 font-extrabold text-[#8a5a05]",
        sizes[size],
        className,
      )}
    >
      <Coins
        className={cn(
          "text-sun-deep",
          size === "sm" ? "h-3.5 w-3.5" : size === "lg" ? "h-5 w-5" : "h-4 w-4",
        )}
      />
      {formatNumber(amount)}
    </span>
  );
}
