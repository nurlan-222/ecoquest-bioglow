import "server-only";

import { createClient } from "@/lib/supabase/server";
import { TASK_FALLBACK } from "@/lib/constants";
import type {
  ClassRow,
  LeaderboardStudent,
  Profile,
  SubmissionWithRelations,
  SubmissionWithTask,
  Task,
} from "@/lib/types";

export async function getTasks(): Promise<Task[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("active", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return TASK_FALLBACK;
  return data as Task[];
}

export async function getTaskBySlug(slug: string): Promise<Task | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();

  if (error) return TASK_FALLBACK.find((task) => task.slug === slug) ?? null;
  return (data as Task | null) ?? TASK_FALLBACK.find((task) => task.slug === slug) ?? null;
}

export async function getMySubmissions(
  userId: string,
): Promise<SubmissionWithTask[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("submissions")
    .select(
      "*, tasks:tasks!submissions_task_id_fkey(id,title,slug,coins,icon)",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as unknown as SubmissionWithTask[];
}

export async function getMyTaskSubmissions(
  userId: string,
  taskId: string,
): Promise<SubmissionWithTask[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("submissions")
    .select(
      "*, tasks:tasks!submissions_task_id_fkey(id,title,slug,coins,icon)",
    )
    .eq("user_id", userId)
    .eq("task_id", taskId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as unknown as SubmissionWithTask[];
}

export async function getMyStats(userId: string, coins: number) {
  const supabase = await createClient();

  const [approved, pending, ahead] = await Promise.all([
    supabase
      .from("submissions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("status", "approved"),
    supabase
      .from("submissions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("status", "pending"),
    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "student")
      .gt("coins", coins),
  ]);

  return {
    approved: approved.count ?? 0,
    pending: pending.count ?? 0,
    rank: (ahead.count ?? 0) + 1,
  };
}

export async function getStudentLeaderboard(
  limit = 50,
): Promise<LeaderboardStudent[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("student_leaderboard")
    .select("*")
    .order("coins", { ascending: false })
    .order("full_name", { ascending: true })
    .limit(limit);

  if (error || !data) return [];
  return data as LeaderboardStudent[];
}

export async function getClassLeaderboard(limit = 50): Promise<ClassRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("class_leaderboard")
    .select("*")
    .order("total_coins", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data as ClassRow[];
}

export async function getAdminStats() {
  const supabase = await createClient();

  const [students, pending, approved, rejected, coins] = await Promise.all([
    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "student"),
    supabase
      .from("submissions")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("submissions")
      .select("id", { count: "exact", head: true })
      .eq("status", "approved"),
    supabase
      .from("submissions")
      .select("id", { count: "exact", head: true })
      .eq("status", "rejected"),
    supabase.from("profiles").select("coins").eq("role", "student"),
  ]);

  return {
    students: students.count ?? 0,
    pending: pending.count ?? 0,
    approved: approved.count ?? 0,
    rejected: rejected.count ?? 0,
    coins: (coins.data ?? []).reduce(
      (sum, row) => sum + ((row as { coins: number }).coins ?? 0),
      0,
    ),
  };
}

export async function getAdminSubmissions(
  status?: "pending" | "approved" | "rejected",
  limit = 100,
): Promise<SubmissionWithRelations[]> {
  const supabase = await createClient();
  let query = supabase
    .from("submissions")
    .select(
      "*, profiles:profiles!submissions_user_id_fkey(id,full_name,school,grade), tasks:tasks!submissions_task_id_fkey(id,title,slug,coins,icon)",
    )
    .order("created_at", { ascending: false })
    .limit(limit);

  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error || !data) return [];
  return data as unknown as SubmissionWithRelations[];
}

export async function getAdminStudents(limit = 60): Promise<Profile[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "student")
    .order("coins", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data as Profile[];
}

export async function getSignedProofUrls(
  paths: string[],
): Promise<Record<string, string>> {
  const unique = [...new Set(paths.filter(Boolean))];
  if (unique.length === 0) return {};

  const supabase = await createClient();
  const result: Record<string, string> = {};

  for (let i = 0; i < unique.length; i += 40) {
    const chunk = unique.slice(i, i + 40);
    const { data, error } = await supabase.storage
      .from("proofs")
      .createSignedUrls(chunk, 60 * 60);

    if (error || !data) continue;
    data.forEach((item) => {
      if (item.path && item.signedUrl) {
        result[item.path] = item.signedUrl;
      }
    });
  }

  return result;
}
