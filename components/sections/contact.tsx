"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  contacts,
  formatPhone,
  links,
  nav,
  offers,
  officeAddress,
  socials,
} from "@/lib/content";
import { SocialIcon, WhatsappIcon } from "@/components/ui/social-icons";
import { MaskLines, ParallaxImage, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/ui/section-label";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full rounded-[6px] border border-white/25 bg-white/10 px-4 text-[15px] text-white placeholder:text-white/55 outline-none transition-colors focus:border-white focus:bg-white/15";

function EnquiryForm() {
  const [interest, setInterest] = useState(offers[0]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const note = String(data.get("note") || "").trim();
    const text = [
      `Hello Insure and Invest, I'm ${name}.`,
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
      className="rounded-[8px] border border-white/20 bg-[#043871]/80 p-6 backdrop-blur-md md:p-8"
    >
      <p className="text-[14px] font-medium text-white/85">
        Send an enquiry
      </p>

      <fieldset className="mt-6">
        <legend className="text-[13px] text-white/80">I&apos;m interested in</legend>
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
                  ? "border-white bg-white text-navy"
                  : "border-white/25 text-white/85 hover:border-white/60",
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
      <p className="mt-3 text-center text-[12px] text-white/65">
        Opens WhatsApp with your message ready to send to Dhairya Vora.
      </p>
    </form>
  );
}

/** Compact blue CTA banner used on the Home page to invite visitors to /contact. */
export function ContactBanner() {
  return (
    <section className="border-t border-rule bg-paper-2 py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[10px] bg-gradient-to-br from-[#005099] to-[#043871] p-8 text-white md:grid-cols-12 md:p-12">
          <div className="md:col-span-7">
            <SectionLabel tone="light">Get in touch</SectionLabel>
            <h2 className="serif mt-4 text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
              Ready for a calm, transparent look at your finances?
            </h2>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/80">
              Speak directly with Chetan Vora or Dhairya Vora, or book your
              complimentary portfolio review in under a minute.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="light" size="lg" arrow>
                Book a free portfolio review
              </ButtonLink>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center gap-2 rounded-full bg-[#1f9d55] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#178246]"
              >
                <WhatsappIcon className="size-[18px]" />
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-white/20">
              <Image
                src="/images/lively/indian-contact-chai.jpg"
                alt="Friendly Indian advisor chatting with a smiling Indian couple over cups of masala chai"
                fill
                sizes="(min-width: 768px) 36vw, 95vw"
                className="photo object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#005099] via-[#044583] to-[#043871] pt-[72px] text-white"
    >
      <ParallaxImage
        src="/images/lively/indian-contact-chai.jpg"
        alt=""
        sizes="100vw"
        strength={12}
        className="absolute inset-0 opacity-[0.16]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#043871]/80 via-[#005099]/75 to-[#043871]/95" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <SectionLabel tone="light">
          Get in touch
        </SectionLabel>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.035em]">
              <MaskLines
                immediate
                lines={[
                  "Let’s talk",
                  <span key="b" className="italic text-navy-soft">
                    about you.
                  </span>,
                ]}
              />
            </h1>

            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-white/20 bg-white/20 sm:grid-cols-2">
              {contacts.map((c) => (
                <Reveal key={c.name} className="bg-[#043871]/85 p-6">
                  <p className="serif text-2xl tracking-tight">{c.name}</p>
                  <p className="mt-1 text-[13px] text-white/75">
                    {c.role}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {c.phones.map((p) => (
                      <li key={p}>
                        <a
                          href={`tel:+91${p}`}
                          className="group inline-flex items-center gap-2.5 text-[15px] tabular-nums text-white/90 hover:text-white"
                        >
                          <Phone className="size-3.5 text-white/60" aria-hidden />
                          <span className="link-line">+91 {formatPhone(p)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            <div className="mt-5 rounded-[8px] border border-white/20 bg-[#043871]/70 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-white/75" aria-hidden />
                  <div className="text-[14px] leading-relaxed text-white/85">
                    <p className="font-medium text-white">Visit our office</p>
                    <p className="mt-1">{officeAddress.line1}</p>
                    <p>{officeAddress.line2}</p>
                  </div>
                </div>
                <a
                  href={links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/25 px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-white hover:text-navy"
                >
                  Maps
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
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
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[14px] text-white/90 transition-colors hover:border-white hover:bg-white hover:text-navy"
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
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/15 bg-[#043871] text-white">
      <div className="mx-auto max-w-[1400px] px-5 pt-14 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-12 items-center justify-center rounded-[6px] bg-white">
              <Image src="/images/brand/shield.png" alt="" width={28} height={30} className="h-7 w-auto" />
            </span>
            <div>
              <p className="serif text-xl">Insure and Invest</p>
              <p className="text-[13px] text-white/70">Better Life. Better Returns.</p>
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
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-navy"
                >
                  <SocialIcon name={s.key} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[14px] text-white/80">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-line hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy" className="link-line hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p
          aria-hidden
          className="serif mt-14 select-none whitespace-nowrap text-center text-[clamp(2.35rem,10.2vw,9.5rem)] leading-[0.85] tracking-[-0.04em] text-white/[0.08]"
        >
          Insure and Invest
        </p>

        <div className="flex flex-col gap-4 border-t border-white/15 py-8 text-[12px] leading-relaxed text-white/60 md:flex-row md:justify-between">
          <p>
            © Insure and Invest. Est. 1999 · {officeAddress.line1} {officeAddress.line2}
          </p>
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
