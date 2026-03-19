import { BUSINESS_NAME } from "@/lib/site";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** ISO date */
  published: string;
  keywords: string[];
  /** Plain paragraphs for rendering (no MD runtime). */
  body: string[];
};

const posts: BlogPost[] = [
  {
    slug: "prepare-airbnb-guests-highlands-nc",
    title: "How to Prepare Your Airbnb for Guests in Highlands, NC",
    description:
      "A host-first walkthrough: what to stock, what to inspect, and how to brief your cleaner so Highlands guests walk into a five-star first impression.",
    published: "2026-03-18",
    keywords: [
      "Airbnb cleaning Highlands NC",
      "Highlands NC short-term rental",
      "guest-ready mountain rental",
    ],
    body: [
      "Highlands guests often arrive after a long mountain drive—they’re hungry for an easy check-in and a space that feels intentional. Start with the basics: working Wi-Fi instructions in plain language, trash bags under the sink, extra toilet paper, and coffee setup that doesn’t require a scavenger hunt.",
      "Before turnover day, walk the home with your cleaner’s checklist in mind: sticky patio doors, hair on bathroom tile lines, fingerprints on glass railings, and crumbs in sofa seams. Mountain humidity can make minor messes feel bigger than they are—ventilation and quick-dry towels matter.",
      "Airbnb cleaning in Highlands NC works best when you treat your cleaner as a partner: share early check-ins, late check-outs, and any surprise same-day turnover cleaning windows. The clearer your expectations, the more repeatable your reviews become.",
    ],
  },
  {
    slug: "vacation-rental-cleaning-checklist-cashiers",
    title: "Cleaning Checklist for Vacation Rentals in Cashiers",
    description:
      "Room-by-room priorities for lake homes and plateau cabins—so vacation rental cleaning in Cashiers delivers consistent guest-ready results.",
    published: "2026-03-16",
    keywords: [
      "vacation rental cleaning Cashiers NC",
      "Cashiers STR turnover",
      "mountain rental cleaning checklist",
    ],
    body: [
      "Cashiers properties often trade hands on tight weekend windows. Begin at the entry: shake mats, vacuum grit, and confirm the door code or lockbox sequence matches what guests were sent. Nothing tanks a review faster than a stranded traveler at midnight.",
      "Kitchen: empty the dishwasher, wipe appliance fronts, check the microwave splatter, and peek inside the fridge for forgotten items. Lake weekends mean coolers and takeout—assume guests used every surface.",
      "Bedrooms and baths: strip and remake to your brand standard, replace towels, spot-check shower corners for soap scum, and empty trash. For vacation rental cleaning in Cashiers NC, consistency beats heroics—same checklist, every time.",
      "Outside living: pollen on railings, wet cushions, and grill grates are eye-catchers in listing photos. Note any outdoor scope on your quote so your turnover crew plans enough time.",
    ],
  },
  {
    slug: "vacation-rental-turnover-checklist-nc",
    title: "Vacation Rental Turnover Checklist for NC Mountain Hosts",
    description:
      "A practical turnover checklist for STRs near Franklin, Highlands, and Cashiers—so every guest arrives to a consistent, five-star clean.",
    published: "2026-03-01",
    keywords: [
      "short-term rental cleaning Highlands NC",
      "vacation rental turnover",
      "Airbnb cleaning checklist",
    ],
    body: [
      "Turnovers live and die on repeatable systems. Start with a property-specific checklist: kitchens reset, bathrooms sanitized, floors vacuumed or mopped, and trash removed. In mountain markets, mud and pollen track in quickly—plan extra attention on entryways and primary walkways.",
      "Short-term rental cleaning in Highlands NC and neighboring towns often includes tight check-in windows. Batch supplies at the property, confirm laundry timing, and line up backup help during peak weeks. If you manage from out of town, photo-ready documentation after each clean protects your rating.",
      `When you want hands-off consistency, ${BUSINESS_NAME} scopes turnovers with your checklist, optional add-ons, and clear communication—request a quote with bedrooms, baths, and square footage.`,
    ],
  },
  {
    slug: "spring-deep-clean-mountain-home",
    title: "Spring Deep Cleaning Tips for Mountain Homes (Franklin & Cashiers Area)",
    description:
      "How to plan a seasonal deep clean for cabins and family homes—what to prioritize before guests or a busy rental season.",
    published: "2026-03-10",
    keywords: [
      "house cleaning Franklin NC",
      "deep cleaning mountain home",
      "seasonal cleaning Cashiers",
    ],
    body: [
      "After winter, mountain homes benefit from a top-to-bottom reset: dust overhead fixtures, wipe walls and baseboards where moisture and soot collect, and refresh kitchens and baths. Decks and screened porches may need a quick sweep before finer interior detailing.",
      "For house cleaning in Franklin NC and nearby, align scope with how you use the home—full-time residence, second home, or hybrid rental. Deep cleans pair well ahead of listing photos, family gatherings, or switching from owner stays to guest bookings.",
      `Not sure where to start? ${BUSINESS_NAME} provides deep cleaning with agreed scope and add-ons so you know exactly what’s included.`,
    ],
  },
];

export const BLOG_SLUGS = posts.map((p) => p.slug) as readonly string[];

export function getAllBlogPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.published).getTime() - new Date(a.published).getTime(),
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function isBlogSlug(s: string): boolean {
  return BLOG_SLUGS.includes(s);
}
