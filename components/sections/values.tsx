import { values } from "@/lib/content";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

export function Values() {
  return (
    <section
      id="values"
      className="relative bg-ink py-24 text-paper md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionLabel index="03" tone="light">
          Values &amp; philosophy
        </SectionLabel>

        <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <h2 className="serif text-[clamp(2.4rem,5.6vw,5.25rem)] leading-[1] tracking-[-0.03em]">
              <MaskLines
                lines={[
                  "Have you seen",
                  <span key="k1">
                    <span className="italic">Hera Pheri</span>?
                  </span>,
                  <span key="c" className="text-paper/45">
                    Classic, right?
                  </span>,
                ]}
              />
            </h2>

            <div className="mt-12 grid gap-8 text-[16px] leading-relaxed text-paper/70 sm:grid-cols-2">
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

          <div className="md:col-span-4 md:col-start-9">
            <ParallaxImage
              src="/images/brand/archive-office.jpg"
              alt="A woman leaning against a desk in front of tall shelves of files"
              sizes="(min-width: 768px) 30vw, 100vw"
              strength={10}
              className="aspect-[3/4] rounded-[4px] bg-ink-2"
            />
          </div>
        </div>

        <ol className="mt-24 grid border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-4 md:mt-32">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.08}
              className="group relative border-b border-paper/15 py-10 pr-6 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-6 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-paper/45">
                0{i + 1}
              </span>
              <h3 className="serif mt-10 text-3xl tracking-tight transition-colors duration-500 group-hover:text-navy-soft">
                {v.title}
              </h3>
              <p className="mt-4 text-[14.5px] leading-relaxed text-paper/60">
                {v.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
