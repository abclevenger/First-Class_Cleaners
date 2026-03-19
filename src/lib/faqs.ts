import { SITE_EMAIL, SITE_PHONE_DISPLAY } from "@/lib/site";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "service-areas",
    question: "Where do you clean?",
    answer:
      "We cover Franklin, Highlands, and Cashiers, NC, plus nearby mountain communities along our daily routes. Drop your address in the quote form \u2014 we\u2019ll confirm coverage, drive time, and pricing before anything is booked.",
  },
  {
    id: "same-day-turnover",
    question: "Can you do same-day turnovers between guests?",
    answer:
      "Often yes \u2014 when your check-out/check-in window gives us enough time and we have crew availability. Same-day turnovers are common in Highlands and Cashiers especially. We\u2019ll never promise a slot without confirming property size, drive time, and your exact window. Just tell us your gap when you request a quote.",
  },
  {
    id: "str-airbnb",
    question: "Do you handle Airbnb and Vrbo turnovers?",
    answer:
      "That\u2019s our specialty. Kitchens, baths, floors, linen resets, trash, and whatever checklist items you need. Share your platform and checkout/check-in times so we can align the clean with real guest movement \u2014 not guesswork.",
  },
  {
    id: "supplies",
    question: "Do you bring your own supplies?",
    answer:
      "Yes. Our teams arrive with professional-grade products and equipment. If you have specific product preferences for your home or rental, tell us when you book and we\u2019ll note it on your work order.",
  },
  {
    id: "quote-vs-final",
    question: "Is the online estimate my final price?",
    answer:
      "It\u2019s a starting point based on what you enter (beds, baths, square footage, add-ons). You\u2019ll get written scope and approval before any paid work. The final price reflects real-world condition, access, and anything agreed in advance. No surprises.",
  },
  {
    id: "booking",
    question: "How do I book a cleaning?",
    answer:
      `Fastest way: use the online quote form for an instant ballpark. Or call/text ${SITE_PHONE_DISPLAY} or email ${SITE_EMAIL}. We confirm scope, timing, and pricing before your appointment is official.`,
  },
  {
    id: "deep-vs-standard",
    question: "What\u2019s the difference between standard and deep cleaning?",
    answer:
      "Standard cleaning maintains your home or rental on a recurring basis \u2014 kitchens, baths, floors, surfaces, and agreed priorities. Deep cleaning is a heavier reset: buildup, edges, and areas that don\u2019t get attention on every visit. We scope deep work in writing so expectations are clear on both sides.",
  },
  {
    id: "pets",
    question: "What if I have pets?",
    answer:
      "Just let us know. We plan around allergies, secured animals, and your preferences (crating, rooms to skip, etc.) so visits stay safe and stress-free for everyone \u2014 including the pets.",
  },
  {
    id: "insurance",
    question: "Are you insured?",
    answer:
      "Yes. We carry coverage appropriate for the work we perform. If your property manager or HOA requires proof of insurance, ask when you request your quote and we\u2019ll provide it.",
  },
  {
    id: "cancellation",
    question: "What\u2019s your cancellation policy?",
    answer:
      "Life changes \u2014 contact us as soon as you know you need to move a visit. We\u2019ll work with you on rescheduling. Specific windows and any fees are shared in your service agreement so you\u2019re never caught off guard.",
  },
  {
    id: "first-visit",
    question: "What happens on the first visit?",
    answer:
      "We confirm access (lockbox, code, someone on site), your checklist, and any add-ons. After the first clean, your feedback helps us fine-tune timing and priorities \u2014 whether it\u2019s turnovers or recurring service.",
  },
];

export function faqItemsToJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
