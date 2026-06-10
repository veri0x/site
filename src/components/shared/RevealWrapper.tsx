"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealWrapperProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left";
}

export function RevealWrapper({ children, delay = 0, className, direction = "up" }: RevealWrapperProps) {
  const initial =
    direction === "left" ? { opacity: 0, x: -24 } : { opacity: 0, y: 24 };
  const animate = direction === "left" ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
