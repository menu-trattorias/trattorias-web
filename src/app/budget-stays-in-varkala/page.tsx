import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Amenities, Cta, Hero, Showcase, Why } from "@/components/Sections";
import { Faq } from "@/components/Faq";
import { holiday, restaurant, site, tranquil, waLink } from "@/data/content";
import { img } from "@/data/images";
import { breadcrumbSchema, businessId, businessSchema, faqSchema, graph } from "@/lib/seo";

const pagePath = "/budget-stays-in-varkala/";
const pageTitle = "Budget Stays in Varkala Near North Cliff & Beach | Trattorias";
const pageDesc =
  "Looking for clean, budget-friendly stays in Varkala? Stay 5 mins from North Cliff at Trattorias Holiday Homes or enjoy value pool rooms at Tranquil near Odayam Beach.";
const pageKeywords = [
  "budget stays in Varkala",
  "budgeted stays in Varkala",
  "budget homestay in Varkala",
  "affordable stay near North Cliff Varkala",
  "cheap and best stay in Varkala",
  "homestay in Varkala",
  "Black Beach Varkala stay",
  "direct booking homestay Varkala",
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
    images: [{ url: "/images/og/holiday.jpg", width: 1200, height: 630, alt: "Budget stays in Varkala — Trattorias Holiday Homes near North Cliff" }],
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDesc, images: ["/images/og/holiday.jpg"] },
};

const faqs = [
  {
    q: "Where can I find a clean budget stay near North Cliff in Varkala?",
    a: "Trattorias Holiday Homes at Black Beach, Thiruvambadi Road is about a 5-minute walk (0.35–0.4 km) from North Cliff and 0.5 km from Varkala Beach, offering six newly built, air-conditioned rooms with private bathrooms.",
  },
  {
    q: "How do I save money when booking stays in Varkala?",
    a: "Book directly with the property by phone (+91 93633 18992 for Holiday Homes, +91 73062 68992 for Tranquil) or WhatsApp to avoid extra booking-platform fees, and pick stays just off the commercial cliff path like Black Beach or Odayam Beach.",
  },
  {
    q: "What amenities are included in a budget stay at Trattorias Holiday Homes?",
    a: "Each of the six ground-floor rooms includes air conditioning, an attached private bathroom with hot/cold water and bidet, balcony or terrace access, plus a shared kitchenette, parking, power backup, laundry service and a 24-hour front desk.",
  },
  {
    q: "Are couples and groups of friends welcome at Trattorias Holiday Homes?",
    a: "Yes. Both couples and groups of friends are welcome, and guests rate Holiday Homes 4.2 out of 5 on MakeMyTrip (29 ratings) and Goibibo (26 ratings) for cleanliness, peaceful surroundings and location.",
  },
];

