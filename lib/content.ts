// All copy here is taken from the "Insure and Invest company introduction" deck.

export const nav = [
  { label: "About", href: "#about" },
  { label: "Story", href: "#story" },
  { label: "Services", href: "#services" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 26, suffix: "+", label: "Years in the business" },
  { value: 30, prefix: "₹", suffix: " Cr+", label: "Assets under management" },
  { value: 2, prefix: "₹", suffix: " Cr+", label: "Insurance book" },
  { value: 350, suffix: "+", label: "Happy families" },
];

export const values = [
  {
    title: "Accessible",
    body: "We want to create a world where financial security is easy and accessible for everyone.",
  },
  {
    title: "Transparent",
    body: "Our vision is to change the way people look at financial planning: less complicated, more transparent.",
  },
  {
    title: "Understood",
    body: "We're building a future where people don't just buy insurance or invest blindly, but understand how it works for them.",
  },
  {
    title: "Informed",
    body: "By focusing on transparency and education, we empower people to make smart, informed financial decisions.",
  },
];

export const services = [
  {
    title: "Financial planning, explained",
    body: "Educate the need to undertake financial planning.",
  },
  {
    title: "Clarity on your goals",
    body: "Assist in understanding financial goals.",
  },
  {
    title: "Risk profiling",
    body: "Help to evaluate your financial risk profile.",
  },
  {
    title: "Scheme selection",
    body: "Assist in the selection and understanding of schemes.",
  },
  {
    title: "Execution & operations",
    body: "Support in execution and day-to-day operations.",
  },
  {
    title: "Financial concepts",
    body: "Help to understand financial concepts.",
  },
  {
    title: "Regular updates",
    body: "Share regular information updates about current affairs.",
  },
  {
    title: "Review & rebalancing",
    body: "Support with portfolio review and rebalancing.",
  },
];

export const offers = [
  "Free Portfolio Review",
  "Educational workshops and webinars",
  "Personalized Financial Planning",
  "Annual Financial checkups",
  "Tax Planning and Strategy",
  "Insurance Planning",
];

export const mission = [
  "We make insurance and investment decisions simple and stress-free for our clients.",
  "Our goal is to provide personalized financial solutions that fit each client's needs, goals and risk appetite.",
  "We are committed to helping 300+ clients secure their future and grow their wealth with confidence.",
  "By 2027, we aim to serve 1000+ clients, making insurance and investment planning seamless and hassle-free.",
];

export const awards = [
  {
    year: "2004",
    title: "Zonal Manager Champion",
    detail: "Awarded by LIC",
    place: "India",
  },
  {
    year: "2010",
    title: "Excellent performance",
    detail: "Regional Conference",
    place: "Goa",
  },
  {
    year: "2010",
    title: "MDRT qualifier",
    detail: "Million Dollar Round Table",
    place: "",
  },
  {
    year: "2011",
    title: "Outstanding performance",
    detail: "International Health Conference",
    place: "Bangkok",
  },
  {
    year: "2017",
    title: "Outstanding performance",
    detail: "Health Insurance Contest",
    place: "Sri Lanka",
  },
  {
    year: "2017",
    title: "MDRT qualifier",
    detail: "Million Dollar Round Table",
    place: "",
  },
  {
    year: "2018",
    title: "Certificate of Achievement",
    detail: "General Insurance Business",
    place: "Thailand",
  },
  {
    year: "2019",
    title: "Certificate of Excellence",
    detail: "General Insurance Health Business",
    place: "",
  },
  {
    year: "2025",
    title: "Outstanding performance",
    detail: "Health Insurance Contest",
    place: "Bangkok",
  },
];

export const team = [
  {
    role: "Relationship Manager",
    body: "Your first point of contact, who knows your goals and your family.",
  },
  {
    role: "Back Office Executive",
    body: "Paperwork, documentation and records, handled correctly.",
  },
  {
    role: "Operations Management",
    body: "Transactions, renewals and claims processed on time.",
  },
  {
    role: "Customer Service Department",
    body: "Questions answered, whenever you need us.",
  },
];

export const contacts = [
  {
    name: "Dhairya Vora",
    role: "Co-Founder & Business Head",
    phones: ["9619066722", "8779385516"],
  },
  {
    name: "Chetan Vora",
    role: "Founder & CEO",
    phones: ["9820595586", "9082234635"],
  },
];

export const links = {
  website: "https://www.insureandinvest.in/",
  youtube: "https://youtube.com/@insureinvest4461",
  instagram: "https://www.instagram.com/insureandinvest5",
  facebook: "https://www.facebook.com/share/19y4CXfGvh/",
  reviews: "http://bit.ly/4jPe9fL",
  whatsapp: "https://wa.me/919619066722",
};

export type SocialKey = "instagram" | "youtube" | "facebook" | "website";

export const socials: {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  blurb: string;
}[] = [
  {
    key: "instagram",
    label: "Instagram",
    handle: "@insureandinvest5",
    href: links.instagram,
    blurb: "Bite-sized money lessons, reels and client moments.",
  },
  {
    key: "youtube",
    label: "YouTube",
    handle: "@insureinvest4461",
    href: links.youtube,
    blurb: "Plain-language explainers on insurance, mutual funds and tax.",
  },
  {
    key: "facebook",
    label: "Facebook",
    handle: "Insure & Invest",
    href: links.facebook,
    blurb: "Updates, workshops and webinars for our community.",
  },
  {
    key: "website",
    label: "Website",
    handle: "insureandinvest.in",
    href: links.website,
    blurb: "Everything about us, in one place.",
  },
];

export const journey = [
  {
    step: "Protect",
    title: "First, a safety net.",
    body: "Health, life and general insurance chosen for your family, so one bad day never undoes years of work.",
    image: "/images/web/protect.jpg",
    alt: "Many hands stacked together",
  },
  {
    step: "Save",
    title: "Then, a habit.",
    body: "Small, regular amounts set aside with purpose, each tied to a goal you can name.",
    image: "/images/web/save.jpg",
    alt: "Rolled rupee notes of different values",
  },
  {
    step: "Grow",
    title: "Patience, compounding.",
    body: "Schemes selected for your risk profile, reviewed and rebalanced as life changes.",
    image: "/images/web/grow.jpg",
    alt: "A row of flowers, each taller than the last",
  },
  {
    step: "Plan",
    title: "Taxes, handled early.",
    body: "Tax planning and annual check-ups, so March is never a scramble.",
    image: "/images/web/plan.jpg",
    alt: "A hand-drawn rising graph with a pen and ruler",
  },
  {
    step: "Freedom",
    title: "And one day, the choice to stop.",
    body: "Financial freedom and, if you want it, an early retirement. The reason we started.",
    image: "/images/web/freedom.jpg",
    alt: "Desert buttes at sunset under an open sky",
  },
];

export const formatPhone = (p: string) => `${p.slice(0, 5)} ${p.slice(5)}`;
