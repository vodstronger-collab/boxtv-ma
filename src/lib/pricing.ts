export type PricingPlan = {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  badge?: string;
  featured?: boolean;
  features: string[];
  whatsappMessage: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "pro",
    name: "Pack Pro",
    price: 300,
    currency: "dhs",
    period: "/an",
    features: [
      "HD & FHD",
      "+90 000 films",
      "+50 000 séries",
      "1 appareil",
      "App PRO incluse",
    ],
    whatsappMessage:
      "Bonjour Boxtv.ma, je souhaite commander le Pack Pro (300 dhs/an).",
  },
  {
    id: "ultra",
    name: "Expérience Ultra",
    price: 450,
    currency: "dhs",
    period: "/an",
    badge: "Populaire",
    featured: true,
    features: [
      "HD / FHD / 4K",
      "+90 000 films",
      "+50 000 séries",
      "2 appareils (non simultanés)",
      "App PRO incluse",
      "Support prioritaire",
    ],
    whatsappMessage:
      "Bonjour Boxtv.ma, je souhaite commander Expérience Ultra (450 dhs/an).",
  },
  {
    id: "vip",
    name: "Exclusif Suprême VIP",
    price: 600,
    currency: "dhs",
    period: "/an",
    badge: "VIP",
    features: [
      "4K UHD",
      "VPS dédié",
      "+180 000 films & séries",
      "3 appareils (non simultanés)",
      "App PRO incluse",
      "Support VIP 24/7",
    ],
    whatsappMessage:
      "Bonjour Boxtv.ma, je souhaite commander Exclusif Suprême VIP (600 dhs/an).",
  },
];

export const compareRows = [
  { label: "Qualité max", pro: "FHD", ultra: "4K", vip: "4K UHD" },
  { label: "Appareils", pro: "1", ultra: "2*", vip: "3*" },
  { label: "Films VOD", pro: "+90k", ultra: "+90k", vip: "+180k" },
  { label: "VPS", pro: "—", ultra: "Standard", vip: "Dédié" },
  { label: "Support", pro: "WhatsApp", ultra: "Prioritaire", vip: "VIP 24/7" },
];
