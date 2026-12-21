import { Hero } from "@/components/sections/hero";
import { About, Marquee } from "@/components/sections/about";
import { HomeOfferings } from "@/components/sections/services";
import { Journey } from "@/components/sections/journey";
import { Testimonials } from "@/components/sections/testimonials";
import { ContactBanner } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <HomeOfferings />
      <Journey />
      <Testimonials />
      <ContactBanner />
    </>
  );
}
