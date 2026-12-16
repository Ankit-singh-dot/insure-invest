import { ButtonLink } from "@/components/ui/button";
import Image from "next/image";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";

/** A slowly turning seal that sits over the corner of the hero photograph. */
function SealBadge() {
  const text = "Better life · Better returns · Since 1999 · ";
  return (
    <div
      aria-hidden
      className="absolute -top-10 right-4 z-10 size-24 rounded-full bg-paper shadow-[0_10px_40px_-14px_rgb(11_26_44/0.4)] sm:-top-14 sm:right-10 sm:size-32 lg:size-36"
    >
      <svg viewBox="0 0 120 120" className="animate-spin-slow size-full">
        <defs>
          <path id="seal-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-ink font-mono text-[8px] uppercase tracking-[0.18em]">
          <textPath href="#seal-circle">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[30%] flex items-center justify-center rounded-full bg-navy">
        <Image src="/images/brand/shield.png" alt="" width={28} height={30} className="h-[55%] w-auto brightness-0 invert" />
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-[72px]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-center justify-between border-b border-rule py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>Est. 1999</span>
          <span className="hidden sm:inline">Insurance &amp; Investment Planning</span>
          <span>Two generations</span>
        </div>

        <h1 className="serif mt-10 short:mt-8 text-[clamp(2.5rem,min(12.5vw,15svh),8.5rem)] font-normal leading-[0.9] tracking-[-0.035em] md:mt-14">
          <MaskLines
            immediate
            delay={0.1}
            lines={[
              "Better life.",
              <span key="k1">
                Better <span className="italic text-navy">returns.</span>
              </span>,
            ]}
          />
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-8 pb-12 md:mt-14 md:pb-16 short:mt-8 short:pb-10 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.5} className="lg:col-span-5 lg:col-start-1">
            <p className="max-w-md text-[17px] leading-relaxed text-ink/75">
              At Insure and Invest, we help people achieve their dreams and gain
              financial freedom, by making insurance and investment decisions
              simple, transparent and stress-free.
            </p>
          </Reveal>
          <Reveal
            delay={0.6}
            className="flex flex-wrap items-end gap-3 lg:col-span-6 lg:col-start-7 lg:justify-end"
          >
            <ButtonLink href="#contact" size="lg" arrow className="max-sm:w-full">
              Book a free portfolio review
            </ButtonLink>
            <ButtonLink href="#story" variant="outline" size="lg" className="max-sm:w-full">
              Our story
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.3} y={40} className="mx-auto max-w-[1400px] px-5 md:px-10">
        <figure className="relative">
          <SealBadge />
          <ParallaxImage
            src="/images/web/hero-notes-coins.jpg"
            alt="Rolled rupee notes standing behind stacks of coins"
            sizes="(min-width: 1400px) 1320px, 100vw"
            preload
            fetchPriority="high"
            strength={10}
            zoom
            className="aspect-[4/5] rounded-[6px] bg-paper-2 sm:aspect-[16/9] lg:aspect-[21/9]"
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-12 flex flex-wrap gap-2 sm:inset-x-6 sm:bottom-16">
            {[
              ["₹30 Cr+", "assets under management"],
              ["350+", "families"],
              ["26+", "years"],
            ].map(([n, l], i) => (
              <span
                key={l}
                className={
                  "inline-flex items-baseline gap-2 rounded-full border border-paper/40 bg-paper/80 px-3.5 py-2 text-ink shadow-sm backdrop-blur-md sm:px-4" +
                  (i === 2 ? " max-sm:hidden" : "")
                }
              >
                <span className="serif text-[17px] tracking-tight sm:text-xl">{n}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
                  {l}
                </span>
              </span>
            ))}
          </div>
          <figcaption className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span>Wealth, built steadily</span>
            <span>Since 1999</span>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
