import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Кіру",
  description: "ECOQUEST: BIOGLOW аккаунтыңа кіріп, эко-ойынды жалғастыр.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const params = await searchParams;
  const next =
    typeof params.next === "string" && params.next.startsWith("/")
      ? params.next
      : undefined;

  return (
    <AuthForm mode="login" next={next} configured={isSupabaseConfigured()} />
  );
}
