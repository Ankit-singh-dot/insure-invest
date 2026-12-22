import type { Metadata } from "next";
import { SipCalculator } from "@/components/sections/sip-calculator";
import { ContactBanner } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Calculators | Insure and Invest",
  description:
    "SIP, Goal Planner, Lumpsum, Health Cover, and Life Cover calculators to test your numbers before you commit.",
};

export default function CalculatorsPage() {
  return (
    <div className="pt-[72px]">
      <SipCalculator />
      <ContactBanner />
    </div>
  );
}
