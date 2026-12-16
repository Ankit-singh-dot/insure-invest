import { values } from "@/lib/content";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

export function Values() {
  return (
    <section
      id="values"
      className="relative bg-navy py-24 text-paper md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionLabel tone="light">
          Values &amp; philosophy
        </SectionLabel>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="serif text-[clamp(2.1rem,4.4vw,4.1rem)] leading-[1] tracking-[-0.03em]">
              <MaskLines
                lines={[
                  "Have you seen",
                  <span key="k1">
                    <span className="italic">Hera Pheri</span>?
                  </span>,
                  <span key="c" className="text-paper/60">
                    Classic, right?
                  </span>,
                ]}
              />
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-8 text-[16px] leading-relaxed text-paper/80 sm:grid-cols-2">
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
                <p className="mt-5 text-paper">
                  That&apos;s the vision that drives everyone here at Insure and
                  Invest.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <ParallaxImage
              src="/images/web/growth-glass.jpg"
              alt="Glass columns of rising height, each topped with gold"
              sizes="(min-width: 1024px) 30vw, 100vw"
              strength={10}
              className="aspect-[3/4] rounded-[4px] bg-ink/20 sm:aspect-[16/10] lg:aspect-[3/4]"
            />
          </div>
        </div>

        <ol className="mt-24 grid grid-cols-1 border-t border-paper/20 sm:grid-cols-2 lg:grid-cols-4 md:mt-32">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.08}
              className="group relative border-b border-paper/20 py-10 pr-6 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-6 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="serif text-[1.7rem] tracking-tight transition-colors duration-500 group-hover:text-paper">
                {v.title}
              </h3>
              <p className="mt-4 text-[14.5px] leading-relaxed text-paper/75">
                {v.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
