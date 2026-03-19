export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** Homepage + general business FAQs — used for visible content and FAQPage schema */
export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "service-areas",
    question: "What areas do you serve?",
    answer:
      "We focus on Franklin, Highlands, and Cashiers, North Carolina, and nearby mountain communities. If you are close to those towns, include your address on the quote form and we will confirm coverage and drive time.",
  },
  {
    id: "str-airbnb",
    question: "Do you clean vacation rentals and Airbnb properties?",
    answer:
      "Yes. We provide short-term rental and Airbnb-style turnover cleaning—aligned with your check-out and check-in windows when you share your schedule. We can also add laundry, restocking, and other extras scoped in your official quote.",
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
      "No. The website calculator gives a ballpark range from the details you enter. We provide a written quote and your approval before any paid work. Final price reflects property condition, scope, and any special requests confirmed in advance.",
  },
  {
    id: "booking",
    question: "How do I schedule a cleaning?",
    answer:
      "You can request a quote through our online form, call or text (704) 594-9977, email info@firstclasscleaners.com, or use the chat on this site. We will confirm scope, timing, and pricing before we lock in your appointment.",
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
