"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Phone } from "lucide-react";
import { contacts, links } from "@/lib/content";
import { WhatsappIcon } from "@/components/ui/social-icons";

/**
 * A small floating dock with WhatsApp and a call button. It appears once the
 * hero is scrolled past and hides again over the contact section, where the
 * same actions are already on screen.
 */
export function ContactDock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.8;
      const atContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.6
        : false;
      setShow(past && !atContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const message = encodeURIComponent(
    "Hello Insure & Invest, I'd like to book a free portfolio review.",
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper/90 p-1.5 shadow-[0_12px_40px_-12px_rgb(11_26_44/0.35)] backdrop-blur-md md:right-8 md:bottom-8"
        >
          <a
            href={`tel:+91${contacts[0].phones[0]}`}
            aria-label={`Call ${contacts[0].name}`}
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
          >
            <Phone className="size-[18px]" aria-hidden />
          </a>
          <a
            href={`${links.whatsapp}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f9d55] pl-3.5 pr-4 text-[14px] font-medium text-white transition-colors hover:bg-[#178246]"
          >
            <WhatsappIcon className="size-5" />
            <span>Chat with us</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
