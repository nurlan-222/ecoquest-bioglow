import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import type { SubmissionStatus } from "@/lib/types";
import { STATUS_LABELS, STATUS_STYLES, cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  const Icon =
    status === "approved"
      ? CheckCircle2
      : status === "pending"
        ? Clock3
        : XCircle;

  return (
    <span className={cn("chip", STATUS_STYLES[status])}>
      <Icon className="h-3.5 w-3.5" />
      {STATUS_LABELS[status]}
    </span>
  );
}
