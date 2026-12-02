import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "ECOQUEST: BIOGLOW — Эко-ойын",
    template: "%s — ECOQUEST: BIOGLOW",
  },
  description: SITE.description,
  keywords: [
    "эко ойын",
    "экология",
    "оқушылар",
    "мектеп",
    "қоқысты сұрыптау",
    "ағаш отырғызу",
    "эко-койын",
    "ECOQUEST",
    "BIOGLOW",
  ],
  applicationName: SITE.name,
  openGraph: {
    title: "ECOQUEST: BIOGLOW — Эко-ойын",
    description: SITE.description,
    type: "website",
    locale: "kk_KZ",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "ECOQUEST: BIOGLOW — Эко-ойын",
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a3d2d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="kk" className={`${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
