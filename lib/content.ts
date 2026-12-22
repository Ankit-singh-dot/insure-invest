// All copy here is taken from the "Insure and Invest company introduction" deck.

export const nav = [
  { label: "Home", href: "/" },
  { label: "Story & Values", href: "/story" },
  { label: "Services", href: "/services" },
  { label: "Calculators", href: "/calculators" },
  { label: "Recognition", href: "/recognition" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 28, suffix: "+", label: "Years in the business" },
  { value: 30, prefix: "₹", suffix: " Cr+", label: "Assets under management" },
  { value: 2, prefix: "₹", suffix: " Cr+", label: "Insurance book" },
  { value: 350, suffix: "+", label: "Happy families" },
];

export const values = [
  {
    title: "Accessible",
    body: "We want to create a world where financial security is easy and accessible for everyone.",
    image: "/images/lively/offer-workshop.jpg",
    alt: "Friendly interactive financial literacy workshop with smiling Indian families",
  },
  {
    title: "Transparent",
    body: "Our vision is to change the way people look at financial planning: less complicated, more transparent.",
    image: "/images/lively/service-schemes-growth.jpg",
    alt: "Advisor and client smiling over clear charts on a tablet",
  },
  {
    title: "Understood",
    body: "We're building a future where people don't just buy insurance or invest blindly, but understand how it works for them.",
    image: "/images/lively/indian-contact-chai.jpg",
    alt: "Advisor walking an Indian couple through their options over chai",
  },
  {
    title: "Informed",
    body: "By focusing on transparency and education, we empower people to make smart, informed financial decisions.",
    image: "/images/lively/indian-morning-clarity.jpg",
    alt: "Sunlit desk with chai, notebook, and portfolio charts on a tablet",
  },
];

export type ServiceCategory = "all" | "protection" | "foundation" | "growth" | "care";

export const services: {
  title: string;
  body: string;
  category: Exclude<ServiceCategory, "all">;
  image: string;
  alt: string;
}[] = [
    {
      title: "Health & Mediclaim Insurance",
      body: "Family floater, senior citizen plans, and super top-up cover chosen without hidden room-rent or co-pay traps.",
      category: "protection",
      image: "/images/lively/journey-protect.jpg",
      alt: "Indian parents lifting their happy young daughter outdoors",
    },
    {
      title: "Term & Life Insurance",
      body: "Pure term protection and life policies sized around your family's income, loans, and long-term goals.",
      category: "protection",
      image: "/images/lively/insurance-term-shield.jpg",
      alt: "Father guiding his laughing young son on a bicycle along a leafy path",
    },
    {
      title: "Personal Accident & Critical Illness",
      body: "Lump-sum income and recovery protection against major critical illnesses or accidental disability.",
      category: "protection",
      image: "/images/lively/indian-critical-accident.jpg",
      alt: "Smiling Indian couple reviewing protection documents with an advisor at home",
    },
    {
      title: "Financial planning, explained",
      body: "Educate the need to undertake financial planning.",
      category: "foundation",
      image: "/images/lively/offer-workshop.jpg",
      alt: "Financial education workshop in a bright room",
    },
    {
      title: "Clarity on your goals",
      body: "Assist in understanding financial goals.",
      category: "foundation",
      image: "/images/lively/indian-couple-goals.jpg",
      alt: "Smiling young Indian couple planning home and life goals on a sunny balcony",
    },
    {
      title: "Risk profiling",
      body: "Help to evaluate your financial risk profile.",
      category: "foundation",
      image: "/images/web/coin-five.jpg",
      alt: "Indian five rupee coin balancing on currency notes",
    },
    {
      title: "Scheme selection",
      body: "Assist in the selection and understanding of schemes.",
      category: "growth",
      image: "/images/lively/service-schemes-growth.jpg",
      alt: "Advisor and client comparing schemes on a tablet",
    },
    {
      title: "Execution, renewals & claims",
      body: "Support in day-to-day operations, policy renewals, and claims processing.",
      category: "care",
      image: "/images/lively/indian-claims-team.jpg",
      alt: "Indian advisory and claims team assisting a client at a sunlit desk",
    },
    {
      title: "Financial concepts",
      body: "Help to understand financial concepts.",
      category: "foundation",
      image: "/images/lively/values-joyful-friends.jpg",
      alt: "Indian friends smiling together over coffee outdoors",
    },
    {
      title: "Regular updates",
      body: "Share regular information updates about current affairs.",
      category: "care",
      image: "/images/lively/indian-morning-clarity.jpg",
      alt: "Morning chai beside a notebook and tablet showing market trends",
    },
    {
      title: "Review & rebalancing",
      body: "Support with portfolio review and rebalancing.",
      category: "growth",
      image: "/images/lively/offer-portfolio-review.jpg",
      alt: "Portfolio review workspace with laptop and coffee cups",
    },
  ];

