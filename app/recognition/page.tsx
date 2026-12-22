import type { Metadata } from "next";
import { Recognition } from "@/components/sections/mission";
import { Testimonials } from "@/components/sections/testimonials";
import { Social } from "@/components/sections/social";
import { ContactBanner } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Rewards & Recognition | Insure and Invest",
  description:
    "Two decades of recognised performance across India, Sri Lanka, and Thailand, 2× MDRT qualifier, and 4.9★ Google reviews from clients.",
};

export default function RecognitionPage() {
  return (
    <div className="pt-[72px]">
      <Recognition />
      <Testimonials />
      <Social />
      <ContactBanner />
    </div>
  );
}
