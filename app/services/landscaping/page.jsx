import React from "react";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Landscaping in Chester County, PA | Carmelo’s Landscaping",
  description:
    "Landscape bed installation, mulch and decorative stone, shrub trimming, sod and overgrowth removal for homes and businesses in Chester County, PA.",
  path: "/services/landscaping",
});

const page = () => {
  const services = [
  "Landscape bed installation and renovation",
  "Mulching and decorative stone installation",
  "Shrub and hedge trimming",
  "Removal of unwanted shrubs and vegetation",
  "Landscape clearing and overgrowth cleanup",
  "Sod installation and lawn improvements",
  "Spring and fall cleanups",
  "General outdoor property maintenance",
];
  return (
      <div>
        <JsonLd
          data={serviceJsonLd({
            name: "Landscaping",
            description: metadata.description,
            path: "/services/landscaping",
          })}
        />
      {/* Intro */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Landscaping in Chester County, PA
          </h1>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="text-2xl leading-relaxed md:text-[1.75rem]">
              Transform your property’s appearance with professional landscaping
              services from Carmelo’s Landscaping.
            </p>
            <p className="mt-10">
              From refreshing existing landscape beds to completing larger
              outdoor improvements, we help create clean, attractive spaces that
              complement your home or business.
            </p>
            <p className="mt-6">
              Our landscaping services can include removing unwanted shrubs and
              overgrown vegetation, preparing landscape beds, installing mulch
              and decorative stone, and updating existing landscape areas.
              Whether you need a simple refresh or a more extensive landscape
              renovation, we can help bring your property back to life.
            </p>
          </div>
        </div>
      </section>

      {/* Image band (optional, reuses an existing home page photo) */}
      <section className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/landscaping.jpg"
          alt="Mowed lawn under tall shade trees beside a pond and planted beds"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Services list */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl md:text-[1.75rem]">
            Our landscaping services include:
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
            Every property is different. Contact us to discuss your project and
            find out how we can help improve your outdoor space.
          </p>
          <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className='btn btn-primary rounded-none mt-6'> Get Quote </a>
            <p className="mt-6">
              Call Carmelo’s Landscaping at <a className='underline' href="tel:+16107622705">(610) 762-2705</a> or email us at <a className='underline' href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a> to request an estimate.
            </p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default page;
