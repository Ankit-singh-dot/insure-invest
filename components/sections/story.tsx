import Image from "next/image";
import { Drift, MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

function Portrait({
  src,
  name,
  role,
  sizes,
  className,
}: {
  src: string;
  name: string;
  role: string;
  sizes: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("group", className)}>
      <figure>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-paper">
          <Image
            src={src}
            alt={`Portrait of ${name}`}
            fill
            sizes={sizes}
            className="photo photo-warm object-cover object-top transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.03]"
          />
        </div>
        <figcaption className="mt-4 flex flex-col gap-1.5 border-t border-rule pt-4">
          <span className="serif text-2xl tracking-tight">{name}</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
            {role}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-paper-2 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel>Our story</SectionLabel>
          </div>
          <h2 className="serif text-[clamp(2.3rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.03em] md:col-span-9">
            <MaskLines
              lines={[
                "Two generations,",
                <span key="k1">
                  <span className="italic text-navy">one</span> mission.
                </span>,
              ]}
            />
          </h2>
        </div>

        {/* Chapter one */}
        <div className="mt-20 grid grid-cols-1 items-end gap-12 md:mt-28 md:grid-cols-12">
          <Portrait
            src="/images/brand/chetan-vora.jpg"
            name="Chetan Vora"
            role="Founder & CEO"
            sizes="(min-width: 768px) 300px, 80vw"
            className="max-w-[300px] md:col-span-4 md:col-start-1"
          />
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Chapter I
              </p>
              <p className="serif mt-3 text-[clamp(3.6rem,9vw,7.5rem)] leading-none tracking-[-0.04em] text-ink/90">
                1999
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-[16.5px] leading-relaxed text-ink/75">
              <p>
                Coming from a sales background, Mr. Chetan Vora had a strong
                desire to achieve financial freedom. That aspiration inspired him
                to start a company that would help others do the same: achieve
                their dreams and attain financial independence.
              </p>
              <p>
                With this vision in mind, he entered the industry with a mission
                to make insurance and investment decisions simple and
                stress-free. In 1999, he founded Insure and Invest to turn that
                mission into reality.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Interlude */}
      <div className="relative my-24 md:my-36">
        <ParallaxImage
          src="/images/brand/hands-together.jpg"
          alt="Several hands stacked together in a team huddle"
          sizes="100vw"
          strength={14}
          className="h-[70svh] min-h-[420px] w-full"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
            <Reveal>
              <blockquote className="serif max-w-4xl text-[clamp(1.55rem,3.2vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-paper">
                &ldquo;He wanted to help them achieve financial freedom and{" "}
                <span className="italic">retire early</span>, just as his
                father had envisioned.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Chapter two */}
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-12">
          <div className="order-2 md:order-1 md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Chapter II
              </p>
              <p className="serif mt-3 text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[0.95] tracking-[-0.035em] text-ink/90">
                The second <span className="italic">generation</span>
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-[16.5px] leading-relaxed text-ink/75">
              <p>
                The same mission inspired Mr. Dhairya Vora to leave a stable job
                of eight years and join his father on the journey.
              </p>
              <p>
                Witnessing people in the field working long hours without breaks,
                often struggling financially, he felt a strong desire to make a
                difference.
              </p>
            </Reveal>
          </div>
          <Portrait
            src="/images/brand/dhairya-vora.jpg"
            name="Dhairya Vora"
            role="Co-Founder & Business Head"
            sizes="(min-width: 768px) 340px, 80vw"
            className="order-1 max-w-[340px] md:order-2 md:col-span-4 md:col-start-9 md:justify-self-end"
          />
        </div>
      </div>

      <Drift distance={160} className="pointer-events-none mt-24 select-none md:mt-36" >
        <p
          aria-hidden
          className="serif whitespace-nowrap text-[clamp(4rem,13vw,12rem)] leading-none tracking-[-0.04em] text-ink/[0.06]"
        >
          Insure &amp; Invest — since 1999 — Insure &amp; Invest
        </p>
      </Drift>
    </section>
  );
}
