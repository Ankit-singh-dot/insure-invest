"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { awards, mission, stats } from "@/lib/content";
import {
  CountUp,
  ParallaxImage,
  Reveal,
  ScrollText,
  usePrefersReducedMotion,
} from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { ButtonLink } from "@/components/ui/button";

export function Marquee() {
  const items = awards.map(
    (a) => `${a.title}${a.place ? `, ${a.place}` : ""} · ${a.year}`,
  );
  const row = [...items, ...items];
  return (
    <div
      aria-label="Recognition highlights"
      className="mt-8 overflow-hidden bg-navy py-4 md:mt-12"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap serif text-[18px] tracking-[-0.01em] text-white/95 md:text-[20px]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10" aria-hidden={i >= items.length}>
            <span>{t}</span>
            <span className="size-1.5 rounded-full bg-leaf" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Merged About + Current Position + Mission section for the Home page. */
export function About() {
  const reduce = usePrefersReducedMotion();

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-12 lg:col-span-3">
          <SectionLabel>About &amp; mission</SectionLabel>
          <div className="mt-6 hidden overflow-hidden rounded-[8px] lg:block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-paper-2">
              <Image
                src="/images/lively/values-joyful-friends.jpg"
                alt="Three joyful friends smiling together over coffee outdoors"
                fill
                sizes="22vw"
                className="photo object-cover"
              />
            </div>
          </div>
        </div>
        <div className="md:col-span-12 lg:col-span-9">
          <ScrollText
            className="serif text-[clamp(1.65rem,3.2vw,2.9rem)] leading-[1.14] tracking-[-0.02em]"
            emphasis={["dreams", "freedom", "alone"]}
            text="We help people achieve their dreams and gain financial freedom, making insurance and investment simple, transparent and stress-free, so that no one has to face financial uncertainty alone."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/story" variant="outline" arrow>
              Read our two-generation story
            </ButtonLink>
            <ButtonLink href="/services" variant="ghost" arrow>
              Explore our services
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Merged Numbers + 2030 Mission Progress + Visuals */}
      <div className="mt-16 grid grid-cols-1 gap-10 md:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="serif text-3xl leading-tight tracking-tight text-ink md:text-4xl">
              Where we <span className="italic text-navy">stand</span> today
            </h2>
            <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-muted">
              Twenty-eight years of steady, relationship-led work — growing from
              one family in 1999 toward 1,000+ families by 2030.
            </p>
          </Reveal>

          <div className="mt-6 grid grid-cols-12 gap-3">
            <ParallaxImage
              src="/images/web/coins-notes-gold.jpg"
              alt="Rupee notes fanned beside a spread of gold coins"
              sizes="(min-width: 1024px) 24vw, 60vw"
              strength={8}
              className="col-span-7 aspect-[4/3] rounded-[8px]"
            />
            <div className="group relative col-span-5 aspect-[4/3] overflow-hidden rounded-[8px] sm:aspect-auto">
              <Image
                src="/images/web/notes-hand.jpg"
                alt="Hand holding fanned Indian rupee notes in sunlit greenery"
                fill
                sizes="(min-width: 1024px) 16vw, 40vw"
                className="photo photo-warm object-cover group-hover:scale-105"
              />
            </div>
          </div>

          <Reveal className="mt-6 rounded-[8px] border border-rule bg-card p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  Families served today
                </p>
                <p className="serif mt-1 text-3xl tracking-tight text-ink sm:text-4xl">
                  <CountUp value={350} />
                  <span className="text-navy">+</span>
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  Goal by 2030
                </p>
                <p className="serif mt-1 text-3xl tracking-tight text-navy/60 sm:text-4xl">
                  1,000+
                </p>
              </div>
            </div>
            <div className="relative mt-5 h-[4px] overflow-hidden rounded-full bg-navy/15">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-navy"
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: "35%" }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                style={reduce ? { width: "35%" } : undefined}
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <dl className="grid grid-cols-2 border-t border-rule">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className={[
                  "border-b border-rule py-7 md:py-9",
                  i % 2 === 0 ? "pr-4 md:pr-8" : "border-l pl-5 md:pl-8",
                ].join(" ")}
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {s.label}
                </dt>
                <dd className="serif mt-3 text-[clamp(2rem,4.4vw,3.9rem)] leading-none tracking-[-0.03em] text-ink">
                  {s.prefix && <span className="text-ink/45">{s.prefix}</span>}
                  <CountUp value={s.value} />
                  <span className="text-navy">{s.suffix}</span>
                </dd>
              </Reveal>
            ))}
          </dl>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {mission.map((m, i) => (
              <Reveal
                as="li"
                key={i}
                delay={i * 0.05}
                className="rounded-[8px] border border-rule bg-card p-5 text-[14.5px] leading-relaxed text-ink/85"
              >
                {m}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
