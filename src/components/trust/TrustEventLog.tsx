"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTrustLogAnimation } from "@/hooks/useTrustLogAnimation";
import { VerifiedBadge } from "@/components/shared/VerifiedBadge";
import { cn } from "@/lib/utils";

interface TrustEventLogProps {
  className?: string;
  maxVisible?: number;
}

export function TrustEventLog({ className, maxVisible = 4 }: TrustEventLogProps) {
  const events = useTrustLogAnimation(maxVisible, 2400);

  return (
    <div
      className={cn(
        "bg-level-1/90 backdrop-blur-sm border border-[#262626] border-l-2 border-l-veri-accent rounded overflow-hidden",
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#262626] font-mono text-xs text-text-3">
        <span>trust_layer · live</span>
        <VerifiedBadge label="chain intact" />
      </div>
      <div className="font-mono text-[11px] leading-relaxed">
        <AnimatePresence initial={false}>
          {events.map((ev, i) => (
            <motion.div
              key={`${ev.hash}-${i}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="px-4 py-2.5 border-b border-[#1a1a1a] last:border-0"
            >
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-veri-accent">{ev.hash}</span>
                <span className="text-text-2">{ev.type}</span>
              </div>
              <div className="text-text-4 mt-0.5">actor: {ev.actor}</div>
              <div className="flex items-center gap-2 text-text-4 mt-0.5">
                <span>{ev.timestamp}</span>
                <span className="text-verified">● verified</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
