"use client";

import { MotionConfig } from "motion/react";

// With reduced motion, Motion skips the transforms and keeps only the fades.
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
