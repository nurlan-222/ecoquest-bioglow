import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";

export const getCurrentUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

export const getCurrentProfile = cache(async (): Promise<Profile | null> => {
  const user = await getCurrentUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (data) return data as Profile;

  // Safety net for accounts created before the profile trigger existed.
  const admin = createAdminClient();
  if (admin) {
    const metadata = user.user_metadata ?? {};
    const { data: created } = await admin
      .from("profiles")
      .upsert({
        id: user.id,
        full_name:
          typeof metadata.full_name === "string" && metadata.full_name
            ? metadata.full_name
            : "Оқушы",
        school: typeof metadata.school === "string" ? metadata.school : "",
        grade: typeof metadata.grade === "string" ? metadata.grade : "",
      })
      .select("*")
      .maybeSingle();
    if (created) return created as Profile;
  }

  return {
    id: user.id,
    full_name:
      typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : "Оқушы",
    school:
      typeof user.user_metadata?.school === "string"
        ? user.user_metadata.school
        : "",
    grade:
      typeof user.user_metadata?.grade === "string"
        ? user.user_metadata.grade
        : "",
    role: "student",
    coins: 0,
    created_at: new Date().toISOString(),
  };
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/kiru");
  return user;
}

export async function requireProfile(): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/kiru");
  return profile;
}

export async function requireAdmin(): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/kiru");
  if (profile.role !== "admin") redirect("/tapshyrmalar");
  return profile;
}
