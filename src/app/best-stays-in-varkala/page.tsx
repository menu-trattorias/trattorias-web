import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Amenities, Cta, Hero, Showcase, Why } from "@/components/Sections";
import { Faq } from "@/components/Faq";
import { holiday, restaurant, site, tranquil, waLink } from "@/data/content";
import { img } from "@/data/images";
import { breadcrumbSchema, businessId, businessSchema, faqSchema, graph } from "@/lib/seo";

const pagePath = "/best-stays-in-varkala/";
const pageTitle = "Best Stays in Varkala — North Cliff, Black Beach & Odayam | Trattorias";
const pageDesc =
  "Compare the best stays in Varkala: Trattorias Tranquil boutique pool stay near Odayam Beach and Trattorias Holiday Homes AC homestay 5 mins from North Cliff.";
const pageKeywords = [
  "best stays in Varkala",
  "resorts in Varkala",
  "homestay in Varkala",
  "where to stay in Varkala",
  "Odayam Beach stay",
  "North Cliff Varkala stay",
  "Varkala stay with swimming pool",
  "Black Beach Varkala homestay",
];

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDesc,
  keywords: pageKeywords,
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    siteName: "Trattorias Varkala",
    locale: "en_IN",
    title: pageTitle,
    description: pageDesc,
    url: pagePath,
    images: [{ url: "/images/og/tranquil.jpg", width: 1200, height: 630, alt: "Best stays in Varkala — Trattorias Tranquil and Holiday Homes" }],
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDesc, images: ["/images/og/tranquil.jpg"] },
};

const faqs = [
  {
    q: "Which area is best to stay in Varkala — North Cliff, Black Beach or Odayam Beach?",
    a: "Stay near North Cliff or Black Beach (such as Trattorias Holiday Homes, a 5-minute walk from North Cliff) if you want quick walkable access to cliffside cafes, shops and sunset dining. Choose Odayam Beach (such as Trattorias Tranquil, a 4-minute walk to Odayam Beach) if you prefer quieter coastal greenery and an outdoor swimming pool.",
  },
  {
    q: "What is the best resort-style stay with a swimming pool in Varkala?",
    a: "Trattorias Tranquil on Odayam Beach Road offers an outdoor swimming pool, tropical garden pathways, 7 AC rooms with private garden verandahs, free Wi-Fi and parking, and airport shuttle support — giving you calm resort-style comfort 4 minutes from Odayam Beach.",
  },
  {
    q: "Which Trattorias stay is closest to Varkala North Cliff?",
    a: "Trattorias Holiday Homes at Black Beach, Thiruvambadi Road is about 0.35–0.4 km (a 5-minute walk) from North Cliff and 0.5 km from Varkala Beach, with 6 ground-floor AC rooms and a 24-hour front desk.",
  },
  {
    q: "How can I book the best stays in Varkala directly without extra fees?",
    a: "Call or WhatsApp +91 73062 68992 for Trattorias Tranquil or +91 93633 18992 for Trattorias Holiday Homes to confirm availability and book direct.",
  },
];

