"use client";

import { Accordion } from "./ui/Accordion";
import { faqItems } from "@/lib/faq";
import { useI18n } from "@/lib/i18n/LanguageProvider";

const faqEn = [
  {
    question: "Does Boxtv.ma offer a free trial?",
    answer:
      "No. Boxtv.ma does not offer a free trial. You get a satisfied-or-refunded guarantee within 45 days, with servers guaranteed for the full subscription period.",
  },
  {
    question: "Which devices can I use with Boxtv.ma?",
    answer:
      "Smart TV (Samsung, LG, Android TV), Android, Firestick, Apple, MAG, PC and smartphones. Activation takes a few minutes via WhatsApp.",
  },
  {
    question: "Can devices be used simultaneously?",
    answer:
      "Depending on your plan: Pro Pack (1 device), Ultra (2 non-simultaneous devices), VIP (3 non-simultaneous devices).",
  },
  {
    question: "What is Nino Player and why do you recommend it?",
    answer:
      "Nino Player is an IPTV app optimized for stability and 4K. Our install guide covers Smart TV, Android and Firestick step by step.",
  },
  {
    question: "What internet speed for stable 4K?",
    answer:
      "We recommend at least 25 Mbps stable for 4K. For FHD, 10–15 Mbps is usually enough. Fiber improves the Anti-freeze experience.",
  },
  {
    question: "How does the 45-day guarantee work?",
    answer:
      "If you are not satisfied within the first 45 days, contact WhatsApp support to request a refund under the Refund & returns page conditions.",
  },
  {
    question: "Do you support diaspora / UK users?",
    answer:
      "Yes. Boxtv.ma serves Morocco and international users (UK, Europe) looking for stable IPTV with international channels, WhatsApp activation and French/English support.",
  },
  {
    question: "How long does activation take?",
    answer:
      "Usually a few minutes after plan confirmation on WhatsApp. Our team guides installation on your device.",
  },
];

export function FAQ({
  compact = false,
  title,
}: {
  compact?: boolean;
  title?: string;
}) {
  const { locale, t } = useI18n();
  const items = locale === "en" ? faqEn : faqItems;

  return (
    <section className={`section ${compact ? "pt-8" : ""}`}>
      <div className={`container-page ${compact ? "max-w-3xl" : ""}`}>
        <h2 className="section-title">{title ?? t.faq.title}</h2>
        {!compact ? <p className="section-lead">{t.faq.lead}</p> : null}
        <Accordion
          items={items.map((item) => ({
            title: item.question,
            content: <p>{item.answer}</p>,
          }))}
        />
      </div>
    </section>
  );
}
