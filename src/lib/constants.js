import { useMemo } from "react";

export const INSTAGRAM_URL = "https://www.instagram.com/shivansh.js/";

export const SECTIONS = {
  hero: "home",
  services: "services",
  howItWorks: "how-it-works",
  proof: "proof",
  why: "why-nexora",
  results: "results",
  packages: "packages",
  faq: "faq",
};

export const SERVICES = [
  {
    tag: "[ WEB ]",
    title: "Website Development",
    description:
      "Conversion-first websites that look custom-built — because they are. No drag-and-drop templates, no generic AI output.",
    icon: "code",
    color: "#5C8AC4",
  },
  {
    tag: "[ SAAS ]",
    title: "SaaS Product Development",
    description:
      "From idea to working product. We design and build custom software for businesses that have outgrown spreadsheets and off-the-shelf tools.",
    icon: "layers",
    color: "#C8793C",
  },
  {
    tag: "[ AI AGENT ]",
    title: "WhatsApp AI Agent",
    description:
      "An AI front desk that replies instantly, qualifies leads, and books appointments on WhatsApp — 24/7, even when you're offline.",
    icon: "message-circle",
    color: "#5C8AC4",
  },
  {
    tag: "[ VOICE AI ]",
    title: "AI Voice Agent",
    description:
      "AI that answers your business calls, handles common questions, and routes hot leads to your team — so no call goes unanswered.",
    icon: "phone",
    color: "#C8793C",
  },
  {
    tag: "[ ADS ]",
    title: "Meta Ads Management",
    description:
      "Facebook & Instagram campaigns built to fill your pipeline, not just rack up impressions.",
    icon: "target",
    color: "#5C8AC4",
  },
];

export const PACKAGES = [
  {
    id: "foundation",
    name: "Foundation",
    tagline: "The core growth stack",
    priceAmount: "₹20,000",
    priceUnit: "Setup Fee",
    priceSub: "₹8,000/month",
    priceLabel: "Perfect for businesses getting started with automation.",
    features: [
      "Meta Ads Management (Facebook & Instagram)",
      "Custom Website Development",
      "WhatsApp AI Agent",
    ],
    cta: "Get Started",
    icon: "rocket",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Full-funnel automation",
    priceAmount: "₹40,000",
    priceUnit: "Setup Fee",
    priceSub: "₹10,000/month",
    priceLabel: "Complete lead generation and automation system.",
    features: [
      "Everything in Foundation",
      "AI Voice Agent for Business",
      "AI syncs all website data and feeds it to the WhatsApp agent & AI voice agent",
    ],
    cta: "Get Started",
    icon: "trending-up",
    popular: true,
  },
  {
    id: "custom",
    name: "Custom Build",
    tagline: "Not a bundle — a bespoke product built around your business.",
    priceAmount: "₹75,000",
    priceUnit: "Setup Fee",
    pricePrefix: "Starting at",
    priceSub: "Custom Monthly Support",
    priceLabel: "Tailored SaaS, CRM, and AI systems built for your business.",
    features: [
      "A custom SaaS application designed and built specifically for your business.",
    ],
    cta: "Discuss Your Project",
    icon: "boxes",
    popular: false,
    isCustom: true,
  },
];

export const SERVICE_OPTIONS = [
  "Website",
  "SaaS Product",
  "WhatsApp AI Agent",
  "Voice AI Agent",
  "Meta Ads",
];

export const PACKAGE_SERVICE_MAP = {
  foundation: ["Website", "WhatsApp AI Agent", "Meta Ads"],
  growth: ["Website", "WhatsApp AI Agent", "Voice AI Agent", "Meta Ads"],
  custom: ["SaaS Product"],
};

export const FAQ_ITEMS = [
  {
    q: "Do I need all the services, or can I start with just one?",
    a: "Yes — most clients start with one service and add others once it's working. Nothing here requires bundling. If you just need a website, or just an AI agent, we'll start there.",
  },
  {
    q: "Can the AI agent work in Hindi or Hinglish?",
    a: "Yes. The WhatsApp AI Agent is built to handle Hindi, Hinglish, and English naturally — it matches how your customers actually message, not just textbook language.",
  },
  {
    q: "Do you only work with real estate businesses?",
    a: "We're currently specializing in real estate, but we work with other service businesses too. If your business relies on inquiries, follow-ups, and conversions, the systems we build apply directly.",
  },
  {
    q: "Who owns the website and code once it's built?",
    a: "You do. Once a project is complete and paid for, the website and all custom code are yours. We don't hold your business hostage behind a platform we control.",
  },
  {
    q: "How long does a typical build take?",
    a: "It depends on scope — a website is faster than a full SaaS product. We'll give you a real timeline on the strategy call rather than a generic promise. Message us on WhatsApp for an estimate specific to your project.",
  },
  {
    q: "Can you manage ads if there's already an existing website?",
    a: "Absolutely. We can run Meta Ads pointing to your current site, and if the site isn't converting well, we'll flag that honestly rather than just spending your budget into a leaky funnel.",
  },
  {
    q: "Is there support after launch?",
    a: "Yes. Launch isn't the end — we monitor, maintain, and optimize everything we build. Ongoing support is part of how we work, not an upsell.",
  },
];

export const useReducedMotion = () => {
  return useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );
};
