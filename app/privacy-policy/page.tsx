import type { Metadata } from "next";
import Link from "next/link";
import { contacts, formatPhone, links, officeAddress } from "@/lib/content";
import { SectionLabel } from "@/components/ui/section-label";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy Policy | Insure and Invest",
  description:
    "How Insure and Invest collects, uses, and protects your personal and financial information.",
};

const policySections = [
  {
    title: "1. Overview",
    paragraphs: [
      "Insure and Invest (established 1999, based in Vile Parle East, Mumbai) respects your privacy and is committed to handling personal and financial information with care, discretion, and transparency.",
      "This Privacy Policy explains how we handle information shared with us when you browse this website, use our financial calculators, reach out via phone or WhatsApp, or engage us for insurance and investment planning services.",
    ],
  },
  {
    title: "2. Information We Collect",
    paragraphs: [
      "Depending on how you interact with us, we may receive:",
    ],
    bullets: [
      "Contact details you provide voluntarily, such as your name, phone number, email address, and consultation notes.",
      "Planning and family details you choose to share during an advisory discussion, such as age, dependents, financial goals, income range, and existing insurance policies or investments.",
      "Documentation required strictly to process insurance proposals, mutual fund investments, renewals, nominations, KYC verification, or claims.",
    ],
  },
  {
    title: "3. Enquiry Form & Calculators on This Website",
    paragraphs: [
      "Our contact form composes a message directly for WhatsApp so you can send your enquiry straight to Dhairya Vora; submitting the form does not store your details in an analytics or marketing database on this website.",
      "Our SIP, Goal, Lumpsum, Term Life Cover, and Health Cover calculators run locally inside your browser to give illustrative estimates. The numbers you enter into those sliders are not saved or tracked by us.",
    ],
  },
  {
    title: "4. How We Use Information",
    paragraphs: [
      "We use the information you share with us solely to serve you as an advisory and distribution partner, including:",
    ],
    bullets: [
      "Reviewing existing policies or investment portfolios and preparing personalised recommendations.",
      "Facilitating policy issuance, mutual fund transactions, renewals, endorsements, and claim support.",
      "Conducting periodic portfolio checkups, tax-planning reviews, and sharing timely regulatory or servicing reminders.",
      "Meeting compliance and Know Your Customer (KYC) obligations under applicable Indian regulations.",
    ],
  },
  {
    title: "5. Sharing & Disclosure",
    paragraphs: [
      "We do not sell, rent, or trade your personal information to marketers or unrelated third parties.",
      "Information is shared only with your consent and strictly as needed with relevant insurance companies, Asset Management Companies (AMCs), Registrar and Transfer Agents (RTAs), KYC registration agencies, or regulatory and legal authorities where required by law.",
    ],
  },
  {
    title: "6. Data Care & Retention",
    paragraphs: [
      "Access to client records is limited to authorised members of our advisory, operations, back office, and customer service teams who require it to manage your policies, renewals, or claims.",
      "We retain servicing records for as long as your relationship with Insure and Invest continues or as required under statutory and regulatory recordkeeping norms.",
    ],
  },
  {
    title: "7. Third-Party Platforms",
    paragraphs: [
      "This website links to external platforms such as WhatsApp, Google Maps, Google Reviews, YouTube, Instagram, and Facebook. Once you leave our website or message us on WhatsApp, your activity is governed by the privacy policies of those respective services.",
    ],
  },
  {
    title: "8. Your Choices & Policy Updates",
    paragraphs: [
      "You may contact us at any time to update your contact or nominee records, clarify how your details are used, or ask us to remove enquiry details where retention is not legally required.",
      "We may update this Privacy Policy periodically to reflect servicing or regulatory changes; any updates will appear on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-[72px]">
      <section className="border-b border-rule bg-paper-2 py-14 md:py-20">
        <div className="mx-auto max-w-[1000px] px-5 md:px-10">
          <SectionLabel>Privacy &amp; Policy</SectionLabel>
          <h1 className="serif mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.04] tracking-[-0.03em] text-ink">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">
            How Insure and Invest collects, uses, and protects the information
            you share with us across consultations, insurance servicing, and
            investment planning.
          </p>
          <p className="mt-3 text-[13px] font-medium text-navy">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <section className="bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-[1000px] px-5 md:px-10">
          <div className="space-y-10">
            {policySections.map((section) => (
              <article
                key={section.title}
                className="border-b border-rule pb-8 last:border-b-0 last:pb-0"
              >
                <h2 className="serif text-[1.55rem] leading-tight tracking-tight text-ink md:text-[1.75rem]">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-[15.5px] leading-relaxed text-ink/80">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-ink/80">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[8px] border border-rule bg-paper-2 p-6 md:p-8">
            <h2 className="serif text-[1.5rem] leading-tight tracking-tight text-ink">
              Questions or privacy requests?
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
              Speak directly with our founders or visit our office if you would
              like to review, update, or clarify any information held with us.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-rule pt-6 sm:grid-cols-2">
              {contacts.map((person) => (
                <div key={person.name}>
                  <p className="font-medium text-ink">{person.name}</p>
                  <p className="text-[13px] text-muted">{person.role}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-navy">
                    {person.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone}`}
                        className="hover:underline"
                      >
                        +91 {formatPhone(phone)}
                      </a>
                    ))}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-rule pt-5 text-[14px] text-muted">
              <p className="font-medium text-ink">Office address</p>
              <p className="mt-1">
                {officeAddress.line1} {officeAddress.line2}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" variant="primary" arrow>
                Contact us
              </ButtonLink>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-full border border-navy/25 bg-paper px-5 text-[14px] font-medium text-navy transition-colors hover:border-navy"
              >
                Message on WhatsApp
              </a>
              <Link
                href="/"
                className="ml-1 text-[14px] font-medium text-muted hover:text-navy"
              >
                Back to home
              </Link>
            </div>
          </div>

          <p className="mt-8 text-[12.5px] leading-relaxed text-muted">
            Regulatory note: Insurance is the subject matter of solicitation.
            Mutual fund investments are subject to market risks; read all
            scheme-related documents carefully.
          </p>
        </div>
      </section>
    </div>
  );
}
