import { SITE_EMAIL, SITE_PHONE_DISPLAY } from "@/lib/site";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** Homepage + general business FAQs — visible accordions; FAQPage JSON-LD is merged in `homepageJsonLdGraph()`. */
export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "service-areas",
    question: "What areas do you serve for house cleaning and Airbnb turnovers?",
    answer:
      "We focus on Franklin, Highlands, and Cashiers, North Carolina, plus nearby mountain communities along typical drive routes. Drop your address into the quote form—we’ll confirm coverage, drive time, and pricing before we lock a date.",
  },
  {
    id: "same-day-turnover",
    question: "Do you offer same-day turnover cleaning for short-term rentals?",
    answer:
      "Often yes—when your check-out and check-in window allows enough time and we have crew availability that day. Same-day turnover cleaning is common in busy markets like Highlands and Cashiers, but we never promise a slot without confirming drive time, property size, and your exact times. Tell us your gap when you request an instant quote.",
  },
  {
    id: "str-airbnb",
    question: "Do you clean Airbnb and Vrbo properties in Highlands or Cashiers?",
    answer:
      "Yes. We specialize in host-ready turnovers: kitchens, baths, floors, linen resets, trash removal, and checklist items you specify. Share your platform (Airbnb, Vrbo, direct) and your checkout/check-in times so we can align the clean with real guest movement—not guesswork.",
  },
  {
    id: "supplies",
    question: "Do you bring your own supplies and equipment?",
    answer:
      "Yes. Our teams arrive with professional-grade products and tools. If you prefer specific products in your home or rental, tell us when you book and we will note it on your work order.",
  },
  {
    id: "quote-vs-final",
    question: "Is the online estimate my final price?",
    answer:
      "No—the instant quote is a starting point from the details you enter (beds, baths, sq ft, add-ons). You’ll get written scope and approval before any paid work. Final price reflects real-world condition, access, pets, and specials agreed in advance.",
  },
  {
    id: "booking",
    question: "How do I schedule house cleaning or a rental turnover?",
    answer:
      `Start with our online quote for the fastest ballpark, or call/text ${SITE_PHONE_DISPLAY} and email ${SITE_EMAIL}. We confirm scope, timing (including same-day turnover cleaning when possible), and pricing before your appointment is official.`,
  },
  {
    id: "deep-vs-standard",
    question: "What is the difference between a standard clean and a deep clean?",
    answer:
      "A standard clean maintains a home or rental on a recurring or turnover basis—kitchens, baths, floors, surfaces, and agreed priorities. A deep clean is a heavier reset: more detail on edges, buildup, and areas that are not part of every visit. We scope deep work in writing so expectations are clear.",
  },
  {
    id: "pets",
    question: "What if I have pets?",
    answer:
      "Let us know about pets when you book. We plan around allergies, secured animals, and homeowner preferences (crating, rooms to skip, etc.) so visits stay safe and stress-free for everyone.",
  },
  {
    id: "insurance",
    question: "Are you insured?",
    answer:
      "We operate as a professional cleaning service and carry coverage appropriate for the work we perform. Ask for details when you request your quote if your property manager or HOA requires proof of insurance.",
  },
  {
    id: "cancellation",
    question: "What is your cancellation or reschedule policy?",
    answer:
      "Life changes—contact us as soon as you know you need to move a visit. We will work with you on rescheduling. Specific windows and any fees are shared in your service agreement or confirmation so you are never surprised.",
  },
  {
    id: "first-visit",
    question: "What happens on the first visit?",
    answer:
      "We confirm preferred access (lockbox, code, someone on site), your checklist, and any add-ons. After the first clean, feedback helps us fine-tune timing and priorities for turnovers or recurring service.",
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
