"use client";

import Image, { type ImageProps } from "next/image";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts content into place once, as it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span" | "p" | "h2";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Splits a headline into lines that slide up from a mask. */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  immediate = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || inView;
  return (
    <span ref={ref} className={cn("block", className)}>
      {lines.map((line, i) => (
        // The mask is padded on every side (and pulled back with negative
        // margins) so tall ascenders, descenders and italic overhangs are
        // never clipped by the tight display line-height.
        <span
          key={i}
          className="-mx-[0.12em] -my-[0.14em] block overflow-hidden px-[0.12em] py-[0.14em]"
        >
          <motion.span
            className={cn("block", lineClassName)}
            initial={reduce ? false : { y: "135%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * An image that drifts against the scroll direction inside a clipped frame.
 * `strength` is the percentage of travel; the image is scaled up so edges
 * never show.
 */
export function ParallaxImage({
  strength = 12,
  className,
  imgClassName,
  zoom = false,
  ...img
}: Omit<ImageProps, "fill" | "className"> & {
  strength?: number;
  className?: string;
  imgClassName?: string;
  zoom?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${strength}%`, `${strength}%`],
  );
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.08, 1.02]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-x-0"
        style={{
          top: `-${strength}%`,
          bottom: `-${strength}%`,
          y: reduce ? 0 : y,
          scale: reduce || !zoom ? 1 : scale,
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image
          {...img}
          fill
          className={cn("object-cover photo", imgClassName)}
        />
      </motion.div>
    </div>
  );
}

/** Counts from zero to `value` once visible. */
export function CountUp({
  value,
  decimals = 0,
  className,
}: {
  value: number;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display.toFixed(decimals)}
    </span>
  );
}

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export function ScrollText({
  text,
  className,
  emphasis = [],
}: {
  text: string;
  className?: string;
  emphasis?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");
  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          italic={emphasis.includes(word.replace(/[.,]/g, ""))}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  italic,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  italic: boolean;
}) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity: reduce ? 1 : opacity }}
      className={cn("mr-[0.25em]", italic && "italic text-navy")}
    >
      {children}
    </motion.span>
  );
}

/** Horizontal drift tied to scroll, used for oversized display type. */
export function Drift({
  children,
  distance = 120,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div ref={ref} style={{ x: reduce ? 0 : x }} className={className}>
      {children}
    </motion.div>
  );
}
