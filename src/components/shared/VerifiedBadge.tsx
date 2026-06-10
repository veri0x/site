import { cn } from "@/lib/utils";

interface VerifiedBadgeProps {
  className?: string;
  label?: string;
}

export function VerifiedBadge({ className, label = "verified" }: VerifiedBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-xs font-medium",
        "bg-verified-bg text-verified border border-verified-bd",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-verified" />
      {label}
    </span>
  );
}
