import Image from "next/image";
import { ArrowUpRight, Play, Star } from "lucide-react";
import { googleRating, instagramPosts, links, socials, youtubeVideos } from "@/lib/content";
import { MaskLines, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import {
  InstagramIcon,
  SocialIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Social() {
  const [featuredVideo, ...otherVideos] = youtubeVideos;

  return (
    <section
      id="follow"
      className="relative overflow-hidden border-t border-rule bg-paper py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <SectionLabel>Follow along</SectionLabel>
            <h2 className="serif mt-6 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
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
              Education is half of what we do. Watch our real YouTube explainers
              or follow our Instagram posts for simple lessons on term cover,
              health top-ups, and steady investing.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Real YouTube Channel & Videos (@insureinvest4461) */}
          <Reveal className="flex flex-col gap-4 lg:col-span-7">
            <a
              href={featuredVideo.url}
              {...external}
              className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[8px] border border-rule bg-navy p-6 text-white sm:min-h-[340px] md:p-8"
            >
              <Image
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#043871]/95 via-[#043871]/35 to-[#043871]/55" />

              <div className="relative flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] backdrop-blur-sm">
                  <YoutubeIcon className="size-4 text-[#ff3d3d]" />
                  YouTube · @insureinvest4461
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/85">
                  {featuredVideo.topic}
                </span>
              </div>

              <span className="relative mx-auto inline-flex size-16 items-center justify-center rounded-full bg-white text-navy shadow-[0_0_0_10px_rgb(255_255_255/0.2)] transition-transform duration-500 ease-out-soft group-hover:scale-110 md:size-20">
                <Play className="ml-1 size-6 fill-current" aria-hidden />
              </span>

              <div className="relative flex items-end justify-between gap-4">
                <div>
                  <p className="serif text-[clamp(1.5rem,2.5vw,2.15rem)] leading-tight tracking-[-0.02em] text-white">
                    {featuredVideo.title}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-[13.5px] text-white/85">
                    <span className="link-line">Watch video on YouTube</span>
                    <ArrowUpRight className="size-4" aria-hidden />
                  </p>
                </div>
              </div>
            </a>

            {/* Real video thumbnails row from @insureinvest4461 */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {otherVideos.map((v) => (
                <a
                  key={v.id}
                  href={v.url}
                  {...external}
                  className="group flex flex-col overflow-hidden rounded-[8px] border border-rule bg-card transition-colors duration-300 hover:border-navy/40"
                >
                  <div className="relative aspect-video overflow-hidden bg-navy">
                    <Image
                      src={v.thumbnail}
                      alt={v.title}
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 32vw, 95vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex size-8 items-center justify-center rounded-full bg-white/95 text-navy shadow-sm">
                      <Play className="ml-0.5 size-3.5 fill-current" aria-hidden />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <p className="text-[13.5px] font-medium leading-snug text-ink group-hover:text-navy">
                      {v.title}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {v.topic}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Instagram feed card (@insureandinvest5) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[8px] border border-rule bg-card p-5 md:p-6">
              <div className="flex items-center gap-3 border-b border-rule pb-4">
                <span className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_200deg,#f9ce34,#ee2a7b,#6228d7,#f9ce34)] p-[2px]">
                  <span className="flex size-full items-center justify-center rounded-full bg-white">
                    <Image src="/images/brand/shield.png" alt="" width={22} height={24} className="h-6 w-auto" />
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium text-ink">insureandinvest5</p>
                  <p className="truncate text-[12.5px] text-muted">Insure &amp; Invest · Instagram</p>
                </div>
                <a
                  href={links.instagram}
                  {...external}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-navy px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-bright"
                >
                  <InstagramIcon className="size-4" />
                  Follow
                </a>
              </div>

              <ul className="mt-4 grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3">
                {instagramPosts.map((post) => (
                  <li key={post.src} className="relative aspect-[3/4] overflow-hidden rounded-[6px] border border-rule bg-paper-2">
                    <a
                      href={links.instagram}
                      {...external}
                      className="group relative block size-full"
                      aria-label={`${post.title} on Instagram`}
                    >
                      <Image
                        src={post.src}
                        alt={post.alt}
                        fill
                        sizes="(min-width: 1024px) 15vw, 32vw"
                        className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-navy/0 text-white opacity-0 transition-all duration-300 group-hover:bg-navy/35 group-hover:opacity-100">
                        <InstagramIcon className="size-6 drop-shadow" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between pt-1 text-[13px] text-muted">
                <span>Reels, financial tips &amp; client moments</span>
                <a
                  href={links.instagram}
                  {...external}
                  className="inline-flex items-center gap-1 font-medium text-navy hover:underline"
                >
                  View profile
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Channel list */}
        <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-rule bg-rule lg:grid-cols-4">
          {socials.map((s, i) => (
            <Reveal as="li" key={s.key} delay={i * 0.06} className="bg-paper">
              <a
                href={s.href}
                {...external}
                className="group relative flex h-full min-h-[150px] flex-col justify-start overflow-hidden p-5 transition-colors duration-500 hover:bg-navy hover:text-white sm:min-h-[175px] sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-rule text-navy transition-colors duration-500 group-hover:border-white/25 group-hover:text-white">
                    <SocialIcon name={s.key} className="size-[18px]" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted transition-all duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" aria-hidden />
                </div>
                <div className="mt-6">
                  <p className="serif text-xl tracking-tight sm:text-2xl">{s.label}</p>
                  <p className="mt-1 break-all font-mono text-[10.5px] tracking-normal text-muted transition-colors duration-500 group-hover:text-white/70 sm:text-[11px]">
                    {s.handle}
                  </p>
                  <p className="mt-2 hidden text-[13.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80 sm:block">
                    {s.blurb}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        {/* Reviews nudge */}
        <Reveal className="mt-5">
          <a
            href={links.reviews}
            {...external}
            className="group flex flex-col gap-5 rounded-[8px] bg-navy px-6 py-7 text-white transition-colors duration-500 hover:bg-blue-bright sm:flex-row sm:items-center sm:justify-between md:px-9"
          >
            <div className="flex items-center gap-4">
              <span className="flex shrink-0 gap-0.5 text-[#f5c451]" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <p className="serif text-[clamp(1.3rem,2.4vw,1.9rem)] leading-tight tracking-tight">
                {googleRating.score} ★ on Google — hear it from our clients.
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
