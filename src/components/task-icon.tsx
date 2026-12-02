import {
  Bird,
  Brush,
  Flower2,
  Recycle,
  TreePine,
  type LucideIcon,
} from "lucide-react";
import type { TaskIcon } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS: Record<TaskIcon, LucideIcon> = {
  birdhouse: Bird,
  tree: TreePine,
  recycle: Recycle,
  flower: Flower2,
  broom: Brush,
};

export function TaskIcon({
  icon,
  className,
  strokeWidth = 1.7,
}: {
  icon: TaskIcon;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICONS[icon] ?? TreePine;
  return <Icon className={cn("h-6 w-6", className)} strokeWidth={strokeWidth} />;
}
