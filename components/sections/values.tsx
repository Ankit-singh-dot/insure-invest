import Image from "next/image";
import { values } from "@/lib/content";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

export function Values() {
  return (
    <section
      id="values"
      className="relative bg-gradient-to-br from-[#005099] via-[#044583] to-[#043871] py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionLabel tone="light">
          Values &amp; philosophy
        </SectionLabel>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="serif text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.03em] text-white">
              <MaskLines
                lines={[
                  "Have you seen",
                  <span key="k1">
                    <span className="italic text-navy-soft">Hera Pheri</span>?
                  </span>,
                  <span key="c" className="text-white/70">
                    Classic, right?
                  </span>,
                ]}
              />
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 text-[16px] leading-relaxed text-white/85 sm:grid-cols-2">
              <Reveal>
                <p>
                  Do you know what made it such a classic? It wasn&apos;t just
                  the laughs; it was the relatable struggle with money worries.
                  The whole mess in the movie stemmed from the three main
                  characters facing an uncertain and financially tough future.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Sadly, that&apos;s a reality for too many people worldwide.
                  Think about it: a life where every step you take leads to a
                  brighter and more secure future.
                </p>
                <p className="mt-4 font-medium text-white">
                  That&apos;s the vision that drives everyone here at Insure and
                  Invest.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ParallaxImage
              src="/images/lively/values-joyful-friends.jpg"
              alt="Three joyful Indian friends laughing together over iced coffee and chai outdoors"
              sizes="(min-width: 1024px) 38vw, 100vw"
              strength={10}
              className="aspect-[4/3] rounded-[8px] bg-[#043871] sm:aspect-[16/11] lg:aspect-[4/4]"
            />
          </div>
        </div>

        {/* Clean photo-topped value grid */}
        <ol className="mt-16 grid grid-cols-1 gap-6 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.08}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#043871]">
                <Image
                  src={v.image}
                  alt={v.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 95vw"
                  className="photo photo-warm object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </div>
              <h3 className="serif mt-5 text-[1.65rem] tracking-tight text-white">
                {v.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/80">
                {v.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
