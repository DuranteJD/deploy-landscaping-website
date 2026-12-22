import React from "react";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Planting in Chester County, PA | Carmelo’s Landscaping",
  description:
    "Shrubs, perennials, small trees, foundation plantings and privacy screening, selected and installed for your property in Chester County, PA.",
  path: "/services/planting",
});

const services = [
  "Shrub and ornamental plant installation",
  "Flower and perennial planting",
  "Small tree installation",
  "Foundation plantings",
  "Privacy and screening plantings",
  "New planting beds",
  "Plant replacement and landscape updates",
  "Soil preparation and planting bed improvements",
];

const page = () => {
  return (
    <div>
      <JsonLd
        data={serviceJsonLd({
          name: "Planting & Plant Installation",
          description: metadata.description,
          path: "/services/planting",
        })}
      />
      {/* Intro */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Planting &amp; Plant Installation in Chester County, PA
          </h1>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="text-2xl leading-relaxed md:text-[1.75rem]">
              The right plants can completely change the look and feel of your
              property.
            </p>
            <p className="mt-10">
              Whether you’re adding color to your front yard, creating privacy
              in your backyard, or updating outdated landscape beds, Carmelo’s
              Landscaping can help you select and install plants that
              complement your space.
            </p>
            <p className="mt-6">
              We consider your property’s layout, sunlight, and overall
              appearance when planning planting projects. Our goal is to create
              attractive landscape areas that fit naturally with your home or
              business.
            </p>
          </div>
        </div>
      </section>

      {/* Image band (optional, reuses a home page photo) */}
      <section className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/planting.jpg"
          alt="Black-eyed Susans, lavender and purple flowers planted along a white picket fence"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Services list */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl md:text-[1.75rem]">
            Our planting services can include:
          </h2>

          <ul className="mx-auto mt-16 grid max-w-4xl gap-x-12 gap-y-6 text-left md:grid-cols-2">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-start gap-4 border-b border-base-300 pb-6"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mt-1 h-5 w-5 shrink-0 text-[#6b8e23]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{service}</span>
              </li>
            ))}
          </ul>
<div className="mx-auto mt-20 max-w-3xl">
          <p className="mx-auto mt-20 max-w-3xl">
            From a few new plants to a complete planting refresh, we can help
            you create a landscape that adds color, character, and curb appeal
            to your property.
          </p>
    <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className='btn btn-primary rounded-none mt-6'> Get Quote </a>
            <p className="mt-6">
              Call Carmelo’s Landscaping at <a className='underline' href="tel:+16107622705">(610) 762-2705</a> or email us at <a className='underline' href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a> to request a project estimate.
            </p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default page;
