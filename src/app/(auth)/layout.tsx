import Link from "next/link";
import { ArrowLeft, Check, Leaf } from "lucide-react";
import { Logo } from "@/components/logo";
import { ForestScene } from "@/components/forest-scene";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-forest-950 p-10 text-white lg:flex lg:flex-col xl:p-14">
        <div
          className="pointer-events-none absolute -top-32 -right-20 h-96 w-96 rounded-full bg-lime/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 -left-24 h-96 w-96 rounded-full bg-leaf/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <Logo dark />
        </div>

        <div className="relative mt-16 max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.2em] text-lime uppercase">
            <Leaf className="h-3.5 w-3.5" />
            ECOQUEST: BIOGLOW
          </span>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold xl:text-5xl">
            Табиғат үшін ойна.
            <br />
            Болашақ үшін өсір.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
            Нақты экологиялық істерді орындап, эко-койын жина. Әр койын сандық
            орманыңда жаңа өмірге айналады.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              "5 нақты эко-тапсырма",
              "Мұғалім тексеретін фото-дәлел",
              "Оқушылар мен сыныптар рейтингі",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-semibold text-white/75"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime/20">
                  <Check className="h-3 w-3 text-lime" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-auto pt-12">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2">
            <div className="overflow-hidden rounded-2xl bg-[#eef8e9]">
              <ForestScene coins={400} uid="auth" />
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] font-semibold text-white/35">
            100% тегін • Қазақ тілінде • Оқушыларға арналған
          </p>
        </div>
      </aside>

      <main className="relative flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white/70 px-3.5 py-2 text-xs font-bold text-forest-900/65 transition hover:bg-white hover:text-forest-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Басты бет
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-md">{children}</div>
        </div>
        <p className="px-5 pb-6 text-center text-[11px] font-semibold text-forest-900/35">
          © {new Date().getFullYear()} ECOQUEST: BIOGLOW
        </p>
      </main>
    </div>
  );
}
