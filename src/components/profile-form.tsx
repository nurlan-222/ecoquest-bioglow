"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Save } from "lucide-react";
import { updateProfileAction } from "@/lib/actions/profile";
import { GRADE_LETTERS } from "@/lib/constants";
import type { ActionResult, Profile } from "@/lib/types";

const GRADES = Array.from({ length: 11 }, (_, index) => index + 1).flatMap(
  (grade) => GRADE_LETTERS.map((letter) => `${grade}${letter}`),
);

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction, pending] = useActionState<
    ActionResult | undefined,
    FormData
  >(updateProfileAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="fullName" className="label">
          Аты-жөнің
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          defaultValue={profile.full_name}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="school" className="label">
          Мектебің
        </label>
        <input
          id="school"
          name="school"
          type="text"
          required
          defaultValue={profile.school}
          className="field"
        />
      </div>

      <div className="relative">
        <label htmlFor="grade" className="label">
          Сыныбың
        </label>
        <select
          id="grade"
          name="grade"
          required
          defaultValue={profile.grade}
          className="field appearance-none pr-10"
        >
          {!GRADES.includes(profile.grade) && profile.grade && (
            <option value={profile.grade}>{profile.grade}-сынып</option>
          )}
          {GRADES.map((grade) => (
            <option key={grade} value={grade}>
              {grade}-сынып
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 bottom-3.5 h-4 w-4 text-forest-900/35" />
      </div>

      {state?.error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {state.error}
        </div>
      )}

      {state?.success && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-forest-500/25 bg-mint p-3.5 text-xs font-semibold text-forest-700"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          {state.success}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary w-full py-3"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Сақталып жатыр...
          </>
        ) : (
          <>
            <Save className="h-4 w-4" />
            Өзгерістерді сақтау
          </>
        )}
      </button>
    </form>
  );
}
