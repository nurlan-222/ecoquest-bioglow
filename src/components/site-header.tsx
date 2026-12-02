"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE } from "@/lib/constants";

const links = [
  { href: "#qalai-oinau", label: "Қалай ойнау" },
  { href: "#tapshyrmalar", label: "Тапсырмалар" },
  { href: "#orman", label: "Сандық орман" },
  { href: "#koshbasshylar", label: "Көшбасшылар" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-900/5 bg-cream/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-forest-900/70 transition hover:bg-mint/70 hover:text-forest-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/kiru" className="btn btn-ghost px-4 py-2.5">
            Кіру
          </Link>
          <Link href="/tirkelu" className="btn btn-primary px-4 py-2.5">
            Тегін бастау
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-900/10 bg-white text-forest-900 md:hidden"
          aria-label={open ? "Мәзірді жабу" : "Мәзірді ашу"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-forest-900/5 bg-cream/95 backdrop-blur-xl md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-forest-900/80 transition hover:bg-mint/60"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                href="/kiru"
                onClick={() => setOpen(false)}
                className="btn btn-ghost"
              >
                Кіру
              </Link>
              <Link
                href="/tirkelu"
                onClick={() => setOpen(false)}
                className="btn btn-primary"
              >
                Тіркелу
              </Link>
            </div>
            <p className="mt-3 px-2 text-[11px] font-semibold tracking-wide text-forest-900/40 uppercase">
              {SITE.tagline}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
