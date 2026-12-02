import Link from "next/link";
import { Leaf, Heart } from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-forest-900/10 bg-forest-950 text-white/70">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
            {SITE.description}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/60">
            <Leaf className="h-3.5 w-3.5 text-leaf" />
            Оқушыларға арналған тегін эко-ойын
          </p>
        </div>

        <div>
          <p className="text-xs font-extrabold tracking-[0.2em] text-white/40 uppercase">
            Ойын
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link className="transition hover:text-white" href="/tapshyrmalar">
                Тапсырмалар
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href="/orman">
                Сандық орман
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href="/korsetkishter">
                Көшбасшылар
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href="/mansap">
                Профиль
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-extrabold tracking-[0.2em] text-white/40 uppercase">
            Аккаунт
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link className="transition hover:text-white" href="/tirkelu">
                Тіркелу
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href="/kiru">
                Кіру
              </Link>
            </li>
            <li>
              <a className="transition hover:text-white" href="/#qalai-oinau">
                Қалай ойнау
              </a>
            </li>
            <li>
              <a className="transition hover:text-white" href="/#tapshyrmalar">
                Тапсырмалар туралы
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Барлық құқықтар қорғалған.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Табиғатты <Heart className="h-3.5 w-3.5 text-leaf" /> сүйіп жасалды
          </p>
        </div>
      </div>
    </footer>
  );
}
