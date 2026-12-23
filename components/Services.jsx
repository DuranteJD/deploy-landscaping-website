import Image from "next/image";
import Link from "next/link";
import { serviceArea } from "@/lib/site";

const services = [
    {
    title: "Landscaping",
    image: "/landscaping.jpg",
    alt: "Mowed lawn under tall shade trees beside a pond and planted beds",
    description:
      "From refreshing existing beds to larger renovations, we handle bed installation, mulch and decorative stone, shrub and hedge trimming, sod, and seasonal cleanups to bring your property back to life.",
    href: "/services/landscaping",
    cta: "Landscaping Info",
  },
  {
    title: "Planting",
    image: "/planting.jpg",
    alt: "Black-eyed Susans, lavender and purple flowers planted along a white picket fence",
    description:
      "The right plants change the look and feel of your property. We select and install shrubs, perennials, foundation plantings, and privacy screening that suit your sunlight, layout, and home.",
    href: "/services/planting",
    cta: "Planting Info",
  },
    {
    title: "Landscape Design",
    image: "/landscape-design.jpg",
    alt: "Rock-lined stream bed with rounded evergreen shrubs and a red Japanese maple beside a stone house",
    description:
      "A beautiful landscape starts with a plan. We help you explore your property's layout, plant selection, and outdoor living concepts before installation begins, so the result fits your style and your budget.",
    href: "/services/landscape-design",
    cta: "Landscape Design Info",
  },
  // Hardscaping is hidden for now. Uncomment to bring the card back.
  /*
  {
    title: "Hardscaping",
    image: "/hardscaping.jpg",
    alt: "Flagstone patio with stone benches and a center planter, framed by trees and shade plants",
    description:
      "Patios, paver and stone walkways, garden paths, and decorative stone features add structure and function to your yard, creating outdoor spaces you will enjoy for many years.",
    href: "/services/hardscaping",
    cta: "Hardscaping Info",
  },
  */
  {
    title: "Spring & Fall Cleanups",
    image: "/leaf-removal.jpg",
    alt: "Autumn leaves covering a lawn under trees",
    description:
      "Seasonal cleanups keep your property neat and ready for the changing seasons, with leaf and debris removal, landscape bed cleanup, seasonal trimming, and beds prepared for fresh mulch or new plantings.",
    href: "/services/cleanups",
    cta: "Cleanup Info",
  },
  {
    title: "Landscape Maintenance",
    image: "/maint-page.jpg",
    alt: "String trimmer cutting grass",
    description:
      "Maintaining an attractive property takes regular attention. From trimming overgrown shrubs to refreshing landscape beds, we help keep residential and commercial outdoor spaces looking their best.",
    href: "/services/maintenance",
    cta: "Maintenance Info",
  },
  {
    title: "On-Demand Services",
    image: "/hardscaping.jpg",
    alt: "Flagstone patio with stone benches and a center planter, framed by trees and shade plants",
    description:
      "Need help with your property without a recurring maintenance plan? We offer individual visits throughout the year for seasonal trimming, garden bed maintenance, brush removal, outdoor cleanups, and yard waste hauling.",
    href: "/services/on-demand",
    cta: "On-Demand Info",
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
            Professional landscaping for homes and businesses in {serviceArea}.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {services.map((service) => (
            <div key={service.title} className="flex flex-col ">
              {/* Image */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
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
