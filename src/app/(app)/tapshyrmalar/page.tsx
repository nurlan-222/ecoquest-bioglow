import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Coins, Medal, Sprout, TreePine } from "lucide-react";
import { requireProfile } from "@/lib/auth";
import { getMyStats, getMySubmissions, getTasks } from "@/lib/data";
import { TaskCard } from "@/components/task-card";
import { StatCard } from "@/components/stat-card";
import { Reveal } from "@/components/reveal";
import { TREE_COST } from "@/lib/constants";
import {
  formatNumber,
  nextTreeIn,
  treeCount,
  treeProgress,
} from "@/lib/utils";
import type { SubmissionStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Эко-тапсырмалар",
  description:
    "Экологиялық тапсырмаларды орындап, эко-койын жина және сандық орманыңды өсір.",
};

export default async function TasksPage() {
  const profile = await requireProfile();
  const [tasks, submissions, stats] = await Promise.all([
    getTasks(),
    getMySubmissions(profile.id),
    getMyStats(profile.id, profile.coins),
  ]);

  const statusByTask = new Map<string, SubmissionStatus>();
  for (const submission of submissions) {
    if (!statusByTask.has(submission.task_id)) {
      statusByTask.set(submission.task_id, submission.status);
    }
  }

  const trees = treeCount(profile.coins);
  const progress = treeProgress(profile.coins);
  const remaining = nextTreeIn(profile.coins);

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow">
            <Sprout className="h-3.5 w-3.5 text-leaf" />
            Эко-тапсырмалар
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-forest-950 sm:text-4xl">
            Бүгін қандай жақсылық жасайсың?
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-forest-900/55 sm:text-base">
            Әр тапсырманы орындап, фотосуретпен дәлелде. Мұғалім мақұлдаған соң
            эко-койындарың есептеледі.
          </p>
        </div>

        <Link
          href="/orman"
          className="group flex shrink-0 items-center gap-4 rounded-3xl border border-forest-900/10 bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-forest-500/25"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest-700">
            <TreePine className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[11px] font-bold tracking-wide text-forest-900/45 uppercase">
              Менің орманым
            </p>
            <p className="text-lg font-extrabold text-forest-950">
              {trees} ағаш
            </p>
            <div className="mt-1 h-1.5 w-36 overflow-hidden rounded-full bg-forest-900/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-leaf to-lime"
                style={{ width: `${Math.max(3, (progress / TREE_COST) * 100)}%` }}
              />
            </div>
            <p className="mt-1 text-[10px] font-semibold text-forest-900/40">
              Келесі ағашқа {remaining} койын
            </p>
          </div>
          <ArrowRight className="ml-1 h-4 w-4 text-forest-600 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={Coins}
          label="Эко-койын"
          value={formatNumber(profile.coins)}
          note="Жалпы жиналған"
          tone="sun"
        />
        <StatCard
          icon={TreePine}
          label="Ағаштар"
          value={trees}
          note={`${progress}/${TREE_COST} келесі ағашқа`}
          tone="mint"
        />
        <StatCard
          icon={CheckCircle2}
          label="Орындалған"
          value={stats.approved}
          note={stats.pending > 0 ? `${stats.pending} тексеруде` : "Тапсырма мақұлданды"}
          tone="forest"
        />
        <StatCard
          icon={Medal}
          label="Жеке орын"
          value={`${stats.rank}-орын`}
          note="Барлық оқушылар арасында"
          tone="sky"
        />
      </div>

      {stats.pending > 0 && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          {stats.pending} өтініміңіз тексеруде. Нәтижесі профильде пайда болады.
        </div>
      )}

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tasks.map((task, index) => (
          <Reveal key={task.id} delay={(index % 5) as 0 | 1 | 2 | 3 | 4}>
            <TaskCard
              task={task}
              status={statusByTask.get(task.id) ?? null}
              index={index}
            />
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-center text-xs font-semibold text-forest-900/35">
        Барлық тапсырмалар мектеп бағдарламасына және қауіпсіздік ережелеріне сай.
      </p>
    </div>
  );
}
