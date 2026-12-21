"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { awards, links, team } from "@/lib/content";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

export function Recognition() {
  return (
    <section id="recognition" className="bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Rewards &amp; recognition</SectionLabel>
            <h2 className="serif mt-6 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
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

            <div className="mt-8 grid grid-cols-3 divide-x divide-rule border-y border-rule">
              {[
                ["9", "Honours"],
                ["2×", "MDRT qualifier"],
                ["3", "Countries"],
              ].map(([n, l]) => (
                <div key={l} className="px-4 py-5 first:pl-0">
                  <p className="serif text-3xl tracking-tight text-ink md:text-4xl">{n}</p>
                  <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                    {l}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={links.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-navy"
            >
              <span className="link-line pb-0.5">Read what our clients say</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[8px] bg-navy">
              <ParallaxImage
                src="/images/lively/recognition-celebration.jpg"
                alt="Gleaming brass and crystal excellence trophies with warm celebratory lights"
                sizes="(min-width: 1024px) 46vw, 100vw"
                strength={8}
                className="aspect-[16/10]"
              />
            </div>
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal
              as="li"
              key={`${a.year}-${a.title}-${i}`}
              delay={(i % 3) * 0.05}
              className="group flex flex-col justify-between rounded-[8px] border border-rule bg-paper p-6 transition-colors duration-300 hover:border-navy/35"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="serif text-2xl tracking-tight text-navy/60 transition-colors group-hover:text-brass">
                  {a.year}
                </span>
                {a.place && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {a.place}
                  </span>
                )}
              </div>
              <div className="mt-5">
                <h3 className="serif text-2xl leading-tight tracking-tight text-ink transition-colors group-hover:text-navy">
                  {a.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] text-muted">{a.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="grid grid-cols-12 gap-3">
            <ParallaxImage
              src="/images/lively/indian-claims-team.jpg"
              alt="Smiling Indian financial advisory team helping a client at a sunlit wooden table"
              sizes="(min-width: 1024px) 38vw, 100vw"
              strength={8}
              className="col-span-12 aspect-[4/3] rounded-[8px] bg-paper-2"
            />
            <div className="group relative col-span-7 aspect-[16/10] overflow-hidden rounded-[8px] bg-paper-2">
              <Image
                src="/images/lively/team-collaboration.jpg"
                alt="Indian team members collaborating warmly around laptops"
                fill
                sizes="(min-width: 1024px) 24vw, 60vw"
                className="photo photo-warm object-cover object-[50%_25%] group-hover:scale-105"
              />
            </div>
            <div className="group relative col-span-5 aspect-[16/10] overflow-hidden rounded-[8px] bg-paper-2">
              <Image
                src="/images/lively/indian-annual-checkup.jpg"
                alt="Indian advisor reviewing folders with clients"
                fill
                sizes="(min-width: 1024px) 16vw, 40vw"
                className="photo photo-warm object-cover object-[50%_25%] group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <SectionLabel>The team</SectionLabel>
          <h2 className="serif mt-6 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
            <MaskLines
              lines={[
                "The people behind",
                <span key="k1">
                  every <span className="italic text-navy">plan.</span>
                </span>,
              ]}
            />
          </h2>

          <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-rule bg-rule sm:grid-cols-2">
            {team.map((t, i) => (
              <Reveal
                as="li"
                key={t.role}
                delay={i * 0.06}
                className="flex flex-col bg-card p-6 md:p-7"
              >
                <h3 className="serif text-2xl leading-tight tracking-tight text-ink">
                  {t.role}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                  {t.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
