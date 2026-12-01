import Link from "next/link";

const services = [
    {
    title: "Landscaping",
    image: "/Home-Page-Landscaping.jpeg",
    alt: "Lanscaping",
    description:
      "From refreshing existing beds to larger renovations, we handle bed installation, mulch and decorative stone, shrub and hedge trimming, sod, and seasonal cleanups to bring your property back to life.",
    href: "/services/landscaping",
    cta: "Landscaping Info",
  },
  {
    title: "Planting",
    image: "/Home-Page-Planting.webp",
    alt: "Ornamental grasses and landscape stone",
    description:
      "The right plants change the look and feel of your property. We select and install shrubs, perennials, foundation plantings, and privacy screening that suit your sunlight, layout, and home.",
    href: "/services/planting",
    cta: "Planting Info",
  },
    {
    title: "Landscape Design",
    image: "/Home-Page-LandscapeDesign.jpg",
    alt: "Overhead landscape plan with trees and a stone path",
    description:
      "A beautiful landscape starts with a plan. We help you explore your property's layout, plant selection, and outdoor living concepts before installation begins, so the result fits your style and your budget.",
    href: "/services/landscape-design",
    cta: "Landscape Design Info",
  },
  {
    title: "Hardscaping",
    image: "/Home-Page-Hardscaping.jpeg",
    alt: "Stone paver walkway",
    description:
      "Patios, paver and stone walkways, garden paths, and decorative stone features add structure and function to your yard, creating outdoor spaces you will enjoy for many years.",
    href: "/services/hardscaping",
    cta: "Hardscaping Info",
  },
];

export default function Services() {
  return (
    <section className="px-6 py-12 md:px-12 md:py-16 bg-base-200">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Our Services
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-neutral-600">
            Professional landscaping for homes and businesses across Chester
            County, PA.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {services.map((service) => (
            <div key={service.title} className="flex flex-col">
              {/* Image */}
             <div className="h-48 w-full overflow-hidden">
  <img
    src={service.image}
    alt={service.alt}
    className="h-full w-full object-cover"
  />
</div>

              {/* Heading */}
              <h3 className="mt-8 text-2xl font-light uppercase text-neutral md:text-[1.75rem]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-6 flex-1 leading-relaxed text-neutral-700">
                {service.description}
              </p>

              {/* Button */}
              <Link
                href={service.href}
                className="btn mt-8 w-full rounded-none bg-primary text-white hover:border-primary hover:bg-primary-75"
              >
                {service.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
