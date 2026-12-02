import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CoinBadge } from "@/components/coin-badge";
import { TaskIcon } from "@/components/task-icon";
import { StatusBadge } from "@/components/status-badge";
import type { SubmissionStatus, Task } from "@/lib/types";
import { cn } from "@/lib/utils";

const TINTS: Record<string, string> = {
  birdhouse: "bg-[#e8f3ff] text-[#2b6cb0]",
  tree: "bg-mint text-forest-700",
  recycle: "bg-[#fff4dc] text-[#a16207]",
  flower: "bg-[#ffe9f1] text-[#be185d]",
  broom: "bg-[#eef7e2] text-[#4d7c0f]",
};

const DIFFICULTY_STYLES: Record<string, string> = {
  Оңай: "bg-mint text-forest-700",
  Орташа: "bg-amber-50 text-amber-700",
  Қиын: "bg-rose-50 text-rose-700",
};

export function TaskCard({
  task,
  status,
  index = 0,
}: {
  task: Task;
  status?: SubmissionStatus | null;
  index?: number;
}) {
  const approved = status === "approved";
  const pending = status === "pending";
  const rejected = status === "rejected";

  return (
    <article
      className={cn(
        "group card relative flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1.5 hover:border-forest-500/25 hover:shadow-soft",
        approved && "border-forest-500/25 bg-gradient-to-br from-white to-mint/35",
      )}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {approved && (
        <span className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-forest-600 text-white shadow-sm">
          <Check className="h-4 w-4" />
        </span>
      )}

      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex h-13 w-13 items-center justify-center rounded-2xl p-3 transition duration-500 group-hover:scale-105",
            TINTS[task.icon] ?? "bg-mint text-forest-700",
          )}
        >
          <TaskIcon icon={task.icon} className="h-6 w-6" strokeWidth={1.8} />
        </span>
        {!approved && <CoinBadge amount={task.coins} size="sm" />}
        {approved && (
          <span className="mr-8 text-xs font-extrabold text-forest-600">
            +{task.coins} алынды
          </span>
        )}
      </div>

      <h3 className="mt-5 pr-2 text-xl font-extrabold text-forest-950">
        {task.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-900/60">
        {task.short_description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className={cn("chip", DIFFICULTY_STYLES[task.difficulty])}>
          {task.difficulty}
        </span>
        {status && <StatusBadge status={status} />}
        {rejected && (
          <span className="text-[11px] font-semibold text-forest-900/40">
            Қайта жіберуге болады
          </span>
        )}
      </div>

      <div className="mt-5 border-t border-forest-900/8 pt-4">
        <Link
          href={`/tapshyrmalar/${task.slug}`}
          className={cn(
            "inline-flex w-full items-center justify-between rounded-full px-4 py-2.5 text-sm font-bold transition",
            approved
              ? "bg-mint/70 text-forest-700 hover:bg-mint"
              : pending
                ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                : "bg-forest-800 text-white hover:bg-forest-700",
          )}
        >
          {approved
            ? "Орындалды"
            : pending
              ? "Тексеруде — ашу"
              : rejected
                ? "Қайта жіберу"
                : "Тапсырманы ашу"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
