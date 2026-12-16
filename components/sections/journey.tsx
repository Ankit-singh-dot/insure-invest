"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { journey } from "@/lib/content";
import { MaskLines, Reveal, usePrefersReducedMotion } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

function Heading() {
  return (
    <>
      <SectionLabel tone="light">
        The journey
      </SectionLabel>
      <h2 className="serif mt-8 text-[clamp(2.1rem,4vw,3.75rem)] leading-[1] tracking-[-0.03em]">
        <MaskLines
          lines={[
            "From the",
            "first rupee",
            <span key="k1">
              to <span className="italic text-navy-soft">freedom.</span>
            </span>,
          ]}
        />
      </h2>
    </>
  );
}

function Card({
  item,
  className,
}: {
  item: (typeof journey)[number];
  className?: string;
}) {
  return (
    <article className={className}>
      <div className="@container group relative aspect-[4/5] overflow-hidden rounded-[6px] bg-ink-2">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 30vw, 80vw"
          className="photo photo-warm object-cover transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <p
          aria-hidden
          className="serif absolute -bottom-[0.18em] left-4 text-[21cqw] italic leading-none tracking-[-0.04em] text-paper/90"
        >
          {item.step}
        </p>
      </div>
      <h3 className="serif mt-6 text-[clamp(1.35rem,1.9vw,1.7rem)] leading-tight tracking-tight">
        {item.title}
      </h3>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-paper/60">
        {item.body}
      </p>
    </article>
  );
}

/** Desktop: the section pins and the cards travel sideways as you scroll. */
function PinnedTrack() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      ref={section}
      aria-label="From the first rupee to freedom"
      className="relative hidden bg-ink text-paper lg:block"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pb-16 pt-[72px]">
        <motion.div ref={track} style={{ x }} className="flex w-max items-end gap-10 pl-10 pr-[12vw] xl:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
          <div className="w-[34vw] max-w-[520px] shrink-0 self-center pr-10">
            <Heading />
            <p className="mt-8 max-w-sm text-[16px] leading-relaxed text-paper/60">
              Every plan we build follows the same arc. Keep scrolling to walk
              through it.
            </p>
          </div>
          {journey.map((item, i) => (
            <Card
              key={item.step}
              item={item}
              className={
                "w-[min(26vw,400px,calc((100svh-360px)*0.8))] min-w-[220px] shrink-0" +
                (i % 2 ? " pb-[min(4rem,6vh)]" : "")
              }
            />
          ))}
        </motion.div>

        <div className="absolute inset-x-10 bottom-10 h-px bg-paper/15 xl:inset-x-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
          <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-paper" />
        </div>
      </div>
    </section>
  );
}

/** Mobile & tablet: a swipeable, snapping row. */
function StackedTrack({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="From the first rupee to freedom"
      className={`bg-ink py-24 text-paper md:py-32 ${className}`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Heading />
        <Reveal className="mt-6 max-w-md text-[16px] leading-relaxed text-paper/60">
          <p>Every plan we build follows the same arc. Swipe through it.</p>
        </Reveal>
      </div>
      <div
        data-lenis-prevent-horizontal
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-5 pb-6 [scrollbar-width:none] md:gap-8 md:px-10 xl:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] [&::-webkit-scrollbar]:hidden"
      >
        {journey.map((item) => (
          <Card
            key={item.step}
            item={item}
            className="w-[78vw] max-w-[380px] shrink-0 snap-start scroll-ml-5 md:scroll-ml-10"
          />
        ))}
        <span aria-hidden className="w-1 shrink-0" />
      </div>
    </section>
  );
}

export function Journey() {
  const reduce = usePrefersReducedMotion();
  return (
    <div id="journey">
      {reduce ? (
        <StackedTrack />
      ) : (
        <>
          <PinnedTrack />
          <StackedTrack className="lg:hidden" />
        </>
      )}
    </div>
  );
}
