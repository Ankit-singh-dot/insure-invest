"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { nav, socials } from "@/lib/content";
import { SocialIcon } from "@/components/ui/social-icons";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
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
            ? "border-b border-rule bg-paper/90 backdrop-blur-md"
            : "border-b border-rule/60 bg-paper/75 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-10">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="Insure and Invest, home"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/brand/shield.png"
              alt=""
              width={28}
              height={30}
              className="h-[30px] w-auto"
            />
            <span className="serif text-[21px] leading-none tracking-tight text-ink">
              Insure <span className="italic text-navy">and</span> Invest
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors",
                        active
                          ? "bg-navy-soft text-navy"
                          : "text-ink/75 hover:bg-navy-soft/50 hover:text-navy",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={buttonClass("primary", "sm", "hidden md:inline-flex")}
            >
              Free portfolio review
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-rule text-ink lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="h-[2px] origin-left bg-navy"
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
            data-lenis-prevent
            className="max-h-[calc(100svh-72px)] overflow-y-auto overscroll-contain border-b border-rule bg-paper px-5 pb-8 pt-4 lg:hidden"
          >
            <ul className="divide-y divide-rule border-y border-rule">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="serif text-[clamp(1.5rem,7vw,1.875rem)] text-ink">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={buttonClass("primary", "lg", "mt-6 w-full")}
            >
              Book a free portfolio review
            </Link>
            <ul className="mt-6 flex items-center justify-center gap-2">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-rule text-ink/80 transition-colors hover:bg-navy hover:text-white"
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
