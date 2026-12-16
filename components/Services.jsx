import Link from "next/link";

const services = [
    {
    title: "Landscaping",
    image: "/Home-Page-Landscaping.jpeg",
    alt: "Round flower beds edged in white stone beside a paver walkway",
    description:
      "From refreshing existing beds to larger renovations, we handle bed installation, mulch and decorative stone, shrub and hedge trimming, sod, and seasonal cleanups to bring your property back to life.",
    href: "/services/landscaping",
    cta: "Landscaping Info",
  },
  {
    title: "Planting",
    image: "/Home-Page-Planting.webp",
    alt: "Evergreens, foxgloves, and shrubs in a freshly mulched bed",
    description:
      "The right plants change the look and feel of your property. We select and install shrubs, perennials, foundation plantings, and privacy screening that suit your sunlight, layout, and home.",
    href: "/services/planting",
    cta: "Planting Info",
  },
    {
    title: "Landscape Design",
    image: "/Home-Page-LandscapeDesign.jpg",
    alt: "Garden with a lily pond, small waterfall, and patio seating among flower beds",
    description:
      "A beautiful landscape starts with a plan. We help you explore your property's layout, plant selection, and outdoor living concepts before installation begins, so the result fits your style and your budget.",
    href: "/services/landscape-design",
    cta: "Landscape Design Info",
  },
  {
    title: "Hardscaping",
    image: "/Home-Page-Hardscaping.jpeg",
    alt: "Paver patio and stepping stones set in gravel beside a garden bed",
    description:
      "Patios, paver and stone walkways, garden paths, and decorative stone features add structure and function to your yard, creating outdoor spaces you will enjoy for many years.",
    href: "/services/hardscaping",
    cta: "Hardscaping Info",
  },
  {
    title: "Spring & Fall Cleanups",
    image: "/lawn-2.webp",
    alt: "Home with a striped lawn and mature trees",
    description:
      "Seasonal cleanups keep your property neat and ready for the changing seasons, with leaf and debris removal, landscape bed cleanup, seasonal trimming, and beds prepared for fresh mulch or new plantings.",
    href: "/services/cleanups",
    cta: "Cleanup Info",
  },
  {
    title: "Landscape Maintenance",
    image: "/lawn-3.webp",
    alt: "Neatly kept front lawn and landscape beds",
    description:
      "Maintaining an attractive property takes regular attention. From trimming overgrown shrubs to refreshing landscape beds, we help keep residential and commercial outdoor spaces looking their best.",
    href: "/services/maintenance",
    cta: "Maintenance Info",
  },
];

export default function Services({ heading = "Our Services" }) {
  return (
    <section className="px-6 py-12 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            {heading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-neutral-600">
            Professional landscaping for homes and businesses across Chester
            County, PA.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {services.map((service) => (
            <div key={service.title} className="flex flex-col ">
              {/* Image */}
             <div className="h-48 w-full overflow-hidden">
  <img
    src={service.image}
    alt={service.alt}
    className="h-full w-full object-cover"
  />
</div>

              {/* Heading */}
              <h3 className="mt-8 text-2xl uppercase text-neutral md:text-[1.75rem]">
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
