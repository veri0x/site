"use client";

import { useEffect, useState } from "react";
import { makeTrustEvent } from "@/lib/trustEvents";
import type { TrustEvent } from "@/lib/trustEvents";

export function useTrustLogAnimation(maxVisible = 5, intervalMs = 2400): TrustEvent[] {
  const [events, setEvents] = useState<TrustEvent[]>([]);

  useEffect(() => {
    setEvents(Array.from({ length: Math.min(maxVisible, 3) }, makeTrustEvent));
    const timer = setInterval(() => {
      setEvents((prev) => [makeTrustEvent(), ...prev].slice(0, maxVisible));
    }, intervalMs);
    return () => clearInterval(timer);
  }, [maxVisible, intervalMs]);

  return events;
}
