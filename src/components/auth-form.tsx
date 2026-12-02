"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  School,
  UserRound,
} from "lucide-react";
import { signInAction, signUpAction } from "@/lib/actions/auth";
import { GRADE_LETTERS } from "@/lib/constants";
import type { ActionResult } from "@/lib/types";

const GRADES = Array.from({ length: 11 }, (_, index) => index + 1).flatMap(
  (grade) => GRADE_LETTERS.map((letter) => `${grade}${letter}`),
);

export function AuthForm({
  mode,
  next,
  configured,
}: {
  mode: "login" | "register";
  next?: string;
  configured: boolean;
}) {
  const action = mode === "login" ? signInAction : signUpAction;
  const [state, formAction, pending] = useActionState<
    ActionResult | undefined,
    FormData
  >(action, undefined);
  const [showPassword, setShowPassword] = useState(false);
  const isRegister = mode === "register";

  return (
    <div>
      <span className="eyebrow">
        {isRegister ? "Жаңа эко-қаһарман" : "Қош келдің"}
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-forest-950 sm:text-4xl">
        {isRegister ? "Эко-сапарға қосыл" : "Қайта оралдың!"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-forest-900/55">
        {isRegister
          ? "Атың, мектебің және сыныбыңды көрсет. Барлығы тегін — бір минутта бастайсың."
          : "Аккаунтыңа кіріп, тапсырмаларды жалғастыр және орманыңды өсір."}
      </p>

      {!configured && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-semibold text-amber-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          Сайт әзірге Supabase дерекқорына қосылмаған. Әкімші баптағаннан
          кейін тіркелу қолжетімді болады.
        </div>
      )}

      {state?.error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm font-semibold text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {state.error}
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-4">
        {next && <input type="hidden" name="next" value={next} />}

        {isRegister && (
          <>
            <div>
              <label htmlFor="fullName" className="label">
                Аты-жөнің
              </label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-forest-900/35" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Айгерім Нұрланқызы"
                  className="field pl-11"
                />
              </div>
            </div>

            <div>
              <label htmlFor="school" className="label">
                Мектебің
              </label>
              <div className="relative">
                <School className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-forest-900/35" />
                <input
                  id="school"
                  name="school"
                  type="text"
                  required
                  placeholder="№25 орта мектеп"
                  className="field pl-11"
                />
              </div>
            </div>

            <div className="relative">
              <label htmlFor="grade" className="label">
                Сыныбың
              </label>
              <select
                id="grade"
                name="grade"
                required
                defaultValue=""
                className="field appearance-none pr-10"
              >
                <option value="" disabled>
                  Сыныпты таңда
                </option>
                {GRADES.map((grade) => (
                  <option key={grade} value={grade}>
                    {grade}-сынып
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-forest-900/35" />
            </div>
          </>
        )}

        <div>
          <label htmlFor="email" className="label">
            Электрондық пошта
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-forest-900/35" />
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="sen@mail.kz"
              className="field pl-11"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="label">
            Құпия сөз
          </label>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-forest-900/35" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={isRegister ? 6 : undefined}
              autoComplete={isRegister ? "new-password" : "current-password"}
              placeholder={isRegister ? "Кемінде 6 таңба" : "Құпия сөзің"}
              className="field pr-11 pl-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 text-forest-900/40 transition hover:bg-mint hover:text-forest-700"
              aria-label={showPassword ? "Құпия сөзді жасыру" : "Құпия сөзді көрсету"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary w-full py-3.5"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {isRegister ? "Тіркеліп жатыр..." : "Кіріп жатыр..."}
            </>
          ) : (
            <>
              {isRegister ? "Тегін тіркелу" : "Кіру"}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-forest-900/55">
        {isRegister ? "Аккаунтың бар ма? " : "Аккаунтың жоқ па? "}
        <Link
          href={isRegister ? "/kiru" : "/tirkelu"}
          className="font-extrabold text-forest-700 underline decoration-lime decoration-2 underline-offset-4 transition hover:text-forest-800"
        >
          {isRegister ? "Кіру" : "Тегін тіркелу"}
        </Link>
      </p>

      {isRegister && (
        <p className="mt-4 text-center text-[11px] leading-relaxed font-semibold text-forest-900/35">
          Тіркеле отырып, сен эко-ойын ережелерін сақтауға және тек шынайы
          фотосуреттер жүктеуге уәде бересің.
        </p>
      )}
    </div>
  );
}
