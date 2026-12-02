"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, Trees, Trophy, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/tapshyrmalar", label: "Тапсырма", icon: Sprout },
  { href: "/orman", label: "Орман", icon: Trees },
  { href: "/korsetkishter", label: "Рейтинг", icon: Trophy },
  { href: "/mansap", label: "Профиль", icon: UserRound },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/8 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      aria-label="Негізгі мәзір"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 px-2">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-2xl px-2 py-2.5 text-[10px] font-bold transition",
                active ? "text-forest-700" : "text-forest-900/45",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-12 items-center justify-center rounded-full transition",
                  active ? "bg-mint" : "bg-transparent",
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
