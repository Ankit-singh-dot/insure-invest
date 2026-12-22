import type { Metadata } from "next";
import { Story } from "@/components/sections/story";
import { Values } from "@/components/sections/values";
import { Team } from "@/components/sections/mission";
import { ContactBanner } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Story, Values & Team | Insure and Invest",
  description:
    "Two generations, one mission since 1999. Meet Chetan Vora, Dhairya Vora, our values, and the team behind every family's plan.",
};

export default function StoryPage() {
  return (
    <div className="pt-[72px]">
      <Story />
      <Values />
      <Team />
      <ContactBanner />
    </div>
  );
}
