import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";

/** A slowly turning seal that sits over the corner of the hero collage. */
function SealBadge() {
  const text = "Better life · Better returns · Since 1999 · ";
  return (
    <div
      aria-hidden
      className="absolute -top-6 right-2 z-20 size-24 rounded-full bg-paper shadow-[0_12px_36px_-14px_rgb(0_80_153/0.28)] ring-1 ring-navy/10 sm:-top-8 sm:right-6 sm:size-28 lg:size-32"
    >
      <svg viewBox="0 0 120 120" className="animate-spin-slow size-full">
        <defs>
          <path
            id="seal-circle"
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
          />
        </defs>
        <text className="fill-navy font-mono text-[8px] uppercase tracking-[0.18em]">
          <textPath href="#seal-circle">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[29%] flex items-center justify-center rounded-full bg-navy">
        <Image
          src="/images/brand/shield.png"
          alt=""
          width={28}
          height={30}
          className="h-[55%] w-auto brightness-0 invert"
        />
      </span>
    </div>
  );
}

const heroMoments = [
  {
    label: "Health & Super Top-Up",
    sub: "Hospital cover without traps",
    src: "/images/lively/indian-health-doctor.jpg",
    alt: "Friendly Indian doctor smiling with an Indian family in a sunlit clinic",
    href: "/services#insurance",
  },
  {
    label: "Term & Life Cover",
    sub: "Protecting family income",
    src: "/images/lively/insurance-term-shield.jpg",
    alt: "Father guiding his laughing young son on a bicycle along a leafy path",
    href: "/services#insurance",
  },
  {
    label: "Steady SIP Investing",
    sub: "Goal-based compounding",
    src: "/images/web/coin-five.jpg",
    alt: "Indian five rupee coin resting on currency notes",
    href: "/calculators",
  },
  {
    label: "Tax & Early Freedom",
    sub: "Retire on your terms",
    src: "/images/lively/offer-tax-strategy.jpg",
    alt: "Client calmly organizing tax and retirement plans in morning sunlight",
    href: "/services",
  },
];

export function Hero() {
  return (
    <section id="top" className="relative bg-gradient-to-b from-paper-2/60 via-paper to-paper pt-[72px]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 py-10 md:py-16 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-6">
            <h1 className="serif text-[clamp(3rem,min(11vw,12svh),6.8rem)] font-normal leading-[0.92] tracking-[-0.035em] text-ink">
              <MaskLines
                immediate
                delay={0.08}
                lines={[
                  "Better life.",
                  <span key="k1">
                    Better <span className="italic text-navy">returns.</span>
                  </span>,
                ]}
              />
            </h1>

            <Reveal delay={0.3}>
              <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-ink/80 md:text-[18px]">
                At Insure and Invest, we help families protect what matters most
                and grow their wealth — making health insurance, life cover, and
                investment decisions simple, transparent and stress-free.
              </p>
            </Reveal>

            <Reveal delay={0.4} className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" size="lg" arrow className="max-sm:w-full">
                Book a free portfolio review
              </ButtonLink>
              <ButtonLink
                href="/services#insurance"
                variant="outline"
                size="lg"
                className="max-sm:w-full"
              >
                Insurance &amp; services
              </ButtonLink>
            </Reveal>

            <Reveal delay={0.5}>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-rule pt-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Managed
                  </dt>
                  <dd className="serif mt-1 text-2xl tracking-tight text-ink sm:text-3xl">
                    ₹30 <span className="text-navy">Cr+</span>
                  </dd>
                </div>
                <div className="border-l border-rule pl-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Insurance book
                  </dt>
                  <dd className="serif mt-1 text-2xl tracking-tight text-ink sm:text-3xl">
                    ₹2 <span className="text-navy">Cr+</span>
                  </dd>
                </div>
                <div className="border-l border-rule pl-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Families
                  </dt>
                  <dd className="serif mt-1 text-2xl tracking-tight text-ink sm:text-3xl">
                    350<span className="text-navy">+</span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right column: warm multi-photo editorial collage */}
          <Reveal delay={0.2} y={28} className="relative lg:col-span-6">
            <div className="relative pb-6 sm:pb-10">
              <SealBadge />

              <div className="overflow-hidden rounded-[8px] bg-paper-2 shadow-[0_20px_50px_-20px_rgb(0_80_153/0.22)]">
                <ParallaxImage
                  src="/images/lively/hero-family-home.jpg"
                  alt="Multi-generational Indian family laughing together in a sunlit living room"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  preload
                  fetchPriority="high"
                  strength={8}
                  zoom
                  className="aspect-[16/10]"
                />
              </div>

              <div className="mt-3 grid grid-cols-12 gap-3 sm:-mt-12 sm:px-4">
                <div className="col-span-7 sm:col-span-6">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-[8px] border-4 border-paper bg-paper-2 shadow-[0_18px_36px_-16px_rgb(0_80_153/0.24)]">
                    <Image
                      src="/images/lively/hero-advisor-couple.jpg"
                      alt="Friendly advisor walking a smiling couple through their financial plan over chai"
                      fill
                      sizes="(min-width: 1024px) 22vw, 50vw"
                      className="photo photo-warm object-cover object-top group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="col-span-5 sm:col-span-6">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-[8px] border-4 border-paper bg-paper-2 shadow-[0_18px_36px_-16px_rgb(0_80_153/0.24)]">
                    <Image
                      src="/images/web/coins-notes-gold.jpg"
                      alt="Indian rupee notes fanned beside gold coins"
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="photo photo-warm object-cover group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4-photo strip */}
        <Reveal delay={0.3}>
          <div className="grid grid-cols-2 gap-3 pb-6 lg:grid-cols-4 lg:gap-4">
            {heroMoments.map((m) => (
              <Link
                key={m.label}
                href={m.href}
                className="group relative flex aspect-[16/10] items-end overflow-hidden rounded-[8px] bg-navy"
              >
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, 48vw"
                  className="photo photo-warm object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#043871]/85 via-[#043871]/25 to-transparent" />
                <div className="relative flex w-full items-end justify-between gap-2 p-3.5 sm:p-4">
                  <div>
                    <p className="serif text-[17px] leading-tight text-white sm:text-xl">
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-white/80">{m.sub}</p>
                  </div>
                  <ArrowRight
                    className="size-4 shrink-0 text-white/85 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
