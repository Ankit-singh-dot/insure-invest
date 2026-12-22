import type { Metadata } from "next";
import { InsuranceSolutions, Offers, Services } from "@/components/sections/services";
import { ContactBanner } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Insurance & Services | Insure and Invest",
  description:
    "Health insurance, super top-up cover, term & life insurance, portfolio review, and tax planning tailored for your family.",
};

export default function ServicesPage() {
  return (
    <div className="pt-[72px]">
      <InsuranceSolutions />
      <Services />
      <Offers />
      <ContactBanner />
    </div>
  );
}
