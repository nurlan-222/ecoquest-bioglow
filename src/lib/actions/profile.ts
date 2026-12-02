"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { profileSchema } from "@/lib/validation";
import type { ActionResult } from "@/lib/types";

export async function updateProfileAction(
  _prevState: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Профильді өзгерту үшін кіріңіз." };

  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    school: formData.get("school"),
    grade: formData.get("grade"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Деректерді тексеріңіз." };
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("update_my_profile", {
    p_full_name: parsed.data.fullName,
    p_school: parsed.data.school,
    p_grade: parsed.data.grade,
  });

  if (error) {
    return { error: "Профильді сақтау мүмкін болмады. Қайталап көріңіз." };
  }

  revalidatePath("/mansap");
  revalidatePath("/korsetkishter");
  revalidatePath("/tapshyrmalar");
  revalidatePath("/orman");

  return { success: "Профиль сәтті жаңартылды." };
}
