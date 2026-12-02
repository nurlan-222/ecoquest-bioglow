import { requireProfile } from "@/lib/auth";
import { AppHeader } from "@/components/app-header";
import { MobileTabBar } from "@/components/mobile-tab-bar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireProfile();

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader profile={profile} />
      <main className="flex-1 pb-24 lg:pb-0">{children}</main>
      <MobileTabBar />
    </div>
  );
}
