"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/env";
import { signInSchema, signUpSchema } from "@/lib/validation";
import type { ActionResult } from "@/lib/types";

function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/tapshyrmalar";
  if (!value.startsWith("/") || value.startsWith("//")) return "/tapshyrmalar";
  return value;
}

export async function signUpAction(
  _prevState: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = signUpSchema.safeParse({
    fullName: formData.get("fullName"),
    school: formData.get("school"),
    grade: formData.get("grade"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Деректерді тексеріңіз." };
  }

  if (!isSupabaseConfigured()) {
    return { error: "Сайт әзірге дерекқорға қосылмаған. Кейінірек көріңіз." };
  }

  const admin = createAdminClient();
  if (!admin) {
    return { error: "Тіркелу қызметі уақытша қолжетімсіз." };
  }

  const { fullName, school, grade, email, password } = parsed.data;

  const { error: createError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      school,
      grade,
    },
  });

  if (createError) {
    const message = createError.message.toLowerCase();
    if (
      message.includes("already") ||
      message.includes("registered") ||
      message.includes("exists")
    ) {
      return {
        error: "Бұл поштамен аккаунт бар. «Кіру» бетінен кіріңіз.",
      };
    }
    return {
      error: "Тіркелу кезінде қате шықты. Сәл кейінірек қайталап көріңіз.",
    };
  }

  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    return {
      error:
        "Аккаунт құрылды, бірақ автоматты кіру сәтсіз аяқталды. «Кіру» бетінен кіріңіз.",
    };
  }

  redirect("/tapshyrmalar");
}

export async function signInAction(
  _prevState: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Деректерді тексеріңіз." };
  }

  if (!isSupabaseConfigured()) {
    return { error: "Сайт әзірге дерекқорға қосылмаған. Кейінірек көріңіз." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Пошта немесе құпия сөз дұрыс емес." };
  }

  redirect(safeNext(formData.get("next")));
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
