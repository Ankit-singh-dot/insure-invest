"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = usePrefersReducedMotion();

  // Lenis stays mounted either way (so the page tree never remounts); with
  // reduced motion it simply stops smoothing the wheel.
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: reduce ? 1 : 0.09,
          smoothWheel: !reduce,
          wheelMultiplier: 1,
          anchors: { offset: -72 },
          autoRaf: true,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
