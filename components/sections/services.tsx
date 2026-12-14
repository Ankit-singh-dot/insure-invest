import Image from "next/image";
import {
  ArrowUpRight,
  CalendarCheck,
  Compass,
  GraduationCap,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import { offers, services } from "@/lib/content";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { ButtonLink } from "@/components/ui/button";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="05">Services we provide</SectionLabel>
            <h2 className="serif mt-8 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em]">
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
            <ParallaxImage
              src="/images/brand/analysis-laptop.jpg"
              alt="A person reviewing printed charts beside a laptop"
              sizes="(min-width: 1024px) 38vw, 100vw"
              strength={8}
              className="mt-12 aspect-[16/11] rounded-[4px] bg-paper-2"
            />
          </div>
        </div>

        <ol className="border-t border-rule lg:col-span-7">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 4) * 0.05}
              className="group border-b border-rule"
            >
              <div className="grid grid-cols-[3rem_1fr_auto] items-start gap-4 py-7 transition-[padding] duration-500 ease-out-soft group-hover:pl-3 md:grid-cols-[4rem_1fr_auto] md:py-9">
                <span className="pt-2 font-mono text-[11px] tracking-[0.16em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight tracking-tight transition-colors duration-500 group-hover:text-navy">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-muted">{s.body}</p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="mt-2 size-5 -translate-x-2 text-navy opacity-0 transition-all duration-500 ease-out-soft group-hover:translate-x-0 group-hover:opacity-100"
                />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const offerIcons = [GraduationCap, Compass, CalendarCheck, ReceiptText, ShieldCheck];

export function Offers() {
  const [featured, ...rest] = offers;
  return (
    <section id="offers" className="bg-paper-2 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="06">Offers for clients</SectionLabel>
            <h2 className="serif mt-8 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em]">
              <MaskLines
                lines={[
                  "More than advice.",
                  <span key="b" className="italic text-ink/50">
                    A standing relationship.
                  </span>,
                ]}
              />
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <Reveal className="group relative flex overflow-hidden rounded-[6px] bg-ink text-paper lg:col-span-5 lg:row-span-2">
            {/* The photo is a background layer; the copy sets the card height,
                so nothing is ever cropped on narrow screens. */}
            <div className="absolute inset-0">
              <Image
                src="/images/brand/signing.jpg"
                alt="Two people reviewing a document across a desk"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="photo object-cover object-top opacity-60 transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
            </div>
            <div className="relative flex min-h-[480px] w-full flex-col justify-end p-6 pt-40 sm:min-h-[420px] md:p-10 lg:min-h-[560px]">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
                01 · Start here
              </span>
              <h3 className="serif mt-4 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1] tracking-[-0.02em]">
                {featured}
              </h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/70">
                Bring what you already hold. We&apos;ll look at it with you, and
                tell you plainly what&apos;s working and what isn&apos;t.
              </p>
              <ButtonLink href="#contact" variant="light" className="mt-8 self-start" arrow>
                Request a review
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {rest.map((o, i) => {
            const Icon = offerIcons[i];
            return (
              <Reveal
                key={o}
                delay={0.05 * i}
                className={[
                  "group flex min-h-[180px] flex-col justify-between rounded-[6px] border border-rule bg-card p-6 transition-colors duration-500 hover:border-ink/30 sm:min-h-[240px] md:p-8",
                  i === 4 ? "sm:col-span-2 sm:min-h-[200px]" : "",
                ].join(" ")}
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-rule text-navy transition-colors duration-500 group-hover:bg-navy group-hover:text-paper">
                    <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
                    0{i + 2}
                  </span>
                </div>
                <h3 className="serif mt-8 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight tracking-tight">
                  {o}
                </h3>
              </Reveal>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
