import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Amenities, Cta, Hero, Showcase, Why } from "@/components/Sections";
import { Faq } from "@/components/Faq";
import { holiday, restaurant, site, tranquil, waLink } from "@/data/content";
import { img } from "@/data/images";
import { breadcrumbSchema, businessId, businessSchema, faqSchema, graph } from "@/lib/seo";

const pagePath = "/homestay-vs-resort-in-varkala/";
const pageTitle = "Homestay vs Resort in Varkala — Where Should You Stay? | Trattorias";
const pageDesc =
  "Deciding between a homestay or a resort in Varkala? Compare North Cliff & Black Beach homestays against Odayam Beach pool stays across location, privacy, pool access and value.";
const pageKeywords = [
  "homestay in Varkala",
  "resorts in Varkala",
  "homestay vs resort Varkala",
  "Varkala homestay with pool",
  "Odayam Beach resort stay",
  "North Cliff homestay Varkala",
  "best stays in Varkala",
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
    images: [{ url: "/images/og/tranquil.jpg", width: 1200, height: 630, alt: "Homestay vs resort in Varkala — Trattorias Tranquil and Holiday Homes" }],
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDesc, images: ["/images/og/tranquil.jpg"] },
};

const faqs = [
  {
    q: "Should I book a homestay or a resort in Varkala?",
    a: "Choose a walkable homestay near North Cliff or Black Beach (like Trattorias Holiday Homes) if you plan to spend most of your time at cliffside cafes, beaches and restaurants and want great value. Choose a pool stay near Odayam Beach (like Trattorias Tranquil) if you want resort-style gardens, an outdoor swimming pool and quieter coastal surroundings.",
  },
  {
    q: "Does Trattorias Tranquil have resort-like facilities?",
    a: "Yes. Trattorias Tranquil on Odayam Beach Road features an outdoor swimming pool, tropical gardens, 7 AC rooms with private garden verandah sit-outs, 24/7 staff & security, free parking, airport shuttle and bicycle rentals.",
  },
  {
    q: "How far is Odayam Beach from Varkala North Cliff?",
    a: "Odayam Beach is about 2.1 km from Varkala Cliff — easy to reach in a few minutes by auto-rickshaw, rental car or bicycle while staying away from late-night cliff foot traffic.",
  },
  {
    q: "Can I combine both stays or dine at Trattorias Restaurant on the cliff?",
    a: "Yes. Guests at both Trattorias Tranquil and Trattorias Holiday Homes can visit Trattorias Restaurant & Restobar on North End Cliff (open daily 8:00 AM – 11:00 PM) for breakfast, seafood, wood-fired pizza and sunset cocktails.",
  },
];

