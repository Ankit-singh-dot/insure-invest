"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  insurancePillars,
  offerDetails,
  offers,
  services,
  type ServiceCategory,
} from "@/lib/content";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const serviceTabs: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All (10)" },
  { id: "protection", label: "Insurance & Cover" },
  { id: "foundation", label: "Clarity & Basics" },
  { id: "growth", label: "Schemes & Growth" },
  { id: "care", label: "Claims & Care" },
];

export function Services() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>("all");

  const visibleServices =
    activeTab === "all"
      ? services
      : services.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <SectionLabel>Services we provide</SectionLabel>
            <h2 className="serif mt-6 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              <MaskLines
                lines={[
                  "A wide range of",
                  <span key="k1">
                    services, for <span className="italic text-navy">your</span>
                  </span>,
                  "financial needs.",
                ]}
              />
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-muted">
              From explaining core concepts over a cup of chai to rebalancing your
              portfolio year after year — we stay beside you at every step.
            </p>

            <div className="mt-8 grid grid-cols-12 gap-3">
              <ParallaxImage
                src="/images/lively/indian-annual-checkup.jpg"
                alt="Financial advisor warmly guiding a smiling Indian couple at a wooden table"
                sizes="(min-width: 1024px) 26vw, 70vw"
                strength={8}
                className="col-span-8 aspect-[4/3] rounded-[8px] bg-paper-2"
              />
              <div className="group relative col-span-4 aspect-[3/4] overflow-hidden rounded-[8px] bg-paper-2 sm:aspect-auto">
                <Image
                  src="/images/web/gold-coins.jpg"
                  alt="Close-up of Indian five rupee coins"
                  fill
                  sizes="(min-width: 1024px) 14vw, 30vw"
                  className="photo photo-warm object-cover group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            role="tablist"
            aria-label="Filter services by stage"
            className="flex flex-wrap gap-2 pb-6"
          >
            {serviceTabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-rule bg-card text-ink/80 hover:border-navy/40 hover:text-navy",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {visibleServices.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={(i % 4) * 0.04}
                className="group flex flex-col overflow-hidden rounded-[8px] border border-rule bg-card transition-colors duration-300 hover:border-navy/35"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-paper-2">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 95vw"
                    className="photo photo-warm object-cover object-[50%_25%] transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 p-5">
                  <div>
                    <h3 className="serif text-[1.35rem] leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                      {s.body}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-navy/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy"
                  />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function InsuranceSolutions() {
  return (
    <section
      id="insurance"
      className="border-t border-rule bg-gradient-to-br from-[#005099] via-[#044583] to-[#043871] py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel tone="light">Insure first</SectionLabel>
            <h2 className="serif mt-5 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-white">
              Health, life &amp; general cover —{" "}
              <span className="italic text-navy-soft">before anything else.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80">
              One hospitalisation or unexpected loss shouldn&apos;t undo years of
              saving. Since 1999, we&apos;ve helped families build rock-solid health,
              term life, and general insurance protection with active claims support.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/calculators" variant="light" arrow>
              Check health &amp; life cover
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="outline"
              className="border-white/35 text-white hover:border-white hover:bg-white hover:text-navy"
            >
              Audit my policies
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {insurancePillars.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.06}
              className="group flex flex-col overflow-hidden rounded-[8px] border border-white/15 bg-[#043871]/65"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#043871]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 95vw"
                  className="photo photo-warm object-cover object-[50%_25%] transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="serif text-[1.45rem] leading-tight tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-navy-soft">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-white/80">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeOfferings() {
  return (
    <section className="bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>What we offer</SectionLabel>
            <h2 className="serif mt-5 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              Everything we do for{" "}
              <span className="italic text-navy">your family.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/services" variant="outline" arrow>
              All services &amp; offers
            </ButtonLink>
            <ButtonLink href="/calculators" variant="primary" arrow>
              Calculators
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: offers[0],
              blurb: "Bring what you already hold. We review it plainly and show what is working and what is not.",
              image: "/images/lively/offer-portfolio-review.jpg",
              alt: "Portfolio review desk with laptop and coffee cups",
            },
            {
              title: offerDetails[0].title,
              blurb: offerDetails[0].blurb,
              image: offerDetails[0].image,
              alt: offerDetails[0].alt,
            },
            {
              title: offerDetails[1].title,
              blurb: offerDetails[1].blurb,
              image: "/images/lively/service-schemes-growth.jpg",
              alt: "Advisor explaining a personalized plan to an Indian client on a tablet",
            },
            {
              title: offerDetails[2].title,
              blurb: offerDetails[2].blurb,
              image: "/images/lively/indian-annual-checkup.jpg",
              alt: "Indian advisor and couple smiling over annual review folders",
            },
            {
              title: offerDetails[3].title,
              blurb: offerDetails[3].blurb,
              image: "/images/lively/indian-morning-clarity.jpg",
              alt: "Warm sunlit desk with chai, notebook, and portfolio charts",
            },
            {
              title: offerDetails[4].title,
              blurb: offerDetails[4].blurb,
              image: "/images/lively/indian-senior-parents.jpg",
              alt: "Indian couple smiling outdoors with their senior parents",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-[8px] border border-rule bg-paper transition-colors duration-300 hover:border-navy/35"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-paper-2">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 95vw"
                  className="photo photo-warm object-cover object-[50%_25%] transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                <div>
                  <h3 className="serif text-[1.4rem] leading-tight tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                    {item.blurb}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Offers() {
  const featured = offers[0];
  return (
    <section id="offers" className="bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Offers for clients</SectionLabel>
            <h2 className="serif mt-6 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              <MaskLines
                lines={[
                  "More than advice.",
                  <span key="b" className="italic text-navy">
                    A standing relationship.
                  </span>,
                ]}
              />
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-muted">
            Every family starts with a conversation. Here is what we include
            to keep your protection and wealth aligned year-round.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal className="group relative flex overflow-hidden rounded-[8px] bg-navy text-white lg:col-span-5 lg:row-span-2">
            <div className="absolute inset-0">
              <Image
                src="/images/lively/journey-plan.jpg"
                alt="Indian advisor reviewing a personalized portfolio roadmap on a tablet"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="photo object-cover object-top opacity-90 transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#043871] via-[#043871]/60 to-transparent" />
            </div>
            <div className="relative flex min-h-[440px] w-full flex-col justify-end p-6 pt-36 sm:min-h-[420px] md:p-9 lg:min-h-[560px]">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                Start here
              </span>
              <h3 className="serif mt-3 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.02] tracking-[-0.02em] text-white">
                {featured}
              </h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/85">
                Bring what you already hold. We&apos;ll look at it with you, and
                tell you plainly what&apos;s working and what isn&apos;t.
              </p>
              <ButtonLink href="/contact" variant="light" className="mt-7 self-start" arrow>
                Request a review
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {offerDetails.map((item, i) => (
              <Reveal
                key={item.title}
                delay={0.05 * i}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-[8px] border border-rule bg-paper transition-colors duration-300 hover:border-navy/35",
                  i === 4 ? "sm:col-span-2" : "",
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden bg-paper-2",
                    i === 4 ? "aspect-[16/7]" : "aspect-[16/9]",
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={
                      i === 4
                        ? "(min-width: 1024px) 55vw, 100vw"
                        : "(min-width: 1024px) 27vw, (min-width: 640px) 48vw, 100vw"
                    }
                    className="photo photo-warm object-cover object-[50%_25%] transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <h3 className="serif text-[1.35rem] leading-tight tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {item.blurb}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
