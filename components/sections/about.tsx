import { awards, stats } from "@/lib/content";
import { CountUp, ParallaxImage, Reveal, ScrollText } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";

export function Marquee() {
  const items = awards.map(
    (a) => `${a.title}${a.place ? `, ${a.place}` : ""} · ${a.year}`,
  );
  const row = [...items, ...items];
  return (
    <div
      aria-label="Recognition highlights"
      className="mt-20 overflow-hidden bg-navy py-4 md:mt-28"
    >
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.16em] text-paper/85">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12" aria-hidden={i >= items.length}>
            {t}
            <span className="size-1.5 rounded-full bg-leaf" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-12 lg:col-span-3">
          <SectionLabel>About us</SectionLabel>
        </div>
        <div className="md:col-span-12 lg:col-span-9">
          <ScrollText
            className="serif text-[clamp(1.6rem,3.3vw,3rem)] leading-[1.12] tracking-[-0.02em]"
            emphasis={["dreams", "freedom", "alone"]}
            text="We help people achieve their dreams and gain financial freedom, making insurance and investment simple, transparent and stress-free, so that no one has to face financial uncertainty alone."
          />
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-10 md:mt-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="serif text-3xl leading-tight tracking-tight md:text-4xl">
              Where we <span className="italic">stand</span> today
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Twenty-six years of steady, relationship-led work, measured in the
              families who trust us and the wealth we look after.
            </p>
          </Reveal>
          <ParallaxImage
            src="/images/web/coins-notes-gold.jpg"
            alt="Rupee notes fanned beside a spread of gold coins"
            sizes="(min-width: 1024px) 30vw, 100vw"
            strength={8}
            className="mt-10 hidden aspect-[4/3] rounded-[4px] lg:block"
          />
        </div>

        <dl className="grid grid-cols-2 self-end border-t border-rule lg:col-span-7 lg:col-start-6">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={[
                "border-b border-rule py-8 md:py-12",
                i % 2 === 0 ? "pr-4 md:pr-10" : "border-l pl-5 md:pl-10",
              ].join(" ")}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {s.label}
              </dt>
              <dd className="serif mt-4 text-[clamp(1.9rem,5vw,4.5rem)] leading-none tracking-[-0.03em]">
                {s.prefix && <span className="text-ink/45">{s.prefix}</span>}
                <CountUp value={s.value} />
                <span className="text-navy">{s.suffix}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
