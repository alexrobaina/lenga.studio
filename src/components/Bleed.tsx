"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReduceMotion } from "@/lib/reducedMotion";

// Photos appear "bleeding" in like wet watercolor: a blot with irregular edges
// expands and uncovers the image. When it finishes, the mask is removed (no extra cost).
export default function Bleed({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const [done, setDone] = useState(false);
  const state = reduce || done ? "" : inView ? "bleed is-in" : "bleed";
  return (
    <div ref={ref} className={`${state} ${className}`} onTransitionEnd={(e) => e.propertyName.includes("mask") && setDone(true)}>
      {children}
    </div>
  );
}