export default function BudgetStaysPage() {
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
      name: "Budget-Friendly Stays in Varkala by Trattorias",
      itemListElement: [
        { "@type": "ListItem", position: 1, item: { "@id": businessId(holiday) } },
        { "@type": "ListItem", position: 2, item: { "@id": businessId(tranquil) } },
      ],
    },
    businessSchema(holiday),
    businessSchema(tranquil),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "Trattorias Varkala", path: "/" },
      { name: "Budget Stays in Varkala", path: pagePath },
    ])
  );

  return (
    <PageShell theme="holiday" sub="Budget Guide" jsonLd={jsonLd} waHref={waLink(site.phones.holiday, "Hello! I'm looking for a budget-friendly stay in Varkala.")}>
      <Hero
        slides={[{ image: img.holidayTwilightCourtyard, brand: "Varkala Value Guide" }]}
        imagePosition="right center"
        title={"*Budget* Stays\nin Varkala, Kerala"}
        sub="Clean, air-conditioned rooms within a 5-minute walk of North Cliff and Black Beach — skip heavy cliffside hotel premiums and book direct for honest value."
        cta="Call Holiday Homes"
        ctaHref={`tel:${site.phones.holiday.replace(/\s/g, "")}`}
        corner="5-minute walk to North Cliff"
      />

      <Why
        eyebrow="Smart value in Varkala"
        title="How to Stay *Near* the Cliff on a Budget"
        sub="You don't need to stay far inland by the railway station to keep your Varkala trip affordable."
        items={[
          {
            icon: "MapPin",
            title: "Stay Just Off North Cliff",
            text: "Black Beach (Thiruvambadi Road) is only 350–400 metres from the cliff action — quiet at night, 5 minutes on foot to cafes.",
            image: img.holidayBuildingExterior,
          },
          {
            icon: "Wind",
            title: "Check AC & Attached Baths",
            text: "Always confirm AC, hot water and power backup in coastal Kerala. All 6 rooms at Holiday Homes include AC and private baths.",
            image: img.holidayGreenDeluxeBalcony,
          },
          {
            icon: "MessageCircle",
            title: "Book Direct With Hosts",
            text: "Contacting the host directly on phone or WhatsApp lets you check exact dates and avoid third-party OTA commissions.",
            image: img.holidayEveningGazebo,
          },
        ]}
      />

      <Showcase
        id="options"
        eyebrow="Value stays"
        title="Trattorias *Budget-Friendly* Stays"
        sub="Clean, verified rooms near Varkala's best beaches — with direct phone and WhatsApp support."
        tint
        items={[
          {
            title: holiday.name,
            text: "6 ground-floor AC rooms at Black Beach · 5-min walk to North Cliff · shared kitchenette, parking & 24-hr desk · 4.2★ guest rating.",
            image: img.holidayPurpleDeluxeBalcony,
            tag: "Best Value Near Cliff",
            href: holiday.path,
            brand: "holiday",
          },
          {
            title: tranquil.name,
            text: "Value boutique stay with outdoor pool on Odayam Beach Road · 7 AC rooms · shared kitchen & free Wi-Fi · 4-min walk to Odayam Beach.",
            image: img.tranquilCourtyard,
            tag: "Value Pool Stay",
            href: tranquil.path,
            brand: "tranquil",
          },
          {
            title: "Best Stays in Varkala",
            text: "Compare all Varkala stay areas — North Cliff, Black Beach and Odayam Beach — in our full stay comparison.",
            image: img.tranquilPool,
            tag: "Full Comparison",
            href: "/best-stays-in-varkala/",
            brand: "tranquil",
          },
          {
            title: restaurant.name,
            text: "Enjoy multi-cuisine dining, breakfast, coffee and sunset drinks on North End Cliff.",
            image: img.cliffWalkway,
            tag: "Cliff Dining",
            href: restaurant.path,
            brand: "restaurant",
          },
        ]}
        wa={{ label: "Enquire About Direct Rates on WhatsApp", href: waLink(site.phones.holiday, "Hello! Could you share direct room availability and rates for Trattorias Holiday Homes?") }}
      />

      <Amenities
        eyebrow="Included value"
        title="Essentials You Don't Pay *Extra* For"
        sub="Every stay at Trattorias Holiday Homes includes practical comforts for couples, solo travellers and friend groups."
        groups={[
          {
            icon: "Wind",
            title: "New AC Rooms",
            items: ["Air conditioning in all 6 rooms", "Private attached bathrooms", "Hot & cold water + bidet", "Balcony or terrace seating"],
          },
          {
            icon: "Coffee",
            title: "Money-Saving Perks",
            items: ["Shared kitchenette access", "Swiggy food delivery access", "On-site parking", "Power backup & laundry service"],
          },
          {
            icon: "ShieldCheck",
            title: "Reliable Support",
            items: ["24-hour front desk", "On-site caretaker", "Host replies within 6 hours", "Couples & friend groups welcome"],
          },
        ]}
        wa={{ label: "Message Holiday Homes on WhatsApp", href: waLink(site.phones.holiday, "Hello! I'd like to check budget room availability at Trattorias Holiday Homes.") }}
      />

      <Faq title="Budget Stays in Varkala — FAQs" sub="Answers on affordable stays near North Cliff, amenities and direct booking." faqs={faqs} />

      <Cta
        eyebrow="Book direct"
        title="Reserve Your Value Stay in Varkala"
        sub="Call or WhatsApp +91 93633 18992 for Trattorias Holiday Homes near North Cliff."
        button="Book Direct on WhatsApp"
        href={waLink(site.phones.holiday, "Hello! I'd like to book a room at Trattorias Holiday Homes in Varkala.")}
        image={img.holidayEveningGazebo}
      />
    </PageShell>
  );
}
