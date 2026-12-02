import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";
import { LogoMark } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white px-3 py-1.5 text-xs font-bold tracking-[0.18em] text-forest-600 uppercase">
        <Leaf className="h-3.5 w-3.5" />
        404 — парақ табылмады
      </p>
      <h1 className="mt-5 text-4xl font-extrabold text-forest-950 sm:text-5xl">
        Бұл соқпақ жоқ екен
      </h1>
      <p className="mt-4 max-w-md text-forest-900/60">
        Іздеген бетіңіз табылмады. Басты бетке оралып, эко-сапарыңызды жалғастырыңыз.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        <ArrowLeft className="h-4 w-4" />
        Басты бетке оралу
      </Link>
    </main>
  );
}
