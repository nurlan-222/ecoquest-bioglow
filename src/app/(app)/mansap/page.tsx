import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coins,
  LogOut,
  Mail,
  Medal,
  ShieldCheck,
  TreePine,
  UserRound,
} from "lucide-react";
import { getCurrentUser, requireProfile } from "@/lib/auth";
import {
  getMyStats,
  getMySubmissions,
  getSignedProofUrls,
} from "@/lib/data";
import { signOutAction } from "@/lib/actions/auth";
import { ProfileForm } from "@/components/profile-form";
import { SubmissionList } from "@/components/submission-list";
import { CoinBadge } from "@/components/coin-badge";
import { StatCard } from "@/components/stat-card";
import { TREE_COST } from "@/lib/constants";
import {
  formatDate,
  formatNumber,
  initials,
  nextTreeIn,
  treeCount,
} from "@/lib/utils";

export const metadata: Metadata = {
  title: "Профиль",
  description:
    "Профильді өңде, эко-статистикаңды көр және өтінімдеріңнің нәтижесін тексер.",
};

export default async function ProfilePage() {
  const profile = await requireProfile();
  const user = await getCurrentUser();
  const [submissions, stats] = await Promise.all([
    getMySubmissions(profile.id),
    getMyStats(profile.id, profile.coins),
  ]);
  const urls = await getSignedProofUrls(
    submissions.map((submission) => submission.photo_path),
  );

  const trees = treeCount(profile.coins);
  const remaining = nextTreeIn(profile.coins);
  const isAdmin = profile.role === "admin";

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="grain relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-700 p-6 text-white shadow-soft sm:p-8">
        <div
          className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-lime/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-18 w-18 shrink-0 items-center justify-center rounded-3xl bg-white/10 text-xl font-extrabold text-lime ring-1 ring-white/15 sm:h-20 sm:w-20 sm:text-2xl">
              {initials(profile.full_name)}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold sm:text-3xl">
                  {profile.full_name}
                </h1>
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sun/20 px-2.5 py-1 text-[10px] font-extrabold text-sun">
                    <ShieldCheck className="h-3 w-3" />
                    ӘКІМШІ
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-semibold text-white/60">
                {profile.school} • {profile.grade}-сынып
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/40">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDate(profile.created_at)} бері ECOQUEST-та
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
              <p className="text-[10px] font-bold tracking-wide text-white/40 uppercase">
                Эко-койын
              </p>
              <p className="mt-0.5 flex items-center justify-center gap-1.5 text-xl font-extrabold text-sun">
                <Coins className="h-4 w-4" />
                {formatNumber(profile.coins)}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
              <p className="text-[10px] font-bold tracking-wide text-white/40 uppercase">
                Ағаш
              </p>
              <p className="mt-0.5 flex items-center justify-center gap-1.5 text-xl font-extrabold text-lime">
                <TreePine className="h-4 w-4" />
                {trees}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={Coins}
          label="Эко-койын"
          value={formatNumber(profile.coins)}
          note={`Келесі ағашқа ${remaining}`}
          tone="sun"
        />
        <StatCard
          icon={CheckCircle2}
          label="Мақұлданған"
          value={stats.approved}
          note="Орындалған тапсырма"
          tone="mint"
        />
        <StatCard
          icon={Clock3}
          label="Тексеруде"
          value={stats.pending}
          note={stats.pending > 0 ? "Жауапты күтіңіз" : "Барлығы тексерілді"}
          tone="sky"
        />
        <StatCard
          icon={Medal}
          label="Жеке орын"
          value={`${stats.rank}-орын`}
          note="Оқушылар арасында"
          tone="forest"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <section className="card p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-forest-950">
                Менің өтінімдерім
              </h2>
              <p className="mt-1 text-xs text-forest-900/45">
                Барлық жүктелген фото-дәлелдер мен олардың мәртебесі
              </p>
            </div>
            <CoinBadge amount={profile.coins} size="sm" />
          </div>

          <div className="mt-5">
            <SubmissionList items={submissions} urls={urls} />
          </div>
        </section>

        <aside className="space-y-4">
          <section className="card p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-forest-950">
              <UserRound className="h-5 w-5 text-forest-600" />
              Профильді өңдеу
            </h2>
            <p className="mt-1 mb-5 text-xs leading-relaxed text-forest-900/45">
              Атың, мектебің немесе сыныбың өзгерсе, осы жерден жаңарт.
            </p>
            <ProfileForm profile={profile} />
          </section>

          <section className="rounded-3xl border border-forest-900/10 bg-forest-950 p-5 text-white">
            <div className="flex items-center gap-2 text-lime">
              <TreePine className="h-4 w-4" />
              <p className="text-xs font-extrabold tracking-wide uppercase">
                Келесі марапат
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Тағы{" "}
              <span className="font-extrabold text-lime">{remaining} эко-койын</span>{" "}
              жинасаң, орманыңда жаңа ағаш өседі.
            </p>
            <Link
              href="/orman"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-lime transition hover:gap-2.5"
            >
              Орманымды көру
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center justify-between rounded-3xl border border-sun-deep/25 bg-sun/10 p-4 transition hover:bg-sun/15"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sun/25 text-[#8a5a05]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-forest-950">
                    Әкімші панелі
                  </p>
                  <p className="text-[11px] font-semibold text-forest-900/45">
                    Өтінімдерді тексеру
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#8a5a05]" />
            </Link>
          )}

          <section className="card p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-forest-900/50">
              <Mail className="h-4 w-4" />
              {user?.email ?? "—"}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-forest-900/8 pt-3">
              <span className="text-[11px] font-semibold text-forest-900/40">
                Барлық эко-койын: {formatNumber(profile.coins)}
              </span>
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Шығу
                </button>
              </form>
            </div>
          </section>

          <p className="px-2 text-center text-[10px] leading-relaxed font-semibold text-forest-900/35">
            Әр 100 эко-койын = 1 сандық ағаш. Келесі ағашқа{" "}
            {TREE_COST - (profile.coins % TREE_COST)} койын.
          </p>
        </aside>
      </div>
    </div>
  );
}
