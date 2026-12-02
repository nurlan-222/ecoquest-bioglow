import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Coins,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import {
  getAdminStats,
  getAdminStudents,
  getAdminSubmissions,
  getSignedProofUrls,
} from "@/lib/data";
import { AdminReviewCard } from "@/components/admin/review-card";
import { StatCard } from "@/components/stat-card";
import { cn, formatNumber, initials, treeCount } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Әкімші панелі",
  description: "Оқушылардың эко-тапсырма өтінімдерін тексеру және марапаттау.",
};

type Filter = "pending" | "approved" | "rejected" | "all";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "pending", label: "Тексеру керек" },
  { key: "all", label: "Барлығы" },
  { key: "approved", label: "Мақұлданған" },
  { key: "rejected", label: "Қабылданбаған" },
];

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const profile = await requireAdmin();
  const params = await searchParams;
  const rawStatus = typeof params.status === "string" ? params.status : "";
  const filter: Filter = ["pending", "approved", "rejected", "all"].includes(
    rawStatus,
  )
    ? (rawStatus as Filter)
    : "pending";

  const [stats, submissions, students] = await Promise.all([
    getAdminStats(),
    getAdminSubmissions(filter === "all" ? undefined : filter, 100),
    getAdminStudents(8),
  ]);

  const urls = await getSignedProofUrls(
    submissions.map((submission) => submission.photo_path),
  );

  const counts: Record<Filter, number> = {
    pending: stats.pending,
    approved: stats.approved,
    rejected: stats.rejected,
    all: stats.pending + stats.approved + stats.rejected,
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow">
            <ShieldCheck className="h-3.5 w-3.5 text-leaf" />
            Әкімші
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-forest-950 sm:text-4xl">
            Әкімші панелі
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest-900/55 sm:text-base">
            Оқушылардың фото-дәлелдерін тексеріп, өтінімдерді мақұлдаңыз немесе
            себебін жазып қабылдамаңыз.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white px-3.5 py-2 text-xs font-bold text-forest-900/60">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-leaf text-[9px] font-extrabold text-white">
              {initials(profile.full_name)}
            </span>
            {profile.full_name}
          </span>
          {stats.pending > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-2 text-xs font-extrabold text-amber-800">
              <Clock3 className="h-3.5 w-3.5" />
              {stats.pending} өтінім күтіп тұр
            </span>
          )}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={Users}
          label="Оқушылар"
          value={formatNumber(stats.students)}
          note="Тіркелген оқушы"
          tone="mint"
        />
        <StatCard
          icon={Clock3}
          label="Тексеруде"
          value={stats.pending}
          note="Жауап күтіп тұр"
          tone="sun"
        />
        <StatCard
          icon={CheckCircle2}
          label="Мақұлданған"
          value={stats.approved}
          note={`${stats.rejected} қабылданбаған`}
          tone="forest"
        />
        <StatCard
          icon={Coins}
          label="Берілген койын"
          value={formatNumber(stats.coins)}
          note="Оқушылардың жалпы ұпайы"
          tone="sky"
        />
      </div>

      <div className="mt-7 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {FILTERS.map((item) => (
          <Link
            key={item.key}
            href={`/admin?status=${item.key}`}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition",
              filter === item.key
                ? "border-forest-800 bg-forest-800 text-white shadow-sm"
                : "border-forest-900/10 bg-white text-forest-900/55 hover:border-forest-900/20 hover:text-forest-900",
            )}
          >
            {item.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-extrabold",
                filter === item.key
                  ? "bg-white/15 text-white"
                  : "bg-cream-deep text-forest-900/45",
              )}
            >
              {counts[item.key]}
            </span>
          </Link>
        ))}
      </div>

      {submissions.length === 0 ? (
        <div className="card mt-5 flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-mint text-forest-700">
            <ClipboardCheck className="h-7 w-7" />
          </span>
          <p className="mt-4 text-lg font-extrabold text-forest-950">
            Бұл бөлімде өтінім жоқ
          </p>
          <p className="mt-1.5 max-w-sm text-sm text-forest-900/50">
            {filter === "pending"
              ? "Қазір тексеру күтіп тұрған өтінім жоқ. Жаңа өтінімдер келгенде осында пайда болады."
              : "Басқа санатты таңдап көріңіз немесе кейінірек қайта оралыңыз."}
          </p>
          {filter !== "all" && (
            <Link href="/admin?status=all" className="btn btn-ghost mt-5 px-5 py-2.5">
              Барлық өтінімді көру
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {submissions.map((submission) => (
            <AdminReviewCard
              key={submission.id}
              submission={submission}
              photoUrl={urls[submission.photo_path]}
            />
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-forest-950">
              Үздік оқушылар
            </h2>
            <Link
              href="/korsetkishter"
              className="text-[11px] font-bold text-forest-600 hover:underline"
            >
              Толық рейтинг
            </Link>
          </div>
          {students.length === 0 ? (
            <p className="mt-4 text-sm text-forest-900/45">
              Әзірге оқушылар тіркелмеген.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {students.map((student, index) => (
                <li
                  key={student.id}
                  className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-cream-deep/50"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream-deep text-[10px] font-extrabold text-forest-900/45">
                    {index + 1}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-leaf text-[9px] font-extrabold text-white">
                    {initials(student.full_name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-forest-950">
                      {student.full_name}
                    </p>
                    <p className="truncate text-[10px] font-semibold text-forest-900/40">
                      {student.school} • {student.grade}-сынып
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-forest-800">
                    <Coins className="h-3 w-3 text-sun-deep" />
                    {formatNumber(student.coins)}
                  </span>
                  <span className="hidden items-center gap-1 text-[10px] font-bold text-forest-600 sm:flex">
                    <Sprout className="h-3 w-3" />
                    {treeCount(student.coins)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-extrabold text-forest-950">
            Тексеру ережелері
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              "Фотосурет тапсырманың мазмұнына сәйкес пе?",
              "Жұмыс шынайы орындалған ба, жалған дәлел жоқ па?",
              "Оқушы қауіпсіздік ережелерін сақтаған ба?",
              "Мақұлдаған кезде эко-койын автоматты түрде қосылады.",
              "Қабылдамағанда оқушыға түсінікті себеп жазыңыз.",
            ].map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 text-xs leading-relaxed font-semibold text-forest-900/60"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                {rule}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl bg-cream-deep/60 px-3 py-2.5 text-[11px] leading-relaxed font-semibold text-forest-900/45">
            Әкімші құқығы дерекқорда сақталады. Барлық шешімдер тексеру
            тарихында қалады.
          </p>
        </section>
      </div>
    </div>
  );
}
