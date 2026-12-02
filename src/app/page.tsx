import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Coins,
  Compass,
  Leaf,
  Medal,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { ForestScene, TreeStage } from "@/components/forest-scene";
import { TaskIcon } from "@/components/task-icon";
import { CoinBadge } from "@/components/coin-badge";
import { ECO_FACTS, TASK_FALLBACK, TREE_COST } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: UserPlus,
    title: "Тіркел",
    text: "Атың, мектебің және сыныбыңды көрсетіп, тегін аккаунт аш.",
  },
  {
    icon: Compass,
    title: "Тапсырма таңда",
    text: "Бес эко-тапсырманың ішінен өзіңе ұнағанын таңдап, орында.",
  },
  {
    icon: Camera,
    title: "Фото жүкте",
    text: "Орындалған жұмыстың дәлелін фотосуретпен жүкте.",
  },
  {
    icon: Coins,
    title: "Орманды өсір",
    text: "Мұғалім мақұлдаған соң эко-койын жинап, ағаш өсір.",
  },
];

const TASK_TINTS: Record<string, string> = {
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

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden">
        {/* HERO */}
        <section className="relative">
          <div
            className="pointer-events-none absolute -top-24 -right-32 h-[30rem] w-[30rem] rounded-full bg-lime/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-leaf/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="container-page relative grid items-center gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pt-20 lg:pb-24">
            <div>
              <Reveal>
                <span className="eyebrow">
                  <Leaf className="h-3.5 w-3.5 text-leaf" />
                  Мектеп эко-ойыны • 100% тегін
                </span>
              </Reveal>

              <Reveal delay={1}>
                <h1 className="mt-6 text-[clamp(2.5rem,4.1vw,3.9rem)] leading-[1.04] font-extrabold text-forest-950">
                  Табиғатты құтқар.
                  <br />
                  Өз{" "}
                  <span className="relative inline-block">
                    <span className="text-gradient">орманыңды</span>
                    <svg
                      viewBox="0 0 240 14"
                      className="absolute -bottom-1 left-0 h-3 w-full text-lime"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 10c50-8 120-9 236-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  өсір!
                </h1>
              </Reveal>

              <Reveal delay={2}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-forest-900/65 sm:text-lg">
                  Экологиялық тапсырмаларды орында, фотосуретпен дәлелде және
                  эко-койын жина. Әр жиналған койын сандық орманыңда жаңа ағаш
                  болып өседі.
                </p>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/tirkelu" className="btn btn-primary px-7 py-3.5">
                    Тегін тіркелу
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/kiru" className="btn btn-ghost px-7 py-3.5">
                    Аккаунтыма кіру
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={4}>
                <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-forest-900/55">
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint">
                      <Check className="h-3 w-3 text-forest-600" />
                    </span>
                    5 эко-тапсырма
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint">
                      <Check className="h-3 w-3 text-forest-600" />
                    </span>
                    Сынып рейтингі
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint">
                      <Check className="h-3 w-3 text-forest-600" />
                    </span>
                    Қазақ тілінде
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative">
              <div className="relative rounded-[2.5rem] border border-white/80 bg-white/70 p-3 shadow-soft backdrop-blur-sm sm:p-4">
                <div className="overflow-hidden rounded-[2rem] bg-[#eef8e9] ring-1 ring-forest-900/5">
                  <ForestScene coins={300} uid="hero" />
                </div>

                <div className="absolute -top-4 -left-3 animate-float rounded-2xl border border-white bg-white/95 p-3 shadow-card backdrop-blur sm:-left-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint text-forest-700">
                      <Sprout className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold text-forest-900/45">
                        Ағаш отырғызу
                      </p>
                      <p className="text-sm font-extrabold text-forest-950">
                        +50 эко-койын
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute -right-2 -bottom-5 animate-float-slow rounded-2xl border border-white bg-white/95 p-3.5 shadow-card backdrop-blur sm:-right-5"
                  style={{ animationDelay: "-2.5s" }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[11px] font-bold text-forest-900/45">
                      Келесі ағашқа
                    </p>
                    <span className="text-xs font-extrabold text-forest-700">
                      50 / {TREE_COST}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-forest-900/10">
                    <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-leaf to-lime" />
                  </div>
                </div>

                <div className="absolute top-1/3 -right-3 hidden rounded-full border border-white bg-forest-800 px-3 py-2 text-[11px] font-extrabold text-white shadow-card sm:block">
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="h-3.5 w-3.5 text-sun" />
                    Сынып көшбасшысы
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ECO FACTS MARQUEE */}
        <section className="relative border-y border-forest-900/10 bg-forest-950 py-4">
          <div className="flex overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
              {[...ECO_FACTS, ...ECO_FACTS].map((fact, index) => (
                <span
                  key={index}
                  className="inline-flex shrink-0 items-center gap-3 text-xs font-semibold tracking-wide whitespace-nowrap text-white/65 sm:text-sm"
                >
                  <Leaf className="h-3.5 w-3.5 shrink-0 text-lime" />
                  {fact}
                  <span className="ml-4 h-1 w-1 rounded-full bg-white/20" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO PLAY */}
        <section id="qalai-oinau" className="scroll-mt-24 py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="max-w-2xl">
              <span className="eyebrow">
                <Compass className="h-3.5 w-3.5 text-leaf" />
                Қалай ойнау
              </span>
              <h2 className="section-title mt-5">
                Төрт қадам — және сен{" "}
                <span className="text-forest-600">эко-қаһармансың</span>
              </h2>
              <p className="mt-4 text-forest-900/60">
                Ойын қарапайым: нақты әрекет жаса, оны фотосуретпен дәлелде,
                марапат ал. Барлығы мектепте немесе үйде орындалады.
              </p>
            </Reveal>

            <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div
                className="pointer-events-none absolute top-16 right-10 left-10 hidden border-t-2 border-dashed border-forest-900/15 lg:block"
                aria-hidden="true"
              />
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal
                    key={step.title}
                    delay={(index + 1) as 1 | 2 | 3 | 4}
                    className="relative"
                  >
                    <div className="group card h-full p-6 transition duration-500 hover:-translate-y-1.5 hover:border-forest-500/25">
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest-700 transition group-hover:bg-forest-800 group-hover:text-lime">
                          <Icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                        </span>
                        <span className="text-4xl font-extrabold text-forest-900/10">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-extrabold text-forest-950">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-forest-900/60">
                        {step.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* TASKS */}
        <section
          id="tapshyrmalar"
          className="scroll-mt-24 border-y border-forest-900/8 bg-white/55 py-20 sm:py-24"
        >
          <div className="container-page">
            <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="eyebrow">
                  <Sprout className="h-3.5 w-3.5 text-leaf" />
                  Эко-тапсырмалар
                </span>
                <h2 className="section-title mt-5">
                  Бес нақты іс. Бес түрлі марапат.
                </h2>
                <p className="mt-4 text-forest-900/60">
                  Әр тапсырма — табиғатқа нақты пайда. Орындаған сайын көбірек
                  эко-койын жинап, орманыңды тезірек өсіресің.
                </p>
              </div>
              <Link
                href="/tapshyrmalar"
                className="btn btn-ghost shrink-0 px-5 py-3"
              >
                Барлық тапсырмалар
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {TASK_FALLBACK.map((task, index) => (
                <Reveal
                  key={task.slug}
                  delay={(index + 1) as 1 | 2 | 3 | 4 | 5}
                  className={cn(index === 0 && "xl:row-span-1")}
                >
                  <Link
                    href={`/tapshyrmalar/${task.slug}`}
                    className="group card flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1.5 hover:border-forest-500/25 hover:shadow-soft"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "flex h-13 w-13 items-center justify-center rounded-2xl p-3 transition duration-500 group-hover:scale-105",
                          TASK_TINTS[task.icon] ?? "bg-mint text-forest-700",
                        )}
                      >
                        <TaskIcon
                          icon={task.icon}
                          className="h-6 w-6"
                          strokeWidth={1.8}
                        />
                      </span>
                      <CoinBadge amount={task.coins} size="sm" />
                    </div>

                    <h3 className="mt-5 text-xl font-extrabold text-forest-950">
                      {task.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-900/60">
                      {task.short_description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-forest-900/8 pt-4">
                      <span
                        className={cn(
                          "chip",
                          DIFFICULTY_STYLES[task.difficulty],
                        )}
                      >
                        {task.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-forest-700">
                        Ашу
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}

              <Reveal delay={3} className="md:col-span-2 xl:col-span-1">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-forest-950 p-6 text-white shadow-soft">
                  <div
                    className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-lime/20 blur-2xl"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.18em] text-lime uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      Барлығы бір жерде
                    </span>
                    <h3 className="mt-5 text-2xl leading-tight font-extrabold">
                      Тапсырмаларды орындап, өз орманыңды бақыла
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      Әр мақұлданған жұмыс эко-койынға айналады. 100 койын
                      жиналса — орманыңда жаңа ағаш өседі.
                    </p>
                  </div>
                  <Link
                    href="/tirkelu"
                    className="btn btn-lime mt-6 w-full justify-center"
                  >
                    Ойынды бастау
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FOREST */}
        <section id="orman" className="scroll-mt-24 py-20 sm:py-24">
          <div className="container-page">
            <div className="grain relative overflow-hidden rounded-[2.5rem] border border-forest-900/10 bg-white shadow-soft">
              <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
                <div>
                  <Reveal>
                    <span className="eyebrow">
                      <Sprout className="h-3.5 w-3.5 text-leaf" />
                      Сандық орман
                    </span>
                    <h2 className="section-title mt-5">
                      Әр койын — бір жасыл парақ
                    </h2>
                    <p className="mt-4 text-forest-900/60">
                      Эко-койындарың сандық орманға айналады. Ағаш өскен сайын
                      ол үлкейіп, орманың тығыздалады. Бұл — сенің нақты
                      істеріңнің көрінісі.
                    </p>
                  </Reveal>

                  <Reveal delay={2}>
                    <ul className="mt-7 space-y-3">
                      {[
                        "Әр 100 эко-койын бір жаңа ағаш береді",
                        "Ағаштар өсіп, кезең сайын үлкейеді",
                        "Орманыңды достарыңмен және сыныбыңмен салыстыр",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm font-semibold text-forest-900/75"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint">
                            <Check className="h-3 w-3 text-forest-600" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={3}>
                    <Link
                      href="/orman"
                      className="btn btn-primary mt-8 px-6 py-3"
                    >
                      Менің орманым
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Reveal>
                </div>

                <Reveal delay={2}>
                  <div className="overflow-hidden rounded-[2rem] bg-[#eef8e9] ring-1 ring-forest-900/5">
                    <ForestScene coins={500} uid="landing-forest" />
                  </div>
                </Reveal>
              </div>

              <div className="border-t border-forest-900/8 bg-cream/60 px-6 py-6 sm:px-10">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { stage: 0 as const, label: "Тұқым", note: "0–24 койын" },
                    { stage: 1 as const, label: "Өскін", note: "25–49 койын" },
                    { stage: 2 as const, label: "Жас ағаш", note: "50–74 койын" },
                    { stage: 3 as const, label: "Толық ағаш", note: "75–99 койын" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center rounded-2xl bg-white/70 px-3 py-4 text-center"
                    >
                      <TreeStage stage={item.stage} />
                      <p className="mt-1 text-xs font-extrabold text-forest-950">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-forest-900/40">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEADERBOARDS */}
        <section
          id="koshbasshylar"
          className="scroll-mt-24 bg-forest-950 py-20 text-white sm:py-24"
        >
          <div className="container-page">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.2em] text-lime uppercase">
                  <Trophy className="h-3.5 w-3.5" />
                  Көшбасшылар
                </span>
                <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold sm:text-4xl md:text-5xl">
                  Сыныбыңды шыңға шығар
                </h2>
                <p className="mt-4 max-w-md text-white/60">
                  Жеке және сыныптық рейтингтерде бақ сынас. Әр мақұлданған
                  тапсырма саған және сыныбыңа ұпай әкеледі.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <Users className="h-5 w-5 text-lime" />
                    <p className="mt-3 text-sm font-extrabold">Оқушылар рейтингі</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/50">
                      Ең көп эко-койын жинаған оқушылар.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <Medal className="h-5 w-5 text-sun" />
                    <p className="mt-3 text-sm font-extrabold">Сыныптар рейтингі</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/50">
                      Мектеп пен сынып бойынша жалпы ұпай.
                    </p>
                  </div>
                </div>

                <Link
                  href="/korsetkishter"
                  className="btn btn-lime mt-7 px-6 py-3"
                >
                  Рейтингті көру
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>

              <Reveal delay={2}>
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-7">
                  <div
                    className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-lime/15 blur-3xl"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-extrabold">Жеке рейтинг</p>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white/60">
                      Үздік 3
                    </span>
                  </div>

                  <div className="mt-6 flex items-end justify-center gap-3 sm:gap-5">
                    {[
                      { place: 2, height: "h-24", color: "from-[#cbd5e1] to-[#94a3b8]", medal: "🥈" },
                      { place: 1, height: "h-32", color: "from-[#f6c453] to-[#e8a72e]", medal: "🥇" },
                      { place: 3, height: "h-20", color: "from-[#e2b08a] to-[#c98a5e]", medal: "🥉" },
                    ].map((item) => (
                      <div
                        key={item.place}
                        className="flex w-1/3 max-w-[7.5rem] flex-col items-center"
                      >
                        <span className="text-2xl">{item.medal}</span>
                        <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
                          <Sprout className="h-5 w-5 text-lime" />
                        </div>
                        <div
                          className={cn(
                            "mt-2 flex w-full items-start justify-center rounded-t-xl bg-gradient-to-b pt-2 text-lg font-extrabold text-forest-950",
                            item.height,
                            item.color,
                          )}
                        >
                          {item.place}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 space-y-2.5">
                    {[1, 2, 3].map((place) => (
                      <div
                        key={place}
                        className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-3 py-2.5"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-extrabold text-white/70">
                          {place}
                        </span>
                        <div className="h-2.5 flex-1 rounded-full bg-white/10" />
                        <div className="h-2.5 w-16 rounded-full bg-lime/40" />
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-center text-[11px] font-semibold text-white/35">
                    Рейтинг мақұлданған тапсырмалар бойынша жаңарады
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 sm:py-24">
          <div className="container-page">
            <Reveal>
              <div className="grain relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-forest-800 via-forest-700 to-forest-900 px-6 py-14 text-center text-white shadow-soft sm:px-12 sm:py-20">
                <div
                  className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-lime/20 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-leaf/20 blur-3xl"
                  aria-hidden="true"
                />

                <span className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.2em] text-lime uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Тегін • Қазақша • Оқушыларға
                </span>
                <h2 className="relative mx-auto mt-6 max-w-2xl text-3xl leading-tight font-extrabold sm:text-5xl">
                  Бүгін баста. Бірінші ағашыңды өсір.
                </h2>
                <p className="relative mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
                  Тіркелу тегін. Бір тапсырма — бір нақты жақсылық. Орманың сені
                  күтіп тұр.
                </p>
                <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/tirkelu" className="btn btn-lime px-7 py-3.5">
                    Тегін тіркелу
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/kiru"
                    className="btn border border-white/20 bg-white/5 px-7 py-3.5 text-white hover:bg-white/10"
                  >
                    Кіру
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
