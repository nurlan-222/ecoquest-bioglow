import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Coins,
  Lock,
  Sparkles,
  Sprout,
  TreePine,
  Trophy,
} from "lucide-react";
import { requireProfile } from "@/lib/auth";
import { ForestScene } from "@/components/forest-scene";
import { Reveal } from "@/components/reveal";
import { TREE_COST } from "@/lib/constants";
import {
  formatNumber,
  nextTreeIn,
  treeCount,
  treeProgress,
} from "@/lib/utils";

export const metadata: Metadata = {
  title: "Менің орманым",
  description:
    "Эко-койындарыңнан өсіп шыққан сандық орманыңды көр және келесі ағашқа дайындал.",
};

const STAGES = [
  { max: 24, label: "Тұқым", note: "Жаңа өмір басталуда" },
  { max: 49, label: "Өскін", note: "Алғашқы жапырақтар" },
  { max: 74, label: "Жас ағаш", note: "Бойы өсіп келеді" },
  { max: 99, label: "Толық ағаш", note: "Орманға айналуға сәл қалды" },
];

const MILESTONES = [
  { trees: 1, title: "Алғашқы ағаш", icon: Sprout },
  { trees: 3, title: "Жас орман", icon: TreePine },
  { trees: 5, title: "Орманшы", icon: Award },
  { trees: 10, title: "Эко-қаһарман", icon: Trophy },
  { trees: 20, title: "BIOGLOW шебері", icon: Sparkles },
];

export default async function ForestPage() {
  const profile = await requireProfile();
  const trees = treeCount(profile.coins);
  const progress = treeProgress(profile.coins);
  const remaining = nextTreeIn(profile.coins);
  const stage =
    STAGES.find((item) => progress <= item.max) ?? STAGES[STAGES.length - 1];
  const unlocked = MILESTONES.filter((m) => trees >= m.trees).length;

  const circumference = 2 * Math.PI * 52;
  const dash = (progress / TREE_COST) * circumference;

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">
            <TreePine className="h-3.5 w-3.5 text-leaf" />
            Сандық орман
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-forest-950 sm:text-4xl">
            Менің орманым
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest-900/55 sm:text-base">
            Әр 100 эко-койын бір ағашқа айналады. Орманың сенің нақты
            жақсылықтарыңның көрінісі.
          </p>
        </div>
        <Link href="/tapshyrmalar" className="btn btn-primary shrink-0 px-6 py-3">
          Ағаш өсіру
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-forest-900/10 bg-white p-3 shadow-card">
          <div className="overflow-hidden rounded-[1.6rem] bg-[#eef8e9]">
            <ForestScene coins={profile.coins} uid="my-forest" />
          </div>
          <div className="grid grid-cols-3 gap-2 px-2 pt-3 pb-1 sm:px-3">
            <div className="rounded-2xl bg-cream-deep/60 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold tracking-wide text-forest-900/40 uppercase">
                Ағаштар
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-forest-950">
                {trees}
              </p>
            </div>
            <div className="rounded-2xl bg-sun/10 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold tracking-wide text-[#8a5a05]/60 uppercase">
                Эко-койын
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-[#8a5a05]">
                {formatNumber(profile.coins)}
              </p>
            </div>
            <div className="rounded-2xl bg-mint/60 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold tracking-wide text-forest-900/40 uppercase">
                Келесі ағаш
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-forest-700">
                {remaining}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1} className="space-y-4">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-forest-950">
                Ағаштың өсуі
              </h2>
              <span className="chip bg-mint text-forest-700">{stage.label}</span>
            </div>

            <div className="mt-5 flex items-center gap-5">
              <div className="relative h-32 w-32 shrink-0">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#e6efe4"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="url(#ring-grad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${dash} ${circumference}`}
                  />
                  <defs>
                    <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#34c77b" />
                      <stop offset="100%" stopColor="#b7e46a" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-forest-950">
                    {progress}
                  </span>
                  <span className="text-[10px] font-bold text-forest-900/40">
                    / {TREE_COST}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm font-extrabold text-forest-950">
                  {stage.note}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-forest-900/50">
                  Келесі ағаш өсу үшін тағы{" "}
                  <span className="font-extrabold text-forest-700">
                    {remaining} эко-койын
                  </span>{" "}
                  керек.
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-cream-deep/70 px-2.5 py-1 text-[10px] font-bold text-forest-900/50">
                  <Coins className="h-3.5 w-3.5 text-sun-deep" />
                  {formatNumber(profile.coins)} койын жиналды
                </div>
              </div>
            </div>

            <Link
              href="/tapshyrmalar"
              className="btn btn-soft mt-5 w-full justify-center py-3"
            >
              Келесі тапсырманы орындау
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-forest-900/10 bg-forest-950 p-5 text-white">
            <div className="flex items-center gap-2 text-lime">
              <Sparkles className="h-4 w-4" />
              <p className="text-xs font-extrabold tracking-wide uppercase">
                Эко-кеңес
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Бір ағаш жылына 20 кг-ға жуық көмірқышқыл газын сіңіреді. Сенің
              сандық орманың — табиғатқа деген нақты қадамың.
            </p>
          </div>
        </Reveal>
      </div>

      <section className="mt-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-forest-950">
              Эко-жетістіктер
            </h2>
            <p className="mt-1 text-sm text-forest-900/50">
              {unlocked} / {MILESTONES.length} марапат ашылды
            </p>
          </div>
          <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-forest-900/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-leaf to-lime"
              style={{
                width: `${Math.max(2, (unlocked / MILESTONES.length) * 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {MILESTONES.map((milestone, index) => {
            const isUnlocked = trees >= milestone.trees;
            const Icon = isUnlocked ? milestone.icon : Lock;
            return (
              <Reveal
                key={milestone.trees}
                delay={(index % 5) as 0 | 1 | 2 | 3 | 4}
              >
                <div
                  className={`card flex h-full flex-col items-center p-4 text-center transition ${
                    isUnlocked
                      ? "border-forest-500/25 bg-mint/30"
                      : "opacity-70"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isUnlocked
                        ? "bg-forest-800 text-lime"
                        : "bg-cream-deep text-forest-900/35"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs font-extrabold text-forest-950">
                    {milestone.title}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-forest-900/40">
                    {milestone.trees} ағаш
                  </p>
                  <span
                    className={`mt-2.5 rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                      isUnlocked
                        ? "bg-forest-600 text-white"
                        : "bg-cream-deep text-forest-900/40"
                    }`}
                  >
                    {isUnlocked ? "АШЫЛДЫ" : "ЖАБЫҚ"}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-forest-900/10 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-xl font-extrabold text-forest-950">
              Орманыңды тезірек өсір
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-forest-900/55">
              Әр тапсырма 25-тен 50-ге дейін эко-койын береді. Ең көп ұпай
              әкелетін тапсырмаларды таңдап, орманыңды тығызда.
            </p>
          </div>
          <Link
            href="/korsetkishter"
            className="btn btn-ghost shrink-0 px-5 py-3"
          >
            <Trophy className="h-4 w-4 text-sun-deep" />
            Көшбасшыларды көру
          </Link>
        </div>
      </section>
    </div>
  );
}
