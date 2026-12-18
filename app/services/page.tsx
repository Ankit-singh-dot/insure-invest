import type { Metadata } from "next";
import { Offers, Services } from "@/components/sections/services";
import { SipCalculator } from "@/components/sections/sip-calculator";
import { ContactBanner } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Services, Offers & Calculators | Insure & Invest",
  description:
    "Financial planning, SIP & goal calculators, portfolio review, tax planning, and insurance planning tailored for your family.",
};

export default function ServicesPage() {
  return (
    <div className="pt-[72px]">
      <Services />
      <Offers />
      <SipCalculator />
      <ContactBanner />
    </div>
  );
}
