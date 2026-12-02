/* eslint-disable @next/next/no-img-element */
import { ImageIcon, MessageSquareQuote, Sprout } from "lucide-react";
import { CoinBadge } from "@/components/coin-badge";
import { StatusBadge } from "@/components/status-badge";
import type { SubmissionWithTask } from "@/lib/types";
import { formatDate, formatNumber } from "@/lib/utils";

export function SubmissionList({
  items,
  urls,
  showTask = true,
  emptyText = "Әзірге өтінім жоқ. Бірінші тапсырмаңды орындап көр!",
}: {
  items: SubmissionWithTask[];
  urls: Record<string, string>;
  showTask?: boolean;
  emptyText?: string;
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-forest-900/15 bg-white/50 px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest-600">
          <Sprout className="h-6 w-6" />
        </span>
        <p className="mt-4 max-w-sm text-sm font-semibold text-forest-900/55">
          {emptyText}
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item.id}
          className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
        >
          <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-2xl bg-mint/60 sm:h-20 sm:w-24">
            {urls[item.photo_path] ? (
              <img
                src={urls[item.photo_path]}
                alt={`${item.tasks?.title ?? "Тапсырма"} дәлелі`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-forest-700/40">
                <ImageIcon className="h-6 w-6" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {showTask && (
                <p className="text-sm font-extrabold text-forest-950">
                  {item.tasks?.title ?? "Тапсырма"}
                </p>
              )}
              <StatusBadge status={item.status} />
            </div>
            <p className="mt-1 text-xs font-semibold text-forest-900/40">
              {formatDate(item.created_at)}
              {item.status === "approved" && item.coins_awarded > 0 && (
                <span className="ml-2 text-forest-600">
                  +{formatNumber(item.coins_awarded)} эко-койын
                </span>
              )}
            </p>
            {item.note && (
              <p className="mt-1.5 line-clamp-2 text-xs text-forest-900/55">
                «{item.note}»
              </p>
            )}
            {item.admin_comment && (
              <p className="mt-2 flex items-start gap-1.5 rounded-xl bg-cream-deep/70 px-2.5 py-2 text-xs font-semibold text-forest-900/65">
                <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" />
                {item.admin_comment}
              </p>
            )}
          </div>

          {item.status === "approved" && (
            <div className="shrink-0">
              <CoinBadge amount={item.coins_awarded} size="sm" />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
