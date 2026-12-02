import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Тіркелу",
  description:
    "ECOQUEST: BIOGLOW-ға тегін тіркеліп, экологиялық тапсырмаларды орында және өз орманыңды өсір.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" configured={isSupabaseConfigured()} />;
}