export const insurancePillars = [
  {
    title: "Health & Family Floater",
    subtitle: "Hospitalisation cover without fine-print surprises",
    body: "Cashless health plans for individuals, young families, and senior parents — vetted for room-rent limits, waiting periods, and restoration benefits.",
    image: "/images/lively/indian-health-doctor.jpg",
    alt: "Friendly Indian family doctor smiling with a young Indian family in a bright clinic",
    href: "/calculators?tab=health",
    cta: "Check health cover",
  },
  {
    title: "Super Top-Up Policies",
    subtitle: "High medical cover at a fraction of base cost",
    body: "Upgrade a ₹5 L corporate or personal policy to ₹50 L–₹1 CR+ protection so one major hospital bill never forces you to break your investments.",
    image: "/images/lively/indian-senior-parents.jpg",
    alt: "Indian couple walking and laughing in a sunlit park with their senior parents",
    href: "/calculators?tab=health",
    cta: "Estimate top-up",
  },
  {
    title: "Term & Life Insurance",
    subtitle: "Your family's lifestyle and dreams, secured",
    body: "Pure term life cover sized around your income, home loan, and children's milestones — reviewed honestly so you are neither under-insured nor over-insured.",
    image: "/images/lively/insurance-term-shield.jpg",
    alt: "Father guiding his laughing young son on a bicycle along a leafy path",
    href: "/calculators?tab=cover",
    cta: "Check life cover",
  },
  {
    title: "Personal Accident & Critical Illness",
    subtitle: "Lump-sum income & recovery protection",
    body: "Covers sudden loss of income, medical recovery costs, and family expenses from serious critical illnesses or accidental disability.",
    image: "/images/lively/indian-critical-accident.jpg",
    alt: "Smiling Indian couple reviewing protection documents with an advisor at home",
    href: "/contact",
    cta: "Review cover",
  },
  {
    title: "General Insurance & Claims Care",
    subtitle: "Motor, travel, home cover & hands-on claim support",
    body: "Comprehensive general insurance plus our operations team helping you track renewals, paperwork, and claims whenever your family needs support.",
    image: "/images/lively/indian-claims-team.jpg",
    alt: "Indian advisory and operations team helping a client with policy renewals and claims",
    href: "/contact",
    cta: "Talk to our team",
  },
];

export const offers = [
  "Free Portfolio Review",
  "Insurance Planning",
  "Personalized Financial Planning",
  "Annual Financial checkups",
  "Tax Planning and Strategy",
  "Educational workshops and webinars",
];

export const offerDetails = [
  {
    title: "Insurance Planning",
    blurb: "Health, life and general cover chosen to genuinely protect your family.",
    image: "/images/lively/hero-family-home.jpg",
    alt: "Multi-generational Indian family smiling together at home",
    href: "/services#insurance",
  },
  {
    title: "Personalized Financial Planning",
    blurb: "Tailored roadmaps shaped around your family's goals and risk appetite.",
    image: "/images/lively/indian-couple-goals.jpg",
    alt: "Smiling Indian couple planning personal goals on a sunlit balcony",
    href: "/calculators?tab=goal",
  },
  {
    title: "Annual Financial checkups",
    blurb: "Yearly reviews to keep allocations healthy as your life evolves.",
    image: "/images/lively/journey-save.jpg",
    alt: "Sunlit desk with savings notebook, rupee notes, and a cup of chai",
    href: "/services#offers",
  },
  {
    title: "Tax Planning and Strategy",
    blurb: "Structured early so March is calm, organised and predictable.",
    image: "/images/lively/offer-tax-strategy.jpg",
    alt: "Smiling Indian client organizing tax documents in morning sunlight",
    href: "/services#offers",
  },
  {
    title: "Educational workshops and webinars",
    blurb: "Plain-language sessions that make saving, investing and protection click.",
    image: "/images/lively/offer-workshop.jpg",
    alt: "Interactive financial literacy workshop with smiling Indian participants",
    href: "/recognition#follow",
  },
];

