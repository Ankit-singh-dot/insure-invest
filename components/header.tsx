"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { nav, socials } from "@/lib/content";
import { SocialIcon } from "@/components/ui/social-icons";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-rule bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5"
            aria-label="Insure & Invest, home"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/brand/shield.png"
              alt=""
              width={28}
              height={30}
              className="h-[30px] w-auto"
            />
            <span className="serif text-[21px] leading-none tracking-tight">
              Insure <span className="italic text-navy">&amp;</span> Invest
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-full px-3.5 py-2 text-[13.5px] text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className={buttonClass("primary", "sm", "hidden sm:inline-flex")}
            >
              Free portfolio review
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-rule lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="h-px origin-left bg-navy"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-rule bg-paper px-5 pb-8 pt-4 lg:hidden"
          >
            <ul className="divide-y divide-rule border-y border-rule">
              {nav.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="serif text-3xl">{item.label}</span>
                    <span className="font-mono text-xs text-muted">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className={buttonClass("primary", "lg", "mt-6 w-full")}
            >
              Book a free portfolio review
            </a>
            <ul className="mt-6 flex items-center justify-center gap-2">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-rule text-ink/80 transition-colors hover:bg-ink hover:text-paper"
                  >
                    <SocialIcon name={s.key} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
