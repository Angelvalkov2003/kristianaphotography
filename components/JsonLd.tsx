import { maternity, newborn } from "@/lib/content";
import { contactLinks, site } from "@/lib/site";

export function JsonLd() {
  const sameAs = [contactLinks.instagram, contactLinks.facebook].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${site.url}/#business`,
    name: site.brand,
    alternateName: site.name,
    description:
      "Фотосесии за бъдещи майки и новородени в студио в Пловдив.",
    url: site.url,
    image: `${site.url}/opengraph-image.png`,
    logo: `${site.url}/logo-nav.webp`,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "BG",
      ...(site.address ? { streetAddress: site.address } : {}),
    },
    areaServed: site.city,
    founder: { "@type": "Person", name: site.name, jobTitle: site.role },
    ...(sameAs.length ? { sameAs } : {}),
    makesOffer: [maternity, newborn].map((s) => ({
      "@type": "Offer",
      name: s.title,
      price: s.priceValue,
      priceCurrency: "EUR",
      url: `${site.url}/${s.slug}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
