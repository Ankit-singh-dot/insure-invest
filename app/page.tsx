import { Hero } from "@/components/sections/hero";
import { About, Marquee } from "@/components/sections/about";
import { HomeOfferings, InsuranceSolutions } from "@/components/sections/services";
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
      <InsuranceSolutions />
      <HomeOfferings />
      <Journey />
      <Social />
      <Testimonials />
      <ContactBanner />
    </>
  );
}
