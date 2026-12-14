"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { awards, links, mission, team } from "@/lib/content";
import { CountUp, MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

export function Mission() {
  const reduce = useReducedMotion();
  return (
    <section id="mission" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel index="07">Our mission</SectionLabel>
          <h2 className="serif mt-8 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em]">
            <MaskLines
              lines={[
                "No one should face",
                <span key="k1">
                  financial uncertainty <span className="italic text-navy">alone.</span>
                </span>,
              ]}
            />
          </h2>

          <Reveal className="mt-14 rounded-[6px] border border-rule bg-card p-7 md:p-9">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Families served today
                </p>
                <p className="serif mt-3 text-4xl tracking-tight sm:text-5xl md:text-6xl">
                  <CountUp value={350} />
                  <span className="text-navy">+</span>
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Goal by 2027
                </p>
                <p className="serif mt-3 text-4xl tracking-tight text-ink/40 sm:text-5xl md:text-6xl">
                  1,000+
                </p>
              </div>
            </div>
            <div className="relative mt-8 h-[3px] overflow-hidden rounded-full bg-ink/10">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-navy"
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: "35%" }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                style={reduce ? { width: "35%" } : undefined}
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              <span>1999</span>
              <span>2027</span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ParallaxImage
            src="/images/brand/planning-table.jpg"
            alt="People working through financial charts and documents at a table"
            sizes="(min-width: 1024px) 36vw, 100vw"
            strength={8}
            className="aspect-[16/10] rounded-[4px] bg-paper-2"
          />
          <ul className="mt-10 border-t border-rule">
            {mission.map((m, i) => (
              <Reveal
                as="li"
                key={i}
                delay={i * 0.06}
                className="flex gap-5 border-b border-rule py-6 text-[16px] leading-relaxed text-ink/80"
              >
                <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-navy" />
                {m}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Recognition() {
  return (
    <section id="recognition" className="border-t border-rule bg-paper-2 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="08">Rewards &amp; recognition</SectionLabel>
            <h2 className="serif mt-8 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em]">
              <MaskLines
                lines={[
                  "Two decades",
                  <span key="k1">
                    of <span className="italic text-brass">recognised</span>
                  </span>,
                  "performance.",
                ]}
              />
            </h2>
          </div>
          <Reveal className="flex flex-col justify-end gap-8 md:col-span-6 md:col-start-7">
            <div className="grid grid-cols-3 divide-x divide-rule border-y border-rule">
              {[
                ["9", "Honours"],
                ["2×", "MDRT qualifier"],
                ["3", "Countries"],
              ].map(([n, l]) => (
                <div key={l} className="px-4 py-6 first:pl-0">
                  <p className="serif text-4xl tracking-tight md:text-5xl">{n}</p>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                    {l}
                  </p>
                </div>
              ))}
            </div>
            <a
              href={links.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-start text-[15px] font-medium"
            >
              <span className="link-line pb-0.5">Read what our clients say</span>
              <ArrowUpRight className="size-4 text-navy transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-24" role="table" aria-label="Awards and recognition">
          <div
            role="row"
            className="hidden grid-cols-12 gap-4 border-b border-ink/30 pb-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted md:grid"
          >
            <span role="columnheader" className="col-span-2">Year</span>
            <span role="columnheader" className="col-span-4">Recognition</span>
            <span role="columnheader" className="col-span-4">Programme</span>
            <span role="columnheader" className="col-span-2 text-right">Where</span>
          </div>
          {awards.map((a, i) => (
            <Reveal key={i} delay={(i % 5) * 0.04}>
              <div
                role="row"
                className="group grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-1 border-b border-rule py-6 transition-colors duration-500 hover:bg-paper/60 md:grid-cols-12 md:items-baseline md:gap-4"
              >
                <span role="cell" className="serif row-span-2 text-2xl tracking-tight text-ink/50 transition-colors duration-500 group-hover:text-brass md:col-span-2 md:row-span-1 md:text-3xl">
                  {a.year}
                </span>
                <span role="cell" className="serif text-xl tracking-tight md:col-span-4 md:text-2xl">
                  {a.title}
                </span>
                <span role="cell" className="text-[14.5px] text-muted md:col-span-4">
                  {a.detail}
                  {a.place && <span className="md:hidden"> · {a.place}</span>}
                </span>
                <span role="cell" className="hidden text-right font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 md:col-span-2 md:block">
                  {a.place || "—"}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ParallaxImage
            src="/images/brand/team-hands.jpg"
            alt="Colleagues joining hands"
            sizes="(min-width: 1024px) 38vw, 100vw"
            strength={10}
            className="aspect-[4/5] rounded-[4px] bg-paper-2"
          />
        </div>
        <div className="flex flex-col lg:col-span-6 lg:col-start-7">
          <SectionLabel index="09">The team</SectionLabel>
          <h2 className="serif mt-8 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em]">
            <MaskLines
              lines={[
                "The people behind",
                <span key="k1">
                  every <span className="italic text-navy">plan.</span>
                </span>,
              ]}
            />
          </h2>
          <ul className="mt-auto grid gap-px overflow-hidden rounded-[6px] border border-rule bg-rule pt-0 sm:grid-cols-2 lg:mt-16 max-lg:mt-12">
            {team.map((t, i) => (
              <Reveal
                as="li"
                key={t.role}
                delay={i * 0.06}
                className="flex min-h-[200px] flex-col justify-between bg-card p-7"
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="serif text-2xl leading-tight tracking-tight">{t.role}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
