"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { contacts, formatPhone, links, nav, offers, socials } from "@/lib/content";
import { SocialIcon, WhatsappIcon } from "@/components/ui/social-icons";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full rounded-[6px] border border-paper/15 bg-paper/[0.04] px-4 text-[15px] text-paper placeholder:text-paper/35 outline-none transition-colors focus:border-paper/50 focus:bg-paper/[0.07]";

function EnquiryForm() {
  const [interest, setInterest] = useState(offers[0]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const note = String(data.get("note") || "").trim();
    const text = [
      `Hello Insure & Invest, I'm ${name}.`,
      `I'd like to know more about: ${interest}.`,
      phone && `You can reach me on ${phone}.`,
      note,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `${links.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[8px] border border-paper/15 bg-ink-2/60 p-6 backdrop-blur-sm md:p-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/55">
        Send an enquiry
      </p>

      <fieldset className="mt-6">
        <legend className="text-[13px] text-paper/70">I&apos;m interested in</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {offers.map((o) => (
            <button
              type="button"
              key={o}
              onClick={() => setInterest(o)}
              aria-pressed={interest === o}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-300",
                interest === o
                  ? "border-paper bg-paper text-ink"
                  : "border-paper/20 text-paper/75 hover:border-paper/50",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Phone number</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Phone number"
            className={field}
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">Message</span>
        <textarea
          name="note"
          rows={3}
          placeholder="Anything we should know? (optional)"
          className={cn(field, "h-auto resize-none py-3")}
        />
      </label>

      <button type="submit" className={buttonClass("light", "lg", "mt-6 w-full")}>
        Continue on WhatsApp
        <ArrowUpRight className="size-4" aria-hidden />
      </button>
      <p className="mt-3 text-center text-[12px] text-paper/45">
        Opens WhatsApp with your message ready to send to Dhairya Vora.
      </p>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper">
      <ParallaxImage
        src="/images/brand/phone-call.jpg"
        alt=""
        sizes="100vw"
        strength={12}
        className="absolute inset-0 opacity-[0.18]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionLabel tone="light">
          Get in touch
        </SectionLabel>

        <div className="mt-10 grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="serif text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.035em]">
              <MaskLines
                lines={[
                  "Let’s talk",
                  <span key="b" className="italic text-navy-soft">
                    about you.
                  </span>,
                ]}
              />
            </h2>

            <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-paper/15 bg-paper/15 sm:grid-cols-2">
              {contacts.map((c) => (
                <Reveal key={c.name} className="bg-ink p-6">
                  <p className="serif text-2xl tracking-tight">{c.name}</p>
                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/50">
                    {c.role}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {c.phones.map((p) => (
                      <li key={p}>
                        <a
                          href={`tel:+91${p}`}
                          className="group inline-flex items-center gap-2.5 text-[15px] tabular-nums text-paper/85 hover:text-paper"
                        >
                          <Phone className="size-3.5 text-paper/45" aria-hidden />
                          <span className="link-line">+91 {formatPhone(p)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-2">
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f9d55] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#178246]"
              >
                <WhatsappIcon className="size-[18px]" />
                WhatsApp
              </a>
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-[14px] text-paper/85 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  <SocialIcon name={s.key} className="size-4" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>

      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-paper/10">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-12 items-center justify-center rounded-[6px] bg-paper">
              <Image src="/images/brand/shield.png" alt="" width={28} height={30} className="h-7 w-auto" />
            </span>
            <div>
              <p className="serif text-xl">Insure &amp; Invest</p>
              <p className="text-[13px] text-paper/50">Better Life. Better Returns.</p>
            </div>
          </div>
          <ul className="flex gap-2 md:order-last">
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (${s.handle})`}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  <SocialIcon name={s.key} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[14px] text-paper/60">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-line hover:text-paper">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p
          aria-hidden
          className="serif mt-16 select-none whitespace-nowrap text-center text-[clamp(3rem,12.5vw,12.5rem)] leading-[0.8] tracking-[-0.045em] text-paper/[0.07]"
        >
          Insure &amp; Invest
        </p>

        <div className="flex flex-col gap-4 border-t border-paper/10 py-8 text-[12px] leading-relaxed text-paper/40 md:flex-row md:justify-between">
          <p>© Insure and Invest. Est. 1999.</p>
          <p className="max-w-2xl md:text-right">
            Insurance is the subject matter of solicitation. Mutual fund
            investments are subject to market risks; read all scheme-related
            documents carefully.
          </p>
        </div>
      </div>
    </footer>
  );
}
