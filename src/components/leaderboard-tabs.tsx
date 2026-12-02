"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Coins,
  Crown,
  Medal,
  Sprout,
  TreePine,
  Trophy,
  Users,
} from "lucide-react";
import type { ClassRow, LeaderboardStudent } from "@/lib/types";
import { cn, formatNumber, initials, treeCount } from "@/lib/utils";

function Avatar({
  name,
  size = "md",
  highlight = false,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  highlight?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-leaf font-extrabold text-white",
        size === "sm" && "h-9 w-9 text-[11px]",
        size === "md" && "h-11 w-11 text-xs",
        size === "lg" && "h-14 w-14 text-sm",
        highlight && "ring-2 ring-sun ring-offset-2 ring-offset-white",
      )}
    >
      {initials(name)}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-mint text-forest-700">
        <Sprout className="h-7 w-7" />
      </span>
      <p className="mt-4 text-lg font-extrabold text-forest-950">
        Әзірге нәтиже жоқ
      </p>
      <p className="mt-1.5 max-w-sm text-sm text-forest-900/50">
        Бірінші тапсырманы орындап, көшбасшылар тақтасының басына шық!
      </p>
      <Link href="/tapshyrmalar" className="btn btn-primary mt-5 px-5 py-2.5">
        Тапсырмаларға өту
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function Podium({ students, myId }: { students: LeaderboardStudent[]; myId: string }) {
  if (students.length === 0) return <EmptyState />;

  const top = students.slice(0, 3);
  const order = [top[1], top[0], top[2]].filter(Boolean) as LeaderboardStudent[];
  const heights = ["pt-8", "pt-0", "pt-12"];
  const medals = ["🥈", "🥇", "🥉"];

  return (
    <div className="rounded-3xl border border-forest-900/8 bg-gradient-to-b from-mint/50 to-white p-5 sm:p-7">
      <div className="flex items-end justify-center gap-3 sm:gap-6">
        {order.map((student, index) => {
          const place = index === 1 ? 1 : index === 0 ? 2 : 3;
          return (
            <div
              key={student.id}
              className={cn(
                "flex w-1/3 max-w-[11rem] flex-col items-center text-center",
                heights[index],
              )}
            >
              <span className="text-2xl">{medals[index]}</span>
              <div className="relative mt-1">
                <Avatar
                  name={student.full_name}
                  size={place === 1 ? "lg" : "md"}
                  highlight={student.id === myId}
                />
                {place === 1 && (
                  <Crown className="absolute -top-4 left-1/2 h-5 w-5 -translate-x-1/2 text-sun-deep" />
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-xs font-extrabold text-forest-950 sm:text-sm">
                {student.full_name}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[10px] font-semibold text-forest-900/40">
                {student.school} • {student.grade}
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-sun/15 px-2 py-0.5 text-[11px] font-extrabold text-[#8a5a05]">
                <Coins className="h-3 w-3 text-sun-deep" />
                {formatNumber(student.coins)}
              </span>
              <div
                className={cn(
                  "mt-3 w-full rounded-t-2xl",
                  place === 1
                    ? "h-20 bg-gradient-to-b from-[#f6c453] to-[#e8a72e]"
                    : place === 2
                      ? "h-14 bg-gradient-to-b from-[#e2e8f0] to-[#b6c2d1]"
                      : "h-10 bg-gradient-to-b from-[#e8c2a4] to-[#cd9a74]",
                )}
              >
                <span className="flex h-full items-start justify-center pt-1.5 text-lg font-extrabold text-forest-950/70">
                  {place}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LeaderboardTabs({
  students,
  classes,
  myId,
  mySchool,
  myGrade,
}: {
  students: LeaderboardStudent[];
  classes: ClassRow[];
  myId: string;
  mySchool: string;
  myGrade: string;
}) {
  const [tab, setTab] = useState<"students" | "classes">("students");

  const myClassIndex = classes.findIndex(
    (row) => row.school === mySchool && row.grade === myGrade,
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-full border border-forest-900/10 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setTab("students")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition",
              tab === "students"
                ? "bg-forest-800 text-white shadow-sm"
                : "text-forest-900/55 hover:text-forest-900",
            )}
          >
            <Trophy className="h-4 w-4" />
            Оқушылар
          </button>
          <button
            type="button"
            onClick={() => setTab("classes")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition",
              tab === "classes"
                ? "bg-forest-800 text-white shadow-sm"
                : "text-forest-900/55 hover:text-forest-900",
            )}
          >
            <Users className="h-4 w-4" />
            Сыныптар
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px] font-bold">
          <span className="rounded-full border border-forest-900/8 bg-white px-3 py-1.5 text-forest-900/55">
            Сенің орның:{" "}
            <span className="text-forest-800">
              {tab === "students"
                ? students.findIndex((s) => s.id === myId) >= 0
                  ? `${students.findIndex((s) => s.id === myId) + 1}-орын`
                  : "50+"
                : myClassIndex >= 0
                  ? `${myClassIndex + 1}-орын`
                  : "50+"}
            </span>
          </span>
          <span className="rounded-full border border-forest-900/8 bg-white px-3 py-1.5 text-forest-900/55">
            {tab === "students"
              ? `${students.length} оқушы`
              : `${classes.length} сынып`}
          </span>
        </div>
      </div>

      {tab === "students" ? (
        students.length === 0 ? (
          <div className="card mt-6">
            <EmptyState />
          </div>
        ) : (
          <>
            <div className="mt-6">
              <Podium students={students} myId={myId} />
            </div>

            <div className="card mt-4 overflow-hidden">
              <div className="flex items-center justify-between border-b border-forest-900/8 px-5 py-4">
                <p className="text-sm font-extrabold text-forest-950">
                  Жалпы тізім
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-forest-900/40">
                  <Coins className="h-3.5 w-3.5 text-sun-deep" />
                  Эко-койын
                </span>
              </div>
              <ul>
                {students.map((student, index) => {
                  const isMe = student.id === myId;
                  return (
                    <li
                      key={student.id}
                      className={cn(
                        "flex items-center gap-3 border-b border-forest-900/5 px-4 py-3.5 last:border-0 sm:px-5",
                        isMe && "bg-mint/40",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold",
                          index === 0
                            ? "bg-sun text-[#6b4600]"
                            : index === 1
                              ? "bg-[#e2e8f0] text-[#475569]"
                              : index === 2
                                ? "bg-[#f0d3bb] text-[#7c4a24]"
                                : "bg-cream-deep text-forest-900/45",
                        )}
                      >
                        {index + 1}
                      </span>
                      <Avatar name={student.full_name} size="sm" highlight={isMe} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-extrabold text-forest-950">
                          {student.full_name}
                          {isMe && (
                            <span className="ml-2 rounded-full bg-forest-600 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                              СЕН
                            </span>
                          )}
                        </p>
                        <p className="truncate text-[11px] font-semibold text-forest-900/40">
                          {student.school} • {student.grade}-сынып
                        </p>
                      </div>
                      <div className="hidden items-center gap-1 text-[11px] font-bold text-forest-700 sm:flex">
                        <TreePine className="h-3.5 w-3.5" />
                        {treeCount(student.coins)}
                      </div>
                      <span className="inline-flex min-w-16 items-center justify-end gap-1 text-sm font-extrabold text-forest-950">
                        <Coins className="h-3.5 w-3.5 text-sun-deep" />
                        {formatNumber(student.coins)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )
      ) : classes.length === 0 ? (
        <div className="card mt-6">
          <EmptyState />
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {classes.slice(0, 3).map((row, index) => (
              <div
                key={`${row.school}-${row.grade}`}
                className={cn(
                  "card relative overflow-hidden p-5",
                  index === 0 && "border-sun-deep/30 bg-gradient-to-br from-sun/15 to-white",
                  row.school === mySchool &&
                    row.grade === myGrade &&
                    "ring-2 ring-forest-500/30",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-800 text-sm font-extrabold text-lime">
                    {index + 1}
                  </span>
                  {index === 0 ? (
                    <Crown className="h-5 w-5 text-sun-deep" />
                  ) : (
                    <Medal className="h-5 w-5 text-forest-900/25" />
                  )}
                </div>
                <p className="mt-3 line-clamp-1 text-sm font-extrabold text-forest-950">
                  {row.school}
                </p>
                <p className="text-xs font-semibold text-forest-900/45">
                  {row.grade}-сынып • {row.students} оқушы
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-lg font-extrabold text-forest-800">
                  <Coins className="h-4 w-4 text-sun-deep" />
                  {formatNumber(row.total_coins)}
                </p>
              </div>
            ))}
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-forest-900/8 px-5 py-4">
              <p className="text-sm font-extrabold text-forest-950">
                Сыныптар рейтингі
              </p>
              <span className="text-[11px] font-bold text-forest-900/40">
                Жалпы эко-койын
              </span>
            </div>
            <ul>
              {classes.map((row, index) => {
                const isMine = row.school === mySchool && row.grade === myGrade;
                return (
                  <li
                    key={`${row.school}-${row.grade}`}
                    className={cn(
                      "flex items-center gap-3 border-b border-forest-900/5 px-4 py-3.5 last:border-0 sm:px-5",
                      isMine && "bg-mint/40",
                    )}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-deep text-xs font-extrabold text-forest-900/45">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-forest-950">
                        {row.school}
                        {isMine && (
                          <span className="ml-2 rounded-full bg-forest-600 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                            СЕНІҢ СЫНЫБЫҢ
                          </span>
                        )}
                      </p>
                      <p className="truncate text-[11px] font-semibold text-forest-900/40">
                        {row.grade}-сынып • {row.students} оқушы
                      </p>
                    </div>
                    <span className="hidden text-[11px] font-bold text-forest-700 sm:block">
                      үздік: {formatNumber(row.top_coins)}
                    </span>
                    <span className="inline-flex min-w-16 items-center justify-end gap-1 text-sm font-extrabold text-forest-950">
                      <Coins className="h-3.5 w-3.5 text-sun-deep" />
                      {formatNumber(row.total_coins)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
