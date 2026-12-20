import type { Metadata } from "next";

/** Business facts shared by metadata, structured data, the sitemap and robots. */
export const site = {
  url: "https://carmeloslandscaping.com",
  name: "Carmelo’s Landscaping",
  legalName: "Carmelo's Landscaping LLC",
  description:
    "Landscaping, landscape design, planting, hardscaping and seasonal cleanups for homes and businesses in Chester County, PA. Request a quote online.",
  phone: "+16107622705",
  email: "office@carmelolandscaping.com",
  county: "Chester County, PA",
  towns: ["Coatesville", "Downingtown", "Exton", "Chester Springs"],
};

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
