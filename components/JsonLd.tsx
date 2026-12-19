import { maternity, newborn } from "@/lib/content";
import { keywords } from "@/lib/seo";
import { contactLinks, site } from "@/lib/site";

export function JsonLd() {
  const sameAs = [contactLinks.instagram, contactLinks.facebook].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${site.url}/#business`,
    name: site.brand,
    alternateName: [site.name, "Kristiana Topuzova", "Kristiana Photography", "Кристиана Топузова фотограф"],
    description:
      "Фотограф в Пловдив – фотосесии за бременни, двойки, новородени и семейства в студио.",
    knowsAbout: ["фотосесия за бременни", "фотосесия за двойки", "фотосесия за новородени", "семейна фотосесия"],
    keywords: keywords.base.join(", "),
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
    areaServed: { "@type": "City", name: site.city },
    priceRange: "€€",
    founder: {
      "@type": "Person",
      name: site.name,
      alternateName: "Kristiana Topuzova",
      jobTitle: "Фотограф",
      ...(sameAs.length ? { sameAs } : {}),
    },
    ...(sameAs.length ? { sameAs } : {}),
    makesOffer: [maternity, newborn].map((s) => ({
      "@type": "Offer",
      name: s.title,
      price: s.priceValue,
      priceCurrency: "EUR",
      url: `${site.url}/${s.slug}`,
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.brand,
    alternateName: [site.name, "Kristiana Photography"],
    inLanguage: "bg",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([data, website]).replace(/</g, "\\u003c") }}
    />
  );
}
