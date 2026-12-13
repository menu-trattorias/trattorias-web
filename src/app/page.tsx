import { PageShell } from "@/components/PageShell";
import { Cta, Gallery, HomeHero, MarqueeBand, Process, Ratings, Showcase, Split, Stats, Why } from "@/components/Sections";
import { brands, home, site, waLink } from "@/data/content";
import { img } from "@/data/images";
import { Faq } from "@/components/Faq";
import { businessSchema, faqSchema, graph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: home.seo.title,
  description: home.seo.description,
  keywords: home.seo.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Trattorias Varkala",
    locale: "en_IN",
    title: home.seo.title,
    description: home.seo.description,
    url: "/",
    images: [{ url: "/images/og/home.jpg", width: 1200, height: 630, alt: "Trattorias Varkala — sea-view cliff restaurant, homestay and B&B in Varkala, Kerala" }],
  },
  twitter: { card: "summary_large_image", title: home.seo.title, description: home.seo.description, images: ["/images/og/home.jpg"] },
};

export default function HomePage() {
  const jsonLd = graph(
    { "@type": "WebPage", "@id": `${site.url}/#webpage`, url: site.url, name: home.seo.title, description: home.seo.description, keywords: home.seo.keywords.join(", "), isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${site.url}/#organization` } },
    ...brands.map(businessSchema),
    faqSchema(home.faqs)
  );

  return (
    <PageShell theme="home" sub="Varkala · Kerala" jsonLd={jsonLd} waHref={waLink(site.phone, "Hello! I'd like to enquire about Trattorias Varkala.")}>
      <HomeHero
        title="Best *Stays* & Cliff Dining in Varkala"
        sub="A sea-view cliff restaurant & restobar on North End Cliff, a budget-friendly homestay near North Cliff and a pool stay by Odayam Beach — all in Varkala, Kerala."
        cta="Explore Trattorias"
        ctaHref="#brands"
        cards={{
          dark: { src: img.holidaySunlitPalms, alt: "Trattorias Holiday Homes sunlit bedroom overlooking palm trees", href: "/holiday-home/" },
          photoA: { src: img.clubSandwich, alt: "Trattorias Restaurant grilled club sandwich with fries", href: "/restaurant/" },
          note: { src: img.tranquilDiningPatio, alt: "Trattorias Tranquil dining and breakfast patio", href: "/tranquil/" },
          titled: { src: img.holidayPurpleDeluxeBalcony, alt: "Trattorias Holiday Homes deluxe bedroom with balcony", href: "/holiday-home/" },
          photoB: { src: img.tranquilVillaExterior, alt: "Trattorias Tranquil villa courtyard and garden", href: "/tranquil/" },
        }}
      />
      <Why {...home.why} />

      <Showcase
        id="brands"
        eyebrow="Our places"
        title="Discover the Trattorias *Family*"
        sub="Three places, one warm welcome. Choose where to begin."
        tint
        items={brands.map((b) => ({
          title: b.name,
          text: b.blurb,
          image: b.hero.slides[0],
          imagePosition: b.theme === "holiday" ? "right center" : undefined,
          tag: b.tagline,
          href: b.path,
          brand: b.theme,
        }))}
      />

      <Split {...home.split} reverse wa={{ label: "Enquire on WhatsApp", href: waLink(site.phone, "Hello! I'd like to know more about Trattorias Varkala.") }} />
      <Process {...home.process} />
      <Gallery eyebrow="Gallery" title="Life at *Trattorias*" sub="Good food, sea views and slow days." tiles={home.gallery} />
      <Stats
        items={[
          { to: 3, label: "Places to eat & stay" },
          { to: 13, label: "Guest rooms across two stays" },
          { to: 1100, suffix: "+", label: "Restaurant reviews" },
          { to: 4.2, decimals: 1, label: "Holiday Homes rating" },
        ]}
      />
      <Showcase
        id="guides"
        eyebrow="Stay guides"
        title="Compare *Varkala* Stays"
        sub="Choosing between North Cliff, Black Beach and Odayam Beach? Explore our local Varkala stay guides."
        items={[
          {
            title: "Best Stays in Varkala",
            text: "Compare North Cliff & Black Beach stays vs Odayam Beach pool retreats across location, amenities and vibe.",
            image: img.tranquilPool,
            tag: "Area & Stay Guide",
            href: "/best-stays-in-varkala/",
            brand: "tranquil",
          },
          {
            title: "Budget Stays in Varkala",
            text: "Value AC homestays near North Cliff with private baths, shared kitchenettes and direct WhatsApp booking.",
            image: img.holidayGreenDeluxeBalcony,
            tag: "Value Guide",
            href: "/budget-stays-in-varkala/",
            brand: "holiday",
          },
          {
            title: "Homestay vs Resort in Varkala",
            text: "Deciding between a walkable North Cliff homestay and an Odayam Beach pool stay? Compare both styles side by side.",
            image: img.tranquilCourtyard,
            tag: "Comparison Guide",
            href: "/homestay-vs-resort-in-varkala/",
            brand: "tranquil",
          },
          {
            title: "Restaurant & Restobar on Varkala Cliff",
            text: "Sea-facing sunset terrace, wood-fired pizza, Kerala seafood, sushi, momos and tropical cocktails daily 8 AM–11 PM.",
            image: img.cliffTerraceSunset,
            tag: "North End Cliff",
            href: "/restaurant/",
            brand: "restaurant",
          },
        ]}
      />
      <MarqueeBand images={home.marquee} />
      <Ratings {...home.ratings} />
      <Faq title="Trattorias Varkala — Frequently Asked Questions" sub="Where to eat and stay in Varkala, Kerala." faqs={home.faqs} />
      <Cta
        eyebrow={home.cta.eyebrow}
        title={home.cta.title}
        sub={home.cta.sub}
        button="Get in Touch"
        href={waLink(site.phone, "Hello! I'd like help planning a holiday in Varkala with Trattorias.")}
        image={img.holidaySunsetBeach}
      />
    </PageShell>
  );
}