export default function HomestayVsResortPage() {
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
      name: "Homestay and Pool Stay Options in Varkala",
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
      { name: "Homestay vs Resort in Varkala", path: pagePath },
    ])
  );

  return (
    <PageShell theme="tranquil" sub="Varkala Guide" jsonLd={jsonLd} waHref={waLink(site.phone, "Hello! I'm deciding between a homestay and a pool stay in Varkala.")}>
      <Hero
        slides={[{ image: img.tranquilCourtyard, brand: "Stay Comparison Guide" }]}
        title={"*Homestay* vs Resort\nin Varkala, Kerala"}
        sub="Not sure whether to book a walkable homestay near North Cliff or a resort-style pool retreat by Odayam Beach? Here is how both styles compare on location, space and value."
        cta="Compare Both Options"
        ctaHref="#compare"
        corner="North Cliff · Black Beach · Odayam Beach"
      />

      <Why
        eyebrow="How to decide"
        title="Pick the *Stay* That Fits Your Trip"
        sub="Your ideal stay in Varkala comes down to three practical factors: walkability to the cliff, pool access and budget."
        items={[
          {
            icon: "Droplets",
            title: "Want a Pool & Garden Calm?",
            text: "Trattorias Tranquil near Odayam Beach gives you an outdoor swimming pool, private garden verandahs and 24/7 security — 4 mins to the beach.",
            image: img.tranquilPool,
          },
          {
            icon: "Mountain",
            title: "Want 5-Min Walk to North Cliff?",
            text: "Trattorias Holiday Homes at Black Beach puts you 350–400m from North Cliff cafes with 6 clean ground-floor AC rooms and a 24-hr desk.",
            image: img.holidayTwilightCourtyard,
          },
          {
            icon: "Key",
            title: "Want Direct Homestay Value?",
            text: "Both properties offer shared kitchen access, free parking and direct phone/WhatsApp booking without third-party OTA markups.",
            image: img.holidayGreenDeluxeBalcony,
          },
        ]}
      />

      <Showcase
        id="compare"
        eyebrow="Two styles, one hospitality family"
        title="Explore Your *Varkala* Options"
        sub="Choose between Trattorias Tranquil (Odayam Beach pool stay) and Trattorias Holiday Homes (Black Beach / North Cliff homestay)."
        tint
        items={[
          {
            title: tranquil.name,
            text: "Resort-style B&B & homestay near Odayam Beach · outdoor swimming pool · 7 AC rooms · garden verandahs · airport shuttle.",
            image: img.tranquilHero,
            tag: "Pool & Garden Stay",
            href: tranquil.path,
            brand: "tranquil",
          },
          {
            title: holiday.name,
            text: "Budget-friendly AC homestay at Black Beach · 5-min walk to North Cliff · 6 ground-floor rooms · 4.2★ rated on MMT & Goibibo.",
            image: img.holidayBuildingExterior,
            tag: "North Cliff Homestay",
            href: holiday.path,
            brand: "holiday",
          },
          {
            title: "Best Stays in Varkala",
            text: "Full Varkala neighbourhood & stay comparison across North Cliff, Black Beach and Odayam Beach.",
            image: img.tranquilPoolAerial,
            tag: "Stay Guide",
            href: "/best-stays-in-varkala/",
            brand: "tranquil",
          },
          {
            title: restaurant.name,
            text: "Cliff-top restaurant & sunset restobar on North End Cliff — seafood, wood-fired pizza, momos & cocktails.",
            image: img.cliffTerraceSunset,
            tag: "Cliff Restaurant",
            href: restaurant.path,
            brand: "restaurant",
          },
        ]}
        wa={{ label: "Ask Our Team on WhatsApp", href: waLink(site.phone, "Hello! Help me decide between Trattorias Tranquil and Holiday Homes in Varkala.") }}
      />

      <Amenities
        eyebrow="Feature comparison"
        title="Homestay vs *Pool* Stay at a Glance"
        sub="Verified amenities across both Trattorias properties in Varkala."
        groups={[
          {
            icon: "Leaf",
            title: "Trattorias Tranquil (Pool Stay)",
            items: ["Outdoor swimming pool & palm garden", "4-min walk to Odayam Beach (2.1 km to Cliff)", "7 AC rooms (Standard & Deluxe Queen)", "Airport shuttle, car hire & bicycle rentals"],
          },
          {
            icon: "BedDouble",
            title: "Holiday Homes (Cliff Homestay)",
            items: ["5-min walk to North Cliff & 0.5 km to Varkala Beach", "6 ground-floor AC rooms with balconies", "24-hour front desk & on-site caretaker", "Shared kitchenette, parking & Swiggy delivery"],
          },
          {
            icon: "UtensilsCrossed",
            title: "Trattorias Restaurant (North Cliff)",
            items: ["Open daily 8:00 AM – 11:00 PM", "Sea-facing sunset terrace & cocktail bar", "Kerala seafood, wood-fired pizza, sushi & momos", "Free customer Wi-Fi & charging sockets"],
          },
        ]}
        wa={{ label: "Check Availability on WhatsApp", href: waLink(site.phone, "Hello! I'd like to check availability for my Varkala trip.") }}
      />

      <Faq title="Homestay vs Resort in Varkala — FAQs" sub="Practical answers for choosing between Odayam Beach and North Cliff stays." faqs={faqs} />

      <Cta
        eyebrow="Direct booking"
        title="Book Your Varkala Stay Direct"
        sub="Message us on WhatsApp for quick room recommendations and availability."
        button="Message on WhatsApp"
        href={waLink(site.phone, "Hello! I'd like to book a stay in Varkala with Trattorias.")}
        image={img.tranquilPool}
      />
    </PageShell>
  );
}
