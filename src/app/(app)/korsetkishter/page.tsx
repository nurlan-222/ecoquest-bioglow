import type { Metadata } from "next";
import { Coins, Medal, Trophy, Users } from "lucide-react";
import { requireProfile } from "@/lib/auth";
import {
  getClassLeaderboard,
  getMyStats,
  getStudentLeaderboard,
} from "@/lib/data";
import { LeaderboardTabs } from "@/components/leaderboard-tabs";
import { Reveal } from "@/components/reveal";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Көшбасшылар",
  description:
    "Оқушылар мен сыныптар арасындағы эко-койын рейтингі. Сыныбыңды шыңға шығар!",
};

export default async function LeaderboardPage() {
  const profile = await requireProfile();
  const [students, classes, stats] = await Promise.all([
    getStudentLeaderboard(50),
    getClassLeaderboard(50),
    getMyStats(profile.id, profile.coins),
  ]);

  const classRank =
    classes.findIndex(
      (row) => row.school === profile.school && row.grade === profile.grade,
    ) + 1;

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow">
            <Trophy className="h-3.5 w-3.5 text-leaf" />
            Көшбасшылар тақтасы
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-forest-950 sm:text-4xl">
            Кім ең жасыл қаһарман?
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest-900/55 sm:text-base">
            Мақұлданған тапсырмалар бойынша жиналған эко-койындар рейтингті
            қалыптастырады. Әр тапсырма — саған да, сыныбыңа да ұпай.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <div className="rounded-2xl border border-forest-900/10 bg-white px-4 py-3 shadow-sm">
            <p className="text-[10px] font-bold tracking-wide text-forest-900/40 uppercase">
              Жеке орын
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-lg font-extrabold text-forest-950">
              <Medal className="h-4 w-4 text-sun-deep" />
              {stats.rank}-орын
            </p>
          </div>
          <div className="rounded-2xl border border-forest-900/10 bg-white px-4 py-3 shadow-sm">
            <p className="text-[10px] font-bold tracking-wide text-forest-900/40 uppercase">
              Эко-койын
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-lg font-extrabold text-forest-950">
              <Coins className="h-4 w-4 text-sun-deep" />
              {formatNumber(profile.coins)}
            </p>
          </div>
          <div className="rounded-2xl border border-forest-900/10 bg-white px-4 py-3 shadow-sm">
            <p className="text-[10px] font-bold tracking-wide text-forest-900/40 uppercase">
              Сынып орны
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-lg font-extrabold text-forest-950">
              <Users className="h-4 w-4 text-forest-600" />
              {classRank > 0 ? `${classRank}-орын` : "—"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7">
        <LeaderboardTabs
          students={students}
          classes={classes}
          myId={profile.id}
          mySchool={profile.school}
          myGrade={profile.grade}
        />
      </div>

      <Reveal className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Coins,
            title: "Қалай есептеледі?",
            text: "Тек мұғалім мақұлдаған тапсырмалардың эко-койындары есепке алынады.",
          },
          {
            icon: Users,
            title: "Сынып ұпайы",
            text: "Сыныптың жалпы ұпайы — сол сынып оқушыларының барлық койындарының қосындысы.",
          },
          {
            icon: Trophy,
            title: "Әділ жарыс",
            text: "Әр оқушы әр тапсырманы бір рет қана орындап, марапат ала алады.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="card p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint text-forest-700">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-extrabold text-forest-950">
                {item.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-forest-900/50">
                {item.text}
              </p>
            </div>
          );
        })}
      </Reveal>
    </div>
  );
}
