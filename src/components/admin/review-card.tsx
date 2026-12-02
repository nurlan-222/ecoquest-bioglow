/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ExternalLink,
  ImageIcon,
  Loader2,
  MessageSquareQuote,
  X,
} from "lucide-react";
import { reviewSubmissionAction } from "@/lib/actions/admin";
import { StatusBadge } from "@/components/status-badge";
import type { SubmissionWithRelations } from "@/lib/types";
import { formatDateTime, initials } from "@/lib/utils";

export function AdminReviewCard({
  submission,
  photoUrl,
}: {
  submission: SubmissionWithRelations;
  photoUrl?: string;
}) {
  const router = useRouter();
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState<"approved" | "rejected" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const isPending = submission.status === "pending";
  const student = submission.profiles;
  const task = submission.tasks;

  async function review(status: "approved" | "rejected") {
    if (!isPending || busy) return;
    if (status === "rejected" && comment.trim().length < 3) {
      setError("Қабылдамау себебін қысқаша жазыңыз (кемінде 3 таңба).");
      return;
    }

    setBusy(status);
    setError(null);
    const result = await reviewSubmissionAction(
      submission.id,
      status,
      comment,
    );

    if (result.error) {
      setError(result.error);
      setBusy(null);
      return;
    }

    setDone(result.success ?? "Шешім сақталды.");
    setBusy(null);
    router.refresh();
  }

  return (
    <article className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-900/8 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-leaf text-[11px] font-extrabold text-white">
            {initials(student?.full_name ?? "Оқушы")}
          </span>
          <div>
            <p className="text-sm font-extrabold text-forest-950">
              {student?.full_name ?? "Оқушы"}
            </p>
            <p className="text-[11px] font-semibold text-forest-900/40">
              {student?.school ?? "—"} • {student?.grade ?? "—"}-сынып
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={submission.status} />
          <span className="text-[10px] font-semibold text-forest-900/35">
            {formatDateTime(submission.created_at)}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-forest-950">
            {task?.title ?? "Тапсырма"}
          </p>
          <span className="chip bg-sun/15 text-[#8a5a05]">
            +{task?.coins ?? 0} койын
          </span>
        </div>

        <div className="relative mt-3 overflow-hidden rounded-2xl bg-mint/40">
          {photoUrl ? (
            <a
              href={photoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              title="Фотосуретті үлкейтіп ашу"
            >
              <img
                src={photoUrl}
                alt={`${student?.full_name ?? "Оқушы"} жүктеген дәлел`}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <span className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-forest-950/60 text-white backdrop-blur">
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          ) : (
            <div className="flex h-56 w-full flex-col items-center justify-center gap-2 text-forest-700/40">
              <ImageIcon className="h-7 w-7" />
              <span className="text-[11px] font-semibold">
                Фотосуретті жүктеу мүмкін болмады
              </span>
            </div>
          )}
        </div>

        {submission.note && (
          <p className="mt-3 rounded-xl bg-cream-deep/60 px-3 py-2 text-xs leading-relaxed font-medium text-forest-900/60">
            «{submission.note}»
          </p>
        )}

        {submission.admin_comment && (
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-cream-deep/60 px-3 py-2 text-xs font-semibold text-forest-900/60">
            <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" />
            {submission.admin_comment}
          </p>
        )}

        {isPending ? (
          <div className="mt-4">
            <label
              htmlFor={`comment-${submission.id}`}
              className="mb-1.5 block text-[11px] font-bold text-forest-900/50"
            >
              Түсініктеме{" "}
              <span className="font-semibold text-forest-900/30">
                (қабылдамағанда міндетті)
              </span>
            </label>
            <textarea
              id={`comment-${submission.id}`}
              rows={2}
              maxLength={500}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Мысалы: Фотосурет бұлыңғыр, қайта жүктеңіз."
              className="field resize-none text-xs"
            />

            {error && (
              <p className="mt-2 flex items-start gap-1.5 text-[11px] font-semibold text-red-600">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {error}
              </p>
            )}

            {done && (
              <p className="mt-2 flex items-start gap-1.5 text-[11px] font-semibold text-forest-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {done}
              </p>
            )}

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => review("approved")}
                disabled={busy !== null}
                className="btn btn-primary py-2.5 text-xs"
              >
                {busy === "approved" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                Мақұлдау
              </button>
              <button
                type="button"
                onClick={() => review("rejected")}
                disabled={busy !== null}
                className="btn btn-danger py-2.5 text-xs"
              >
                {busy === "rejected" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <X className="h-4 w-4" />
                )}
                Қабылдамау
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-[11px] font-semibold text-forest-900/35">
            Шешім қабылданды
            {submission.reviewed_at
              ? ` • ${formatDateTime(submission.reviewed_at)}`
              : ""}
            {submission.coins_awarded > 0
              ? ` • +${submission.coins_awarded} эко-койын`
              : ""}
          </p>
        )}
      </div>
    </article>
  );
}
