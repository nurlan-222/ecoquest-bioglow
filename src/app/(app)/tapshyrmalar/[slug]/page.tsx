import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Clock3,
  Coins,
  Lightbulb,
  ShieldCheck,
  TreePine,
} from "lucide-react";
import { requireProfile } from "@/lib/auth";
import {
  getMyTaskSubmissions,
  getSignedProofUrls,
  getTaskBySlug,
} from "@/lib/data";
import { TaskIcon } from "@/components/task-icon";
import { CoinBadge } from "@/components/coin-badge";
import { SubmitForm } from "@/components/submit-form";
import { SubmissionList } from "@/components/submission-list";
import { TREE_COST } from "@/lib/constants";
import { formatDate, treeCount, treeProgress } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const task = await getTaskBySlug(slug);
  if (!task) return { title: "Тапсырма табылмады" };
  return {
    title: task.title,
    description: task.short_description,
  };
}

const DIFFICULTY_STYLES: Record<string, string> = {
  Оңай: "bg-mint text-forest-700",
  Орташа: "bg-amber-50 text-amber-700",
  Қиын: "bg-rose-50 text-rose-700",
};

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = await requireProfile();
  const task = await getTaskBySlug(slug);

  if (!task) notFound();

  const submissions = await getMyTaskSubmissions(profile.id, task.id);
  const urls = await getSignedProofUrls(submissions.map((s) => s.photo_path));

  const approved = submissions.find((s) => s.status === "approved");
  const pending = submissions.find((s) => s.status === "pending");
  const rejected = submissions.find((s) => s.status === "rejected");

  const trees = treeCount(profile.coins);
  const progress = treeProgress(profile.coins);
  const afterCoins = profile.coins + task.coins;

  return (
    <div className="container-page py-8 sm:py-10">
      <Link
        href="/tapshyrmalar"
        className="inline-flex items-center gap-2 text-sm font-bold text-forest-900/55 transition hover:text-forest-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Барлық тапсырмалар
      </Link>

      <div className="mt-5 overflow-hidden rounded-[2rem] border border-forest-900/10 bg-gradient-to-br from-mint/60 via-white to-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white text-forest-700 shadow-sm ring-1 ring-forest-900/5">
              <TaskIcon icon={task.icon} className="h-8 w-8" strokeWidth={1.6} />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold text-forest-950 sm:text-3xl">
                {task.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`chip ${DIFFICULTY_STYLES[task.difficulty] ?? "bg-mint text-forest-700"}`}
                >
                  {task.difficulty}
                </span>
                <CoinBadge amount={task.coins} size="sm" />
                <span className="chip border border-forest-900/10 bg-white text-forest-900/55">
                  <Camera className="h-3.5 w-3.5" />
                  Фото-дәлел қажет
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-forest-900/65 sm:text-base">
          {task.description}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-6">
          <section className="card p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-forest-950">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-mint text-forest-700">
                <Check className="h-4 w-4" />
              </span>
              Қалай орындау керек?
            </h2>
            <ol className="mt-5 space-y-4">
              {task.steps.map((step, index) => (
                <li key={index} className="flex gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-800 text-xs font-extrabold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed font-medium text-forest-900/70">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            {task.tip && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-sun-deep/20 bg-sun/10 p-4">
                <Lightbulb className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sun-deep" />
                <p className="text-xs leading-relaxed font-semibold text-[#7a5308]">
                  <span className="font-extrabold">Кеңес: </span>
                  {task.tip}
                </p>
              </div>
            )}
          </section>

          <section className="card p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-forest-950">
                Менің өтінімдерім
              </h2>
              <span className="chip bg-cream-deep text-forest-900/55">
                {submissions.length} өтінім
              </span>
            </div>
            <div className="mt-4">
              <SubmissionList
                items={submissions}
                urls={urls}
                showTask={false}
                emptyText="Бұл тапсырма бойынша әзірге өтінім жоқ."
              />
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <div className="bg-forest-950 p-6 text-white">
              <p className="text-[11px] font-extrabold tracking-[0.18em] text-lime uppercase">
                Марапат
              </p>
              <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold">
                <Coins className="h-7 w-7 text-sun" />
                +{task.coins} эко-койын
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/55">
                Мұғалім өтінімді мақұлдаған соң эко-койындарыңа қосылады.
              </p>
            </div>

            <div className="space-y-3 p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-forest-900/55">
                <span>Қазіргі эко-койын</span>
                <span className="font-extrabold text-forest-950">
                  {profile.coins}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-forest-900/55">
                <span>Мақұлданған соң</span>
                <span className="font-extrabold text-forest-600">
                  {afterCoins}
                </span>
              </div>
              <div>
                <div className="h-2 overflow-hidden rounded-full bg-forest-900/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-leaf to-lime transition-all"
                    style={{
                      width: `${Math.max(3, (progress / TREE_COST) * 100)}%`,
                    }}
                  />
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-forest-900/45">
                  <TreePine className="h-3.5 w-3.5 text-forest-600" />
                  {trees} ағаш • келесі ағашқа {TREE_COST - progress} койын
                </p>
              </div>
            </div>
          </div>

          {approved ? (
            <div className="card border-forest-500/25 bg-mint/40 p-5">
              <div className="flex items-center gap-2 text-forest-700">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-extrabold">Тапсырма орындалды!</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed font-semibold text-forest-900/60">
                Өтінім {formatDate(approved.reviewed_at ?? approved.created_at)}{" "}
                күні мақұлданды. +{approved.coins_awarded} эко-койын есептелді.
              </p>
              {approved.admin_comment && (
                <p className="mt-3 rounded-xl bg-white/70 px-3 py-2 text-xs font-semibold text-forest-900/60">
                  «{approved.admin_comment}»
                </p>
              )}
              <Link
                href="/tapshyrmalar"
                className="btn btn-primary mt-4 w-full justify-center py-3"
              >
                Басқа тапсырма таңдау
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : pending ? (
            <div className="card border-amber-200 bg-amber-50/70 p-5">
              <div className="flex items-center gap-2 text-amber-800">
                <Clock3 className="h-5 w-5" />
                <p className="font-extrabold">Өтінім тексеруде</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed font-semibold text-amber-800/75">
                {formatDate(pending.created_at)} күні жіберілді. Мұғалім
                қарап шыққанша күте тұрыңыз — нәтижесі профильде пайда болады.
              </p>
              <Link
                href="/mansap"
                className="btn btn-ghost mt-4 w-full justify-center py-3"
              >
                Профильге өту
              </Link>
            </div>
          ) : (
            <div className="card p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-forest-950">
                <Camera className="h-5 w-5 text-forest-600" />
                Фото-дәлел жүктеу
              </h2>

              {rejected && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Алдыңғы өтінім қабылданбады.
                    {rejected.admin_comment
                      ? ` Себебі: ${rejected.admin_comment}`
                      : ""}{" "}
                    Жаңа фотосуретпен қайта жіберуге болады.
                  </span>
                </div>
              )}

              <p className="mt-3 mb-4 text-xs leading-relaxed text-forest-900/50">
                Орындалған жұмыстың анық фотосуретін таңдап, өтінімді жіберіңіз.
              </p>

              <SubmitForm
                userId={profile.id}
                taskSlug={task.slug}
                taskTitle={task.title}
              />
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-2xl border border-forest-900/8 bg-white/60 px-4 py-3 text-[11px] leading-relaxed font-semibold text-forest-900/45">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
            Қауіпсіздік үшін барлық жұмысты ересек адамның қадағалауымен
            орында. Биік ағашқа шықпа, қауіпті құралдарды пайдаланба.
          </div>
        </aside>
      </div>
    </div>
  );
}
