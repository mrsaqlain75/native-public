// Structured data (JSON-LD) for the business, shared by every page that
// describes it, so Google always sees the same name, address and phone.
import site from "../data/site.json";

const SITE_URL = "https://nativeresortkalash.com";

export function businessSchema(description: string = site.description) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#business`,
    name: site.name,
    description,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}/og-image.jpg`, `${SITE_URL}/hero.webp`, `${SITE_URL}/about-1.webp`],
    telephone: site.phoneHref,
    email: site.email,
    servesCuisine: ["Pakistani", "Barbecue", "Mountain"],
    acceptsReservations: true,
    address: { "@type": "PostalAddress", ...site.postalAddress },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Tent camping", value: true },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: site.name,
    url: `${SITE_URL}/`,
  };
}
