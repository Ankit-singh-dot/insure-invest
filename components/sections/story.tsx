import Image from "next/image";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

function Portrait({
  src,
  name,
  role,
  sizes,
  darkBackdrop = false,
  className,
}: {
  src: string;
  name: string;
  role: string;
  sizes: string;
  darkBackdrop?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("group", className)}>
      <figure>
        <div
          className={cn(
            "relative aspect-[4/5] overflow-hidden rounded-[6px]",
            darkBackdrop ? "bg-[#043871]" : "bg-paper",
          )}
        >
          <Image
            src={src}
            alt={`Portrait of ${name}`}
            fill
            sizes={sizes}
            className="photo photo-warm object-cover object-top transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.03]"
          />
        </div>
        <figcaption className="mt-4 flex flex-col gap-1.5 border-t border-rule pt-4">
          <span className="serif text-2xl tracking-tight text-ink">{name}</span>
          <span className="text-[13px] text-muted">
            {role}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel>Our story</SectionLabel>
          </div>
          <h2 className="serif text-[clamp(2.3rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-ink md:col-span-9">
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
        <div className="mt-14 grid grid-cols-1 items-start gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <Portrait
            src="/images/brand/chetan-vora.jpg"
            name="Chetan Vora"
            role="Founder & CEO"
            sizes="(min-width: 1024px) 320px, 85vw"
            className="mx-auto w-full max-w-[320px] lg:col-span-4 lg:mx-0"
          />
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[13px] font-medium text-navy">
                Chapter I
              </p>
              <p className="serif mt-2 text-[clamp(3.2rem,7vw,5.5rem)] leading-none tracking-[-0.04em] text-ink">
                1999
              </p>
            </Reveal>
            <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-12">
              <Reveal delay={0.1} className="space-y-4 text-[16px] leading-relaxed text-ink/80 md:col-span-7">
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
              <Reveal delay={0.15} className="md:col-span-5">
                <div className="group overflow-hidden rounded-[6px] bg-paper">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src="/images/web/coin-five.jpg"
                      alt="1998 Indian five rupee coin resting on currency notes"
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 768px) 35vw, 95vw"
                      className="photo photo-warm object-cover group-hover:scale-105"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Warm full-colour interlude */}
      <div className="relative my-16 md:my-24">
        <ParallaxImage
          src="/images/lively/team-collaboration.jpg"
          alt="Indian advisory team working warmly together around a sunlit table"
          sizes="100vw"
          strength={14}
          className="h-[48svh] min-h-[320px] w-full md:h-[54svh] md:min-h-[360px]"
        />
        <div className="absolute inset-0 bg-[#043871]/55" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
            <Reveal>
              <blockquote className="serif max-w-4xl text-[clamp(1.55rem,3.2vw,2.8rem)] leading-[1.14] tracking-[-0.02em] text-white">
                &ldquo;He wanted to help them achieve financial freedom and{" "}
                <span className="italic text-navy-soft">retire early</span>, just as his
                father had envisioned.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Chapter two */}
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-8">
            <Reveal>
              <p className="text-[13px] font-medium text-navy">
                Chapter II · The second generation
              </p>
              <p className="serif mt-2 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.03em] text-ink">
                Carrying Forward a Legacy,{" "}
                <span className="italic text-navy">Building Futures.</span>
              </p>
            </Reveal>
            <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-12">
              <Reveal delay={0.1} className="space-y-4 text-[15.5px] leading-relaxed text-ink/80 md:col-span-7">
                <p>
                  Being part of Insure and Invest is more than just being part of
                  a family business; it is about carrying forward a legacy built
                  on trust, relationships and a commitment to securing
                  people&apos;s financial futures.
                </p>
                <p>
                  Founded by my father in 1999, the business has always focused on
                  helping individuals and families make informed financial
                  decisions. My journey began in Event Management, but watching my
                  father transform lives through his financial guidance inspired
                  me to take a different path. Four years ago, I joined him,
                  bringing fresh perspectives while learning from his years of
                  experience.
                </p>
                <p>
                  As a second-generation member of the business, I am proud to
                  continue this journey alongside him. My vision is to make
                  financial planning more personal, approachable and meaningful.
                </p>
                <p>
                  At Insure and Invest, we believe in more than just managing
                  money. We believe in protecting dreams, creating opportunities
                  and building a financially secure tomorrow.
                </p>
              </Reveal>
              <Reveal delay={0.15} className="md:col-span-5">
                <div className="group overflow-hidden rounded-[6px] bg-paper">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src="/images/lively/indian-annual-checkup.jpg"
                      alt="Indian advisor smiling with a couple reviewing financial folders at home"
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 768px) 35vw, 95vw"
                      className="photo photo-warm object-cover object-center group-hover:scale-105"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Portrait
            src="/images/brand/dhairya-vora.jpg"
            name="Dhairya Vora"
            role="Co-Founder & Business Head"
            darkBackdrop
            sizes="(min-width: 1024px) 340px, 85vw"
            className="order-1 mx-auto w-full max-w-[340px] lg:order-2 lg:col-span-4 lg:mx-0 lg:justify-self-end"
          />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1400px] px-5 md:mt-20 md:px-10">
        <p
          aria-hidden
          className="serif select-none text-center text-[clamp(1.35rem,5.2vw,4.8rem)] leading-none tracking-[-0.03em] text-navy/[0.1]"
        >
          Insure and Invest — Since 1999
        </p>
      </div>
    </section>
  );
}
