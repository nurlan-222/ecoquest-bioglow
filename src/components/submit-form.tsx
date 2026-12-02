"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { createSubmissionAction } from "@/lib/actions/submissions";
import { fileExtension, isImageFile } from "@/lib/utils";

const MAX_SIZE = 4 * 1024 * 1024;

export function SubmitForm({
  userId,
  taskSlug,
  taskTitle,
}: {
  userId: string;
  taskSlug: string;
  taskTitle: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function pickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    setError(null);
    setSuccess(null);
    if (!selected) return;

    if (!isImageFile(selected)) {
      setError("Тек JPG, PNG, WEBP немесе HEIC фотосуреттер қабылданады.");
      event.target.value = "";
      return;
    }
    if (selected.size > MAX_SIZE) {
      setError("Фотосурет 4 МБ-тан аспауы керек. Кішірек сурет таңдаңыз.");
      event.target.value = "";
      return;
    }

    if (preview) URL.revokeObjectURL(preview);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    if (!file) {
      setError("Алдымен орындалған жұмыстың фотосуретін таңдаңыз.");
      return;
    }

    setBusy(true);
    setError(null);
    setSuccess(null);
    setStage("Фотосурет жүктелуде...");

    const supabase = createClient();
    const path = `${userId}/${crypto.randomUUID()}.${fileExtension(file)}`;

    const { error: uploadError } = await supabase.storage
      .from("proofs")
      .upload(path, file, {
        cacheControl: "3600",
        contentType: file.type || undefined,
        upsert: false,
      });

    if (uploadError) {
      setBusy(false);
      setStage("");
      setError(
        "Фотосуретті жүктеу мүмкін болмады. Интернет байланысын тексеріп, қайталап көріңіз.",
      );
      return;
    }

    setStage("Өтінім сақталуда...");

    const formData = new FormData();
    formData.set("taskSlug", taskSlug);
    formData.set("photoPath", path);
    formData.set("note", note);

    const result = await createSubmissionAction(undefined, formData);

    if (result.error) {
      await supabase.storage.from("proofs").remove([path]);
      setBusy(false);
      setStage("");
      setError(result.error);
      return;
    }

    setBusy(false);
    setStage("");
    setSuccess(
      result.success ??
        "Өтініміңіз тексеруге жіберілді. Нәтижесін профильден көресіз.",
    );
    setNote("");
    clearFile();
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <p className="label">Фото-дәлел</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic"
          onChange={pickFile}
          className="sr-only"
          id="proof-photo"
        />

        {preview ? (
          <div className="relative overflow-hidden rounded-2xl border border-forest-900/10 bg-mint/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Таңдалған фотосуреттің алдын ала көрінісі"
              className="h-52 w-full object-cover"
            />
            <button
              type="button"
              onClick={clearFile}
              className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-forest-950/70 text-white backdrop-blur transition hover:bg-forest-950"
              aria-label="Фотосуретті алып тастау"
            >
              <X className="h-4 w-4" />
            </button>
            <label
              htmlFor="proof-photo"
              className="absolute bottom-2 left-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-forest-900 backdrop-blur transition hover:bg-white"
            >
              <Camera className="h-3.5 w-3.5" />
              Өзгерту
            </label>
          </div>
        ) : (
          <label
            htmlFor="proof-photo"
            className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-forest-900/15 bg-cream/60 px-5 py-8 text-center transition hover:border-forest-500/40 hover:bg-mint/30"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest-700 transition group-hover:scale-105">
              <ImagePlus className="h-5.5 w-5.5" />
            </span>
            <span className="mt-3 text-sm font-extrabold text-forest-950">
              Фотосурет таңдау
            </span>
            <span className="mt-1 text-[11px] font-semibold text-forest-900/40">
              JPG, PNG, WEBP немесе HEIC • 4 МБ-қа дейін
            </span>
          </label>
        )}
      </div>

      <div>
        <label htmlFor="note" className="label">
          Түсініктеме{" "}
          <span className="font-semibold text-forest-900/35">(міндетті емес)</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows={3}
          maxLength={500}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Мысалы: Ұяны мектеп ауласындағы алма ағашына ілдім."
          className="field resize-none"
        />
        <p className="mt-1 text-right text-[10px] font-semibold text-forest-900/35">
          {note.length}/500
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-forest-500/25 bg-mint p-3.5 text-xs font-semibold text-forest-700"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          {success}
        </div>
      )}

      <button
        type="submit"
        disabled={busy || !file}
        className="btn btn-primary w-full py-3.5"
      >
        {busy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {stage || "Жіберіліп жатыр..."}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            «{taskTitle}» өтінімін жіберу
          </>
        )}
      </button>

      <p className="text-center text-[10px] leading-relaxed font-semibold text-forest-900/35">
        Шынайы фотосурет жүктеңіз. Жалған дәлел үшін өтінім қабылданбайды.
      </p>
    </form>
  );
}
