import { VerifiedBadge } from "@/components/shared/VerifiedBadge";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  className?: string;
}

export function CodeBlock({ className }: CodeBlockProps) {
  const rows = [
    { key: "event_id", value: "0x4a2f8e1c...", accent: true },
    { key: "timestamp", value: "1718462847" },
    { key: "actor", value: "did:veri0x:0x8c1e..." },
    { key: "type", value: "message.sent" },
    { key: "content_hash", value: "sha256:9f8d..." },
    { key: "prev_hash", value: "sha256:3b7c..." },
    { key: "signature", value: "ed25519:0x2a9f..." },
  ];

  return (
    <div
      className={cn(
        "bg-level-1 border border-[#262626] border-l-2 border-l-veri-accent rounded-lg overflow-hidden",
        className
      )}
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#262626] font-mono text-xs text-text-3">
        <span>event · 0x4a2f8e1c</span>
        <VerifiedBadge />
      </div>
      <div className="p-5 font-mono text-[13px] leading-loose">
        {rows.map(({ key, value, accent }) => (
          <div key={key} className="flex gap-3">
            <span className="text-text-4 min-w-[120px]">{key}:</span>
            <span className={accent ? "text-veri-accent" : "text-text-2"}>{value}</span>
          </div>
        ))}
        <div className="my-3 border-t border-[#262626]" />
        <div className="text-verified space-y-0.5">
          <div>✓ verified</div>
          <div>✓ tamper-evident</div>
          <div>✓ chain intact</div>
        </div>
      </div>
    </div>
  );
}
