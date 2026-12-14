import { Header } from "@/components/header";
import { Hero } from "@/components/sections/hero";
import { About, Marquee } from "@/components/sections/about";
import { Story } from "@/components/sections/story";
import { Values } from "@/components/sections/values";
import { Offers, Services } from "@/components/sections/services";
import { Mission, Recognition, Team } from "@/components/sections/mission";
import { Contact } from "@/components/sections/contact";
import { Journey } from "@/components/sections/journey";
import { Social } from "@/components/sections/social";
import { ContactDock } from "@/components/contact-dock";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Story />
        <Values />
        <Journey />
        <Services />
        <Offers />
        <Mission />
        <Recognition />
        <Team />
        <Social />
        <Contact />
      </main>
      <ContactDock />
    </>
  );
}
