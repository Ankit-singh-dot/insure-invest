import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Header } from "@/components/header";
import { Footer } from "@/components/sections/contact";
import { ContactDock } from "@/components/contact-dock";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Insure & Invest | Better Life. Better Returns.",
  description:
    "Since 1999, Insure and Invest has helped families make insurance and investment decisions that are simple, transparent and stress-free. Over 350 families and ₹30 Cr+ in assets under management.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <ContactDock />
        </SmoothScroll>
      </body>
    </html>
  );
}
