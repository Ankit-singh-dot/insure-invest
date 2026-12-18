"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { journey } from "@/lib/content";
import { MaskLines, Reveal, usePrefersReducedMotion } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

function Heading() {
  return (
    <>
      <SectionLabel tone="light">
        The journey
      </SectionLabel>
      <h2 className="serif mt-6 text-[clamp(2rem,4vw,3.75rem)] leading-[1.02] tracking-[-0.03em] text-white md:mt-8">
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
      <div className="@container group relative aspect-[4/5] overflow-hidden rounded-[8px] bg-[#043871]">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 30vw, 80vw"
          className="photo photo-warm object-cover transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#043871]/90 via-[#043871]/15 to-transparent" />
        <p
          aria-hidden
          className="serif absolute -bottom-[0.18em] left-4 text-[21cqw] italic leading-none tracking-[-0.04em] text-white/95"
        >
          {item.step}
        </p>
      </div>
      <h3 className="serif mt-4 text-[clamp(1.35rem,1.9vw,1.75rem)] leading-tight tracking-tight text-white md:mt-5">
        {item.title}
      </h3>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-white/80">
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
      className="relative hidden bg-gradient-to-br from-[#005099] via-[#034484] to-[#043871] text-white lg:block"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pb-16 pt-[72px]">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-end gap-10 pl-10 pr-[12vw] xl:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
        >
          <div className="w-[34vw] max-w-[520px] shrink-0 self-center pr-10">
            <Heading />
            <p className="mt-8 max-w-sm text-[16px] leading-relaxed text-white/75">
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

        <div className="absolute inset-x-10 bottom-10 h-px bg-white/20 xl:inset-x-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
          <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-white" />
        </div>
      </div>
    </section>
  );
}

/** Mobile & tablet: smooth horizontal swipe + step pills + arrow controls. */
function StackedTrack({ className = "" }: { className?: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToStep = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(journey.length - 1, index));
    const el = scrollerRef.current;
    const card = cardRefs.current[clamped];
    if (!el || !card) return;
    const leftPadding = parseFloat(getComputedStyle(el).paddingLeft) || 20;
    el.scrollTo({
      left: Math.max(0, card.offsetLeft - leftPadding),
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const leftPadding = parseFloat(getComputedStyle(el).paddingLeft) || 20;
    const scrollPos = el.scrollLeft + leftPadding + 40;
    let closest = 0;
    let minDiff = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = Math.abs(card.offsetLeft - scrollPos);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  return (
    <section
      aria-label="From the first rupee to freedom"
      className={`bg-gradient-to-br from-[#005099] to-[#043871] py-16 text-white md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Heading />
        <Reveal className="mt-4 max-w-md text-[15.5px] leading-relaxed text-white/80">
          <p>Every plan we build follows the same arc. Swipe or tap a step below.</p>
        </Reveal>

        {/* Step switcher + Prev/Next controls for effortless mobile/tablet navigation */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {journey.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => scrollToStep(idx)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors",
                  activeIndex === idx
                    ? "border-white bg-white text-navy"
                    : "border-white/25 bg-transparent text-white/85 hover:border-white/60",
                )}
              >
                {item.step}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous step"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-navy disabled:opacity-35"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex + 1)}
              disabled={activeIndex === journey.length - 1}
              aria-label="Next step"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-navy disabled:opacity-35"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        data-lenis-prevent-horizontal
        className="mt-8 flex snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain px-5 pb-4 [scrollbar-width:none] touch-pan-x md:gap-7 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {journey.map((item, idx) => (
          <div
            key={item.step}
            ref={(node) => {
              cardRefs.current[idx] = node;
            }}
            className="w-[80vw] max-w-[360px] shrink-0 snap-start scroll-ml-5 md:scroll-ml-10"
          >
            <Card item={item} />
          </div>
        ))}
        <span aria-hidden className="w-2 shrink-0" />
      </div>

      {/* Interactive progress indicator */}
      <div className="mx-auto mt-4 max-w-[1400px] px-5 md:px-10">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${((activeIndex + 1) / journey.length) * 100}%` }}
          />
        </div>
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