export const mission = [
  "We make insurance and investment decisions simple and stress-free for our clients.",
  "Our goal is to provide personalized financial solutions that fit each client's needs, goals and risk appetite.",
  "We are committed to helping 350+ clients secure their future and grow their wealth with confidence.",
  "By 2030, we aim to serve 1000+ clients, making insurance and investment planning seamless and hassle-free.",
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
    name: "Chetan Vora",
    role: "Founder & CEO",
    phones: ["9820595586", "9082234635"],
  },
  {
    name: "Dhairya Vora",
    role: "Co-Founder & Business Head",
    phones: ["9619066722", "8779385516"],
  },
];

export const links = {
  website: "https://www.insureandinvest.in/",
  youtube: "https://youtube.com/@insureinvest4461",
  instagram: "https://www.instagram.com/insureandinvest5",
  facebook: "https://www.facebook.com/share/19y4CXfGvh/",
  reviews: "https://share.google/YhnI7MKZGaKVk1veB",
  maps: "https://share.google/YhnI7MKZGaKVk1veB",
  whatsapp: "https://wa.me/919619066722",
};

export const officeAddress = {
  line1: "Shop No. 5, Royal Mangal Building, NP Thakkar Rd,",
  line2: "Navpada, Vile Parle East, Mumbai, Maharashtra 400057",
};

export const googleRating = {
  score: "4.9",
  count: 8,
  url: "https://share.google/YhnI7MKZGaKVk1veB",
};

export const testimonials = [
  {
    name: "Jignesh Soni",
    meta: "Google Review",
    quote:
      "I have been investing with Insure & Invest since the time of their inception and time I have started in MF, other Financial products. It's been more than a decade of working relationship and is being growing as time pass. A very good, reliable & hassle-free services and professional with good work ethics.",
    url: "https://www.google.com/maps/contrib/107400115026412028135/reviews?hl=en-GB",
  },
  {
    name: "Mansi Shah",
    meta: "Google Review",
    quote:
      "I have been investing my money with them since the time i have started building my capital, it has always been a hassle free service! All queries addressed from time to time and financial planning advices given.",
    url: "https://www.google.com/maps/contrib/100865767024792673020/reviews?hl=en-GB",
  },
  {
    name: "Saurabh Parekh",
    meta: "Local Guide · Google Review",
    quote:
      "I have been investing with them since 1 and half years now, my experience has been amazing and I have got good returns through them.",
    url: "https://www.google.com/maps/contrib/118163253075994921889/reviews?hl=en-GB",
  },
  {
    name: "Pooja Dedhia",
    meta: "Google Review",
    quote:
      "I have been investing with insure and invest since 1 and half years now, my experience has been good, got a lot of knowledge and good guidance.",
    url: "https://www.google.com/maps/contrib/117692363060074643658/reviews?hl=en-GB",
  },
  {
    name: "Himesh Mankad",
    meta: "Google Review",
    quote:
      "Prompt Service, Best Advices, Friendly Advisors led to solid return on investment for me. Strongly recommended.",
    url: "https://www.google.com/maps/contrib/118420798099831846905/reviews?hl=en-GB",
  },
  {
    name: "Manasvi Bansal",
    meta: "Google Review",
    quote:
      "Great services, always available to help you out and plan your finances! Must contact them for reliable financial advices!",
    url: "https://www.google.com/maps/contrib/105760099588510814366/reviews?hl=en-GB",
  },
  {
    name: "Chidanand Patil",
    meta: "Google Review",
    quote:
      "Service is really good. They give us a good knowledge about market, mutual fund and Insurance. Staff is very well knowledgeable and helpful.",
    url: "https://www.google.com/maps/contrib/113002621807316659651/reviews?hl=en-GB",
  },
  {
    name: "Jash Parmar",
    meta: "Google Review",
    quote:
      "I have been investing with them since 2 and half years now, my experience has been good and I have got good returns through them.",
    url: "https://www.google.com/maps/contrib/113474408508896064442/reviews?hl=en-GB",
  },
];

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
      handle: "Insure and Invest",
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
    image: "/images/lively/journey-protect.jpg",
    alt: "Smiling Indian parents lifting their young daughter outdoors in golden sunlight",
  },
  {
    step: "Save",
    title: "Then, a habit.",
    body: "Small, regular amounts set aside with purpose, each tied to a goal you can name.",
    image: "/images/lively/journey-save.jpg",
    alt: "Hands placing Indian rupee notes and coins beside a linen notebook and cup of chai",
  },
  {
    step: "Grow",
    title: "Patience, compounding.",
    body: "Schemes selected for your risk profile, reviewed and rebalanced as life changes.",
    image: "/images/lively/journey-grow.jpg",
    alt: "Lush green plants and young shoots bathed in warm golden-hour sunlight",
  },
  {
    step: "Plan",
    title: "Taxes, handled early.",
    body: "Tax planning and annual check-ups, so March is never a scramble.",
    image: "/images/lively/journey-plan.jpg",
    alt: "Smiling financial planner walking a client through a clear roadmap on a tablet",
  },
  {
    step: "Freedom",
    title: "And one day, the choice to stop.",
    body: "Financial freedom and, if you want it, an early retirement. The reason we started.",
    image: "/images/lively/journey-freedom.jpg",
    alt: "Happy Indian couple enjoying morning tea on a sunny veranda overlooking palm trees",
  },
];

