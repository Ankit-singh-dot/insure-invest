import type { CSSProperties } from "react";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { googleRating, officeAddress, testimonials } from "@/lib/content";
import { MaskLines, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

type Review = (typeof testimonials)[number];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function ReviewCard({
  review,
  className = "",
}: {
  review: Review;
  className?: string;
}) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-[8px] border border-rule bg-paper p-6 transition-colors duration-300 hover:border-navy/45 hover:bg-white ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="flex gap-0.5 text-[#e5a93b]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="size-3.5 fill-current" aria-hidden />
            ))}
          </span>
          <a
            href={review.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${review.name}'s review on Google Maps`}
            className="text-muted transition-colors hover:text-navy"
          >
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>

        <blockquote className="mt-4 text-[14.5px] leading-relaxed text-ink/85">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-rule pt-4">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-soft font-mono text-[11px] font-medium text-navy">
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="serif truncate text-[1.1rem] leading-tight text-ink">
            {review.name}
          </p>
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {review.meta}
          </p>
        </div>
      </div>
    </article>
  );
}

function MarqueeColumn({
  items,
  direction,
  duration,
  cardClassName = "",
  className = "",
}: {
  items: Review[];
  direction: "up" | "down";
  duration: string;
  cardClassName?: string;
  className?: string;
}) {
  const trackClass =
    direction === "up" ? "testimonial-track-up" : "testimonial-track-down";

  return (
    <div className={`testimonial-col relative h-full overflow-hidden ${className}`}>
      <div
        className={`${trackClass} flex flex-col gap-4 py-4`}
        style={
          {
            "--duration": duration,
            "--viewport-h": "440px",
          } as CSSProperties
        }
      >
        {items.map((review) => (
          <ReviewCard
            key={review.name}
            review={review}
            className={cardClassName}
          />
        ))}
      </div>
    </div>
  );
}

// Each of the 8 unique Google reviews appears exactly once (no duplicates).
const col1: Review[] = [testimonials[0], testimonials[3], testimonials[6]];
const col2: Review[] = [testimonials[1], testimonials[4], testimonials[7]];
const col3: Review[] = [testimonials[2], testimonials[5]];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-t border-rule bg-paper-2 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Google reviews</SectionLabel>
            <h2 className="serif mt-5 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              <MaskLines
                lines={[
                  "What our clients",
                  <span key="k1">
                    say on <span className="italic text-navy">Google.</span>
                  </span>,
                ]}
              />
            </h2>
          </div>

          <Reveal className="flex flex-wrap items-center gap-6 rounded-[8px] border border-rule bg-paper p-5">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="serif text-4xl leading-none tracking-tight text-ink">
                  {googleRating.score}
                </span>
                <span className="flex gap-0.5 text-[#e5a93b]" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {googleRating.count} Google reviews · Vile Parle East
              </p>
            </div>

            <a
              href={googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-navy/25 px-4 text-[13.5px] font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
            >
              <MapPin className="size-3.5" aria-hidden />
              <span>View on Google Maps</span>
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </Reveal>
        </div>

        {/* Desktop & Tablet: 3 columns (up / down / up) with zero duplicates & pause-on-hover */}
        <div className="mt-10 hidden h-[440px] grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)] md:grid lg:grid-cols-3">
          <MarqueeColumn items={col1} direction="up" duration="15s" />
          <MarqueeColumn items={col2} direction="down" duration="17s" />
          <MarqueeColumn
            items={col3}
            direction="up"
            duration="14s"
            cardClassName="min-h-[260px]"
            className="hidden lg:block"
          />
        </div>

        {/* Mobile: swipeable horizontal cards */}
        <div
          data-lenis-prevent-horizontal
          className="mt-8 flex snap-x snap-proximity gap-4 overflow-x-auto pb-2 [scrollbar-width:none] touch-pan-x md:hidden [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="w-[84vw] max-w-[340px] shrink-0 snap-start"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        <p className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-muted">
          <span>
            {officeAddress.line1} {officeAddress.line2}
          </span>
          <a
            href={googleRating.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line font-medium text-navy"
          >
            Read or leave a review on Google Maps
          </a>
        </p>
      </div>
    </section>
  );
}
