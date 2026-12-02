"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";

export async function reviewSubmissionAction(
  submissionId: string,
  status: "approved" | "rejected",
  comment: string,
): Promise<ActionResult> {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Кіру қажет." };
  if (profile.role !== "admin") {
    return { error: "Бұл әрекетке рұқсатыңыз жоқ." };
  }

  if (!submissionId) return { error: "Өтінім табылмады." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("review_submission", {
    p_submission_id: submissionId,
    p_status: status,
    p_comment: comment.trim().slice(0, 500),
  });

  if (error) {
    const message = error.message ?? "";
    if (message.includes("ALREADY_REVIEWED")) {
      return { error: "Бұл өтінім бұрын тексерілген." };
    }
    if (message.includes("NOT_FOUND")) {
      return { error: "Өтінім табылмады." };
    }
    if (message.includes("FORBIDDEN")) {
      return { error: "Бұл әрекетке рұқсатыңыз жоқ." };
    }
    return { error: "Шешімді сақтау мүмкін болмады. Қайталап көріңіз." };
  }

  revalidatePath("/admin");
  revalidatePath("/korsetkishter");
  revalidatePath("/tapshyrmalar");
  revalidatePath("/mansap");
  revalidatePath("/orman");

  return {
    success:
      status === "approved"
        ? "Өтінім мақұлданып, эко-койын есептелді."
        : "Өтінім қабылданбады.",
  };
}
