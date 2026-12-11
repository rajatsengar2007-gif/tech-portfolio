"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function HeroEntrance({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return <motion.div initial={false} animate={reduce ? {} : { y: [12, 0] }} transition={{ duration: .65, ease: "easeOut" }}>{children}</motion.div>;
}
