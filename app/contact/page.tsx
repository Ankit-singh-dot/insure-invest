import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact Us | Insure and Invest",
  description:
    "Speak directly with Dhairya Vora or Chetan Vora, or book a free portfolio review via WhatsApp.",
};

export default function ContactPage() {
  return <Contact />;
}
