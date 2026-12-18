import { Hero } from "@/components/sections/hero";
import { About, Marquee } from "@/components/sections/about";
import { HomeOfferings } from "@/components/sections/services";
import { SipCalculator } from "@/components/sections/sip-calculator";
import { Journey } from "@/components/sections/journey";
import { Social } from "@/components/sections/social";
import { Testimonials } from "@/components/sections/testimonials";
import { ContactBanner } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <HomeOfferings />
      <SipCalculator />
      <Journey />
      <Social />
      <Testimonials />
      <ContactBanner />
    </>
  );
}
