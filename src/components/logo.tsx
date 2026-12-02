import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("h-10 w-10", className)}
    >
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f5138" />
          <stop offset="100%" stopColor="#1a9a63" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#logo-g)" />
      <circle cx="45" cy="18" r="5" fill="#f6c453" />
      <path
        d="M20 45c0-13 8-23 24-25-1 16-9 25-24 25Z"
        fill="#dff7e8"
      />
      <path
        d="M20 46c6-8 12-13 20-17"
        fill="none"
        stroke="#0a3d2d"
        strokeLinecap="round"
        strokeWidth="2.4"
      />
      <path
        d="M30 38c-2-6-1-11 2-15"
        fill="none"
        stroke="#0a3d2d"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function Logo({
  href = "/",
  compact = false,
  dark = false,
}: {
  href?: string;
  compact?: boolean;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2.5"
      aria-label="ECOQUEST: BIOGLOW — басты бет"
    >
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6 sm:h-10 sm:w-10" />
      <span className="leading-none">
        <span
          className={cn(
            "block text-[15px] font-extrabold tracking-tight sm:text-base",
            dark ? "text-white" : "text-forest-950",
          )}
        >
          ECOQUEST
          <span className="text-leaf">:</span> BIOGLOW
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 block text-[9px] font-bold tracking-[0.24em] uppercase",
              dark ? "text-white/55" : "text-forest-900/45",
            )}
          >
            Эко-ойын
          </span>
        )}
      </span>
    </Link>
  );
}
