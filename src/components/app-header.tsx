"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Coins,
  LogOut,
  Menu,
  ShieldCheck,
  Sprout,
  Trees,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { signOutAction } from "@/lib/actions/auth";
import type { Profile } from "@/lib/types";
import { cn, formatNumber, initials, treeCount } from "@/lib/utils";

const NAV = [
  { href: "/tapshyrmalar", label: "Тапсырмалар", icon: Sprout },
  { href: "/orman", label: "Орманым", icon: Trees },
  { href: "/korsetkishter", label: "Көшбасшылар", icon: Trophy },
  { href: "/mansap", label: "Профиль", icon: UserRound },
];

export function AppHeader({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isAdmin = profile.role === "admin";

  return (
    <header className="sticky top-0 z-50 border-b border-forest-900/5 bg-cream/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]">
        <div className="flex items-center gap-6">
          <Logo compact />
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold transition",
                    active
                      ? "bg-forest-800 text-white shadow-sm"
                      : "text-forest-900/65 hover:bg-mint/70 hover:text-forest-900",
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.2} />
                  {item.label}
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                href="/admin"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold transition",
                  pathname.startsWith("/admin")
                    ? "bg-sun text-forest-950"
                    : "text-[#8a5a05] hover:bg-sun/20",
                )}
              >
                <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
                Әкімші
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-sun-deep/25 bg-sun/15 px-3 py-1.5 text-sm font-extrabold text-[#8a5a05]"
            title="Эко-койындарың"
          >
            <Coins className="h-4 w-4 text-sun-deep" />
            {formatNumber(profile.coins)}
          </span>

          <Link
            href="/mansap"
            className="group flex items-center gap-2"
            aria-label="Профильге өту"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-leaf text-xs font-extrabold text-white shadow-sm transition group-hover:scale-105">
              {initials(profile.full_name)}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-900/10 bg-white text-forest-900 lg:hidden"
            aria-label={open ? "Мәзірді жабу" : "Мәзірді ашу"}
            aria-expanded={open}
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-forest-900/5 bg-cream/97 backdrop-blur-xl lg:hidden">
          <div className="container-page space-y-1 py-4">
            <div className="mb-3 flex items-center gap-3 rounded-2xl border border-forest-900/8 bg-white/70 p-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-leaf text-sm font-extrabold text-white">
                {initials(profile.full_name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-forest-950">
                  {profile.full_name}
                </p>
                <p className="truncate text-xs text-forest-900/50">
                  {profile.school} • {profile.grade}-сынып
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-forest-700">
                <Trees className="h-3.5 w-3.5" />
                {treeCount(profile.coins)}
              </span>
            </div>

            {NAV.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition",
                    active
                      ? "bg-forest-800 text-white"
                      : "text-forest-900/75 hover:bg-mint/60",
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {item.label}
                </Link>
              );
            })}

            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#8a5a05] transition hover:bg-sun/20"
              >
                <ShieldCheck className="h-4.5 w-4.5" />
                Әкімші панелі
              </Link>
            )}

            <form action={signOutAction} className="pt-2">
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                <LogOut className="h-4.5 w-4.5" />
                Шығу
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
