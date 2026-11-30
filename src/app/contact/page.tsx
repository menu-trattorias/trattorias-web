import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactView } from "@/components/ContactView";
import { site, waLink } from "@/data/content";
import { breadcrumbSchema, graph, orgId } from "@/lib/seo";

const contactTitle = "Contact Trattorias Varkala — Bookings & Enquiries";
const contactDesc =
  `Contact Trattorias Varkala to book rooms at Tranquil or Holiday Homes, or reserve a cliff-top table. Call ${site.phone} or message us on WhatsApp.`;
const contactKeywords = [
  "contact Trattorias Varkala",
  "Trattorias Varkala phone number",
  "Trattorias Tranquil contact",
  "Trattorias Holiday Homes contact",
  "Trattorias Restaurant reservations",
  "Varkala homestay direct booking",
  "Varkala WhatsApp booking",
];

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDesc,
  keywords: contactKeywords,
  alternates: { canonical: "/contact/" },
  openGraph: {
    type: "website",
    siteName: "Trattorias Varkala",
    locale: "en_IN",
    title: contactTitle,
    description: contactDesc,
    url: "/contact/",
    images: [{ url: "/images/og/home.jpg", width: 1200, height: 630, alt: "Trattorias Varkala — contact for restaurant, Holiday Homes and Tranquil" }],
  },
  twitter: {
    card: "summary_large_image",
    title: contactTitle,
    description: contactDesc,
    images: ["/images/og/home.jpg"],
  },
};

export default function ContactPage() {
  const jsonLd = graph(
    {
      "@type": "ContactPage",
      "@id": `${site.url}/contact/#webpage`,
      name: contactTitle,
      description: contactDesc,
      keywords: contactKeywords.join(", "),
      url: `${site.url}/contact/`,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": orgId },
    },
    breadcrumbSchema([
      { name: "Trattorias Varkala", path: "/" },
      { name: "Contact", path: "/contact/" },
    ])
  );

  return (
    <PageShell
      theme="home"
      sub="Contact & Enquiries"
      jsonLd={jsonLd}
      waHref={waLink(site.phone, "Hello! I'd like to get in touch with Trattorias Varkala.")}
    >
      <ContactView />
    </PageShell>
  );
}

