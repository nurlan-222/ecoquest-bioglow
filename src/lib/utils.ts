import { TREE_COST } from "@/lib/constants";
import type { SubmissionStatus } from "@/lib/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Э";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function treeCount(coins: number) {
  return Math.floor(Math.max(0, coins) / TREE_COST);
}

export function treeProgress(coins: number) {
  return Math.max(0, coins) % TREE_COST;
}

export function nextTreeIn(coins: number) {
  return TREE_COST - treeProgress(coins);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("kk-KZ").format(value);
}

export function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("kk-KZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function formatDateTime(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("kk-KZ", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export const STATUS_LABELS: Record<SubmissionStatus, string> = {
  pending: "Тексеруде",
  approved: "Мақұлданды",
  rejected: "Қабылданбады",
};

export const STATUS_STYLES: Record<SubmissionStatus, string> = {
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  approved: "bg-mint text-forest-700 border border-forest-500/20",
  rejected: "bg-red-50 text-red-700 border border-red-200",
};

export function rankLabel(rank: number) {
  return `${rank}-орын`;
}

export function pluralStudents(count: number) {
  return `${count} оқушы`;
}

export function classLabel(school: string, grade: string) {
  return `${school} • ${grade}-сынып`;
}

export function cleanText(value: FormDataEntryValue | null, max = 500) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function isImageFile(file: File) {
  return ["image/jpeg", "image/png", "image/webp", "image/heic"].includes(
    file.type,
  );
}

export function fileExtension(file: File) {
  const fromName = file.name.split(".").pop()?.toLowerCase();
  if (fromName && /^[a-z0-9]{2,5}$/.test(fromName)) return fromName;
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/heic") return "heic";
  return "jpg";
}
