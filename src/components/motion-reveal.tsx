"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
}

/**
 * Scroll-reveal wrapper used across the revamped pages: content fades
 * and rises once when it enters the viewport. Transform animation is
 * automatically disabled for reduced-motion users by the root
 * <MotionConfig reducedMotion="user">.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 24,
}: MotionRevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
