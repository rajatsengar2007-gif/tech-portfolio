"use client";

import { motion, useScroll, type MotionStyle, type MotionValue } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

type SceneStyle = MotionStyle & { [key: `--${string}`]: MotionValue<number> };

/** One native scroll timeline per track. CSS owns pinning and the reduced-motion layout. */
export function SceneTrack({ className, children, staticUntilHydrated = false }: {
  className: string;
  children: ReactNode;
  staticUntilHydrated?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const element = track.current;
    if (!staticUntilHydrated || !element) return;

    element.setAttribute("data-scroll-ready", "");
    return () => element.removeAttribute("data-scroll-ready");
  }, [staticUntilHydrated]);

  const style: SceneStyle = { "--scene": scrollYProgress };
  return <motion.div ref={track} className={className} style={style}>{children}</motion.div>;
}

export function SceneArrival({ className, children }: { className: string; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "start .16"] });
  const style: SceneStyle = { "--arrival": scrollYProgress };
  return <motion.div ref={scene} className={className} style={style}>{children}</motion.div>;
}

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}