export default function BestStaysPage() {
  const jsonLd = graph(
    {
      "@type": "WebPage",
      "@id": `${site.url}${pagePath}#webpage`,
      url: `${site.url}${pagePath}`,
      name: pageTitle,
      description: pageDesc,
      keywords: pageKeywords.join(", "),
      isPartOf: { "@id": `${site.url}/#website` },
    },
    {
      "@type": "ItemList",
      name: "Best Stays in Varkala by Trattorias",
      itemListElement: [
        { "@type": "ListItem", position: 1, item: { "@id": businessId(tranquil) } },
        { "@type": "ListItem", position: 2, item: { "@id": businessId(holiday) } },
      ],
    },
    businessSchema(tranquil),
    businessSchema(holiday),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "Trattorias Varkala", path: "/" },
      { name: "Best Stays in Varkala", path: pagePath },
    ])
  );

  return (
    <PageShell theme="tranquil" sub="Stay Guide" jsonLd={jsonLd} waHref={waLink(site.phone, "Hello! I'm comparing stays in Varkala and would like availability details.")}>
      <Hero
        slides={[{ image: img.tranquilPool, brand: "Varkala Stay Guide" }]}
        title={"Best *Stays*\nin Varkala, Kerala"}
        sub="Compare Varkala's top coastal neighbourhoods — choose a boutique pool retreat by Odayam Beach or a clean, walkable AC homestay 5 minutes from North Cliff."
        cta="Compare Our Stays"
        ctaHref="#stays"
        corner="Odayam Beach · Black Beach · North Cliff"
      />

      <Why
        eyebrow="Choose your Varkala vibe"
        title="Three Neighbourhoods, *One* Coast"
        sub="Picking the right stay in Varkala depends on whether you want lively cliff walkways, quiet beaches, or a pool."
        items={[
          {
            icon: "Waves",
            title: "Odayam Beach (Quiet & Pool)",
            text: "Calm palm-lined coast 2.1 km north of Varkala Cliff — home to Trattorias Tranquil with an outdoor pool and garden verandahs.",
            image: img.tranquilPoolAerial,
          },
          {
            icon: "Mountain",
            title: "North Cliff & Black Beach",
            text: "Walkable access to cliffside cafes, sunset views and Trattorias Restaurant — stay 5 mins away at Trattorias Holiday Homes.",
            image: img.holidaySunsetBeach,
          },
          {
            icon: "UtensilsCrossed",
            title: "Cliff Dining Close By",
            text: "Pair either stay with sunset seafood, wood-fired pizza, momos and cocktails at Trattorias Restaurant on North End Cliff.",
            image: img.cliffTerraceSunset,
          },
        ]}
      />

      <Showcase
        id="stays"
        eyebrow="Handpicked properties"
        title="Compare Trattorias *Stays* in Varkala"
        sub="Two distinct, well-kept properties tailored to different travel styles — book direct via phone or WhatsApp."
        tint
        items={[
          {
            title: tranquil.name,
            text: "Boutique pool stay on Odayam Beach Road · 7 AC queen rooms · private garden verandahs · outdoor pool · 4-min walk to Odayam Beach.",
            image: img.tranquilHero,
            tag: "Pool & Garden Stay",
            href: tranquil.path,
            brand: "tranquil",
          },
          {
            title: holiday.name,
            text: "Value AC homestay at Black Beach · 6 ground-floor rooms · 4.2★ on MakeMyTrip & Goibibo · 24-hr desk · 5-min walk to North Cliff.",
            image: img.holidayTwilightCourtyard,
            imagePosition: "right center",
            tag: "Near North Cliff",
            href: holiday.path,
            brand: "holiday",
          },
          {
            title: "Budget Stays Guide",
            text: "Travelling on a budget? See why Holiday Homes & direct WhatsApp bookings give great value near North Cliff.",
            image: img.holidayGreenDeluxeBalcony,
            tag: "Budget Guide",
            href: "/budget-stays-in-varkala/",
            brand: "holiday",
          },
          {
            title: restaurant.name,
            text: "North End Cliff restaurant & sunset restobar · open 8 AM–11 PM · sea-facing terrace, pizza, seafood & cocktails.",
            image: img.restaurantNightTerrace,
            tag: "Cliff Restaurant",
            href: restaurant.path,
            brand: "restaurant",
          },
        ]}
        wa={{ label: "Ask for Stay Recommendations", href: waLink(site.phone, "Hello! Help me choose between Trattorias Tranquil and Holiday Homes in Varkala.") }}
      />

      <Amenities
        eyebrow="Side-by-side"
        title="What Every *Stay* Includes"
        sub="Confirmed facilities across both Trattorias stays in Varkala."
        groups={[
          {
            icon: "Droplets",
            title: "Trattorias Tranquil (Odayam)",
            items: ["Outdoor swimming pool & garden", "7 AC rooms (Standard & Deluxe Queen)", "Private garden verandah sit-outs", "Free Wi-Fi, parking & airport shuttle"],
          },
          {
            icon: "BedDouble",
            title: "Holiday Homes (Black Beach)",
            items: ["6 ground-floor AC rooms", "Attached bath (hot/cold water & bidet)", "24-hour front desk & caretaker", "Shared kitchenette, parking & power backup"],
          },
          {
            icon: "MapPin",
            title: "Walkable Beach Access",
            items: ["4-min walk from Tranquil to Odayam Beach", "5-min walk from Holiday Homes to North Cliff", "0.5 km from Holiday Homes to Varkala Beach", "Close to Trattorias Restaurant on North End Cliff"],
          },
        ]}
        wa={{ label: "Check Room Availability", href: waLink(site.phone, "Hello! I'd like to check room availability in Varkala.") }}
      />

      <Faq title="Best Stays in Varkala — FAQs" sub="Quick answers on areas, pools, proximity to North Cliff and direct booking." faqs={faqs} />

      <Cta
        eyebrow="Direct booking"
        title="Plan Your Stay in Varkala"
        sub="Message our team on WhatsApp to match your dates with Tranquil or Holiday Homes."
        button="Book on WhatsApp"
        href={waLink(site.phone, "Hello! I'd like to book a stay in Varkala with Trattorias.")}
        image={img.holidaySunsetBeach}
      />
    </PageShell>
  );
}
