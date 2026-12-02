"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { submissionSchema } from "@/lib/validation";
import type { ActionResult } from "@/lib/types";

export async function createSubmissionAction(
  _prevState: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Өтінім жіберу үшін аккаунтыңызға кіріңіз." };
  }

  const parsed = submissionSchema.safeParse({
    taskSlug: formData.get("taskSlug"),
    photoPath: formData.get("photoPath"),
    note: formData.get("note") ?? undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Деректерді тексеріңіз." };
  }

  const { taskSlug, photoPath, note } = parsed.data;

  if (
    !photoPath.startsWith(`${user.id}/`) ||
    photoPath.includes("..") ||
    photoPath.includes("\\")
  ) {
    return { error: "Фотосурет жолы дұрыс емес. Қайта жүктеп көріңіз." };
  }

  const supabase = await createClient();

  const { data: task, error: taskError } = await supabase
    .from("tasks")
    .select("id, coins, slug, title")
    .eq("slug", taskSlug)
    .eq("active", true)
    .maybeSingle();

  if (taskError || !task) {
    return { error: "Тапсырма табылмады. Бетті жаңартып көріңіз." };
  }

  const { data: approved } = await supabase
    .from("submissions")
    .select("id")
    .eq("user_id", user.id)
    .eq("task_id", task.id)
    .eq("status", "approved")
    .maybeSingle();

  if (approved) {
    return {
      error: "Бұл тапсырманы бұрын орындап, эко-койын алдыңыз. Рахмет!",
    };
  }

  const { error } = await supabase.from("submissions").insert({
    user_id: user.id,
    task_id: task.id,
    photo_path: photoPath,
    note: note && note.length > 0 ? note : null,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        error:
          "Бұл тапсырма бойынша өтініміңіз тексеруде тұр. Нәтижесін профильден көресіз.",
      };
    }
    return {
      error: "Өтінімді сақтау мүмкін болмады. Қайталап көріңіз.",
    };
  }

  revalidatePath("/tapshyrmalar");
  revalidatePath(`/tapshyrmalar/${taskSlug}`);
  revalidatePath("/mansap");
  revalidatePath("/orman");
  revalidatePath("/admin");

  return {
    success:
      "Өтініміңіз тексеруге жіберілді! Мұғалім мақұлдаған соң эко-койын есептеледі.",
  };
}
