import Image from "next/image";
import { ArrowUpRight, Play, Star } from "lucide-react";
import { links, socials } from "@/lib/content";
import { MaskLines, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import {
  InstagramIcon,
  SocialIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";

const instaTiles = [
  { src: "/images/web/coin-five.jpg", alt: "A five rupee coin resting on notes" },
  { src: "/images/web/advisors.jpg", alt: "Advisors reviewing papers together" },
  { src: "/images/web/wealth-bars.jpg", alt: "Bars made of currency rising over time" },
  { src: "/images/web/notes-hand.jpg", alt: "A hand holding fanned rupee notes" },
  { src: "/images/web/business-paper.jpg", alt: "Someone reading the business pages of a newspaper" },
  { src: "/images/web/gold-coins.jpg", alt: "A close-up of rupee coins" },
];

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Social() {
  return (
    <section
      id="follow"
      className="relative overflow-hidden border-t border-rule bg-paper py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <SectionLabel>Follow along</SectionLabel>
            <h2 className="serif mt-8 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1] tracking-[-0.03em]">
              <MaskLines
                lines={[
                  "Learn with us,",
                  <span key="k1">
                    wherever you <span className="italic text-navy">scroll.</span>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <Reveal className="max-w-xl lg:col-span-4 lg:col-start-9">
            <p className="text-[16px] leading-relaxed text-muted">
              Education is half of what we do. We share explainers, market
              updates and workshop invites across our channels, free for
              anyone who wants to understand their money better.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 lg:mt-20 lg:grid-cols-12">
          {/* YouTube feature */}
          <Reveal className="lg:col-span-7">
            <a
              href={links.youtube}
              {...external}
              className="group relative flex h-full min-h-[440px] flex-col justify-between gap-8 overflow-hidden rounded-[8px] bg-ink p-6 text-paper sm:min-h-[480px] md:p-9"
            >
              <Image
                src="/images/web/dashboard.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="photo object-cover opacity-55 transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/40" />

              <div className="relative flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] backdrop-blur-sm">
                  <YoutubeIcon className="size-4 text-[#ff3d3d]" />
                  YouTube
                </span>
                <span className="truncate font-mono text-[11px] tracking-[0.12em] text-paper/60">
                  @insureinvest4461
                </span>
              </div>

              <span className="relative mx-auto inline-flex size-20 items-center justify-center rounded-full bg-paper text-ink shadow-[0_0_0_12px_rgb(245_242_235/0.12)] transition-transform duration-500 ease-out-soft group-hover:scale-110 md:size-24">
                <Play className="ml-1 size-7 fill-current" aria-hidden />
              </span>

              <div className="relative">
                <p className="serif text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.05] tracking-[-0.02em]">
                  Money, explained in{" "}
                  <span className="italic text-navy-soft">plain language.</span>
                </p>
                <p className="mt-3 inline-flex items-center gap-2 text-[14px] text-paper/70">
                  <span className="link-line">Watch on our channel</span>
                  <ArrowUpRight className="size-4" aria-hidden />
                </p>
              </div>
            </a>
          </Reveal>

          {/* Instagram profile card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[8px] border border-rule bg-card p-5 md:p-7">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="relative inline-flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_200deg,#f9ce34,#ee2a7b,#6228d7,#f9ce34)] p-[2px]">
                  <span className="flex size-full items-center justify-center rounded-full bg-card">
                    <Image src="/images/brand/shield.png" alt="" width={22} height={24} className="h-6 w-auto" />
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium">insureandinvest5</p>
                  <p className="truncate text-[13px] text-muted">Insure &amp; Invest · Since 1999</p>
                </div>
                <a
                  href={links.instagram}
                  {...external}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 text-[13px] sm:px-4 font-medium text-paper transition-colors hover:bg-navy"
                >
                  <InstagramIcon className="size-4" />
                  Follow
                </a>
              </div>

              <ul className="mt-5 grid flex-1 grid-cols-3 gap-1.5">
                {instaTiles.map((t, i) => (
                  <li key={t.src} className="relative aspect-square overflow-hidden rounded-[3px] bg-paper-2">
                    <a href={links.instagram} {...external} className="group relative block size-full" aria-label={`See more on Instagram (${t.alt})`}>
                      <Image
                        src={t.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 14vw, 32vw"
                        className="photo photo-warm object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110"
                        style={{ transitionDelay: `${i * 20}ms` }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-ink/0 text-paper opacity-0 transition-all duration-300 group-hover:bg-ink/45 group-hover:opacity-100">
                        <InstagramIcon className="size-6" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-muted">
                Reels, client stories and quick tips, every week.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Channel list */}
        <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-rule bg-rule lg:grid-cols-4">
          {socials.map((s, i) => (
            <Reveal as="li" key={s.key} delay={i * 0.06} className="bg-paper">
              <a
                href={s.href}
                {...external}
                className="group relative flex h-full min-h-[160px] flex-col justify-start overflow-hidden p-5 sm:min-h-[190px] sm:p-6 transition-colors duration-500 hover:bg-ink hover:text-paper md:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-rule text-navy transition-colors duration-500 group-hover:border-paper/25 group-hover:text-paper">
                    <SocialIcon name={s.key} className="size-[18px]" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted transition-all duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper" aria-hidden />
                </div>
                <div className="mt-8">
                  <p className="serif text-xl tracking-tight sm:text-2xl">{s.label}</p>
                  <p className="mt-1 break-all font-mono text-[10.5px] tracking-normal sm:text-[11px] sm:tracking-[0.08em] text-muted transition-colors duration-500 group-hover:text-paper/60">
                    {s.handle}
                  </p>
                  <p className="mt-3 hidden text-[14px] leading-relaxed text-muted sm:block transition-colors duration-500 group-hover:text-paper/70">
                    {s.blurb}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        {/* Reviews nudge */}
        <Reveal className="mt-4">
          <a
            href={links.reviews}
            {...external}
            className="group flex flex-col gap-5 rounded-[8px] bg-navy px-6 py-7 text-paper transition-colors duration-500 hover:bg-ink sm:flex-row sm:items-center sm:justify-between md:px-9"
          >
            <div className="flex items-center gap-4">
              <span className="flex shrink-0 gap-0.5 text-[#f5c451]" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <p className="serif text-[clamp(1.3rem,2.4vw,1.9rem)] leading-tight tracking-tight">
                Hear it from 350+ families, not from us.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 text-[14px] font-medium">
              <span className="link-line">Read client reviews</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
