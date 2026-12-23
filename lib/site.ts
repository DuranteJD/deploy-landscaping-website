import type { Metadata } from "next";

/** Business facts shared by metadata, structured data, the sitemap and robots. */
export const site = {
  url: "https://www.carmeloslandscaping.com",
  name: "Carmelo’s Landscaping",
  legalName: "Carmelo's Landscaping LLC",
  description:
    "Landscaping, landscape design, planting and seasonal cleanups in Coatesville, Downingtown, Exton, Chester Springs and across Chester County, PA. Request a quote online.",
  phone: "+16107622705",
  email: "office@carmelolandscaping.com",
  county: "Chester County, PA",
  towns: ["Coatesville", "Downingtown", "Exton", "Chester Springs"],
};

/** The towns as running text: "Coatesville, Downingtown, Exton and Chester Springs". */
export const townList = `${site.towns.slice(0, -1).join(", ")} and ${site.towns.at(-1)}`;

/** "Coatesville, Downingtown, Exton, Chester Springs and across Chester County, PA" */
export const serviceArea = `${site.towns.join(", ")} and across ${site.county}`;

/** Service pages, in menu order. Used by structured data on the home page. */
export const services = [
  { name: "Landscaping", path: "/services/landscaping" },
  // { name: "Hardscaping & Outdoor Living", path: "/services/hardscaping" },
  { name: "Landscape Design", path: "/services/landscape-design" },
  { name: "Planting & Plant Installation", path: "/services/planting" },
  { name: "Spring & Fall Cleanups", path: "/services/cleanups" },
  { name: "Landscape Maintenance", path: "/services/maintenance" },
  { name: "On-Demand Property Services", path: "/services/on-demand" },
];

const businessId = `${site.url}/#business`;

const areaServed = [
  { "@type": "AdministrativeArea", name: site.county },
  ...site.towns.map((town) => ({ "@type": "City", name: `${town}, PA` })),
];

/**
 * Structured data for the business and the website, for the home page.
 * When the business has a Google Business Profile or social pages, list
 * their URLs in a `sameAs` array on the business.
 */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: site.name,
      legalName: site.legalName,
      description: site.description,
      url: site.url,
      telephone: site.phone,
      email: site.email,
      logo: `${site.url}/logo.webp`,
      image: `${site.url}/og-image.jpg`,
      areaServed,
      makesOffer: services.map(({ name, path }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, url: `${site.url}${path}` },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      publisher: { "@id": businessId },
    },
  ],
};

/** Structured data for one service page: the service and its breadcrumb trail. */
export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: name,
        description,
        url,
        provider: {
          "@type": "HomeAndConstructionBusiness",
          "@id": businessId,
          name: site.name,
          url: site.url,
          telephone: site.phone,
        },
        areaServed,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Carmelo’s Landscaping logo above a flagstone patio with stone benches, framed by trees",
};

/**
 * Full metadata for one page. Next.js replaces a parent's `openGraph` and
 * `twitter` objects instead of merging them, so each page needs a complete set.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
