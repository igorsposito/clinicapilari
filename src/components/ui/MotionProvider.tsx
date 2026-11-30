"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Respeita prefers-reduced-motion em todas as animações do motion. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