export const youtubeVideos = [
  {
    id: "K_ALbZZ6mQg",
    title: "Term Insurance Simplified",
    topic: "Protection basics",
    thumbnail: "/images/social/yt-K_ALbZZ6mQg.jpg",
    url: "https://www.youtube.com/watch?v=K_ALbZZ6mQg",
  },
  {
    id: "6KVqeM8vAMU",
    title: "Guaranteed Return Plans",
    topic: "Savings & income",
    thumbnail: "/images/social/yt-6KVqeM8vAMU.jpg",
    url: "https://www.youtube.com/watch?v=6KVqeM8vAMU",
  },
  {
    id: "SX_pJL1Fb1Q",
    title: "Importance of Super Top-Up Policy",
    topic: "Health cover",
    thumbnail: "/images/social/yt-SX_pJL1Fb1Q.jpg",
    url: "https://www.youtube.com/watch?v=SX_pJL1Fb1Q",
  },
  {
    id: "EXkPQ_C7hs4",
    title: "Special Health Insurance Plans",
    topic: "Family health",
    thumbnail: "/images/social/yt-EXkPQ_C7hs4.jpg",
    url: "https://www.youtube.com/watch?v=EXkPQ_C7hs4",
  },
];

export const instagramPosts = [
  {
    src: "/images/social/ig-1.jpg",
    title: "Go for your SIP today",
    alt: "Go for your SIP today and stay on track to achieve your financial goals",
  },
  {
    src: "/images/social/ig-2.jpg",
    title: "Same SIP. Same goal. Different start.",
    alt: "Comparison showing starting a SIP at age 25 vs age 35",
  },
  {
    src: "/images/social/ig-3.jpg",
    title: "Your health policy may pay less than you think",
    alt: "Health insurance fine print: 3 clauses to check before you claim",
  },
  {
    src: "/images/social/ig-4.jpg",
    title: "Mutual Funds kaam karte hain",
    alt: "Classic movie meme on how Mutual Funds work quietly in the background",
  },
  {
    src: "/images/social/ig-5.jpg",
    title: "Inflation Check: ₹1 lakh today vs 10 years",
    alt: "Inflation check showing ₹1,00,000 buying power in 10 years at 6% inflation",
  },
  {
    src: "/images/social/ig-6.jpg",
    title: "Parents on pension? Life certificate reminder",
    alt: "Gentle reminder on 3 easy ways to submit pension life certificate by 30 November",
  },
];

export const formatPhone = (p: string) => `${p.slice(0, 5)} ${p.slice(5)}`;
