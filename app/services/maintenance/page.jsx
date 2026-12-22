import React from "react";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Landscape Maintenance in Chester County, PA | Carmelo’s Landscaping",
  description:
    "Landscape maintenance and outdoor improvements for homes and businesses in Chester County, PA: trimming, bed refreshes, clearing and lawn improvements.",
  path: "/services/maintenance",
});

const services = [
  "Shrub and hedge trimming",
  "Refreshing existing landscape beds",
  "Removal of unwanted shrubs and vegetation",
  "Landscape clearing and overgrowth cleanup",
  "Sod installation and lawn improvements",
  "General outdoor property maintenance",
];

const page = () => {
  return (
    <div>
      <JsonLd
        data={serviceJsonLd({
          name: "Landscape Maintenance & Property Improvements",
          description: metadata.description,
          path: "/services/maintenance",
        })}
      />
      {/* Intro */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Landscape Maintenance &amp; Property Improvements in Chester County, PA
          </h1>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="text-2xl leading-relaxed md:text-[1.75rem]">
              Maintaining an attractive property takes regular attention.
            </p>
            <p className="mt-10">
              From trimming overgrown shrubs to refreshing landscape beds,
              Carmelo’s Landscaping offers services that help keep outdoor
              spaces looking their best.
            </p>
            <p className="mt-6">
              We work with residential and commercial customers on a variety
              of landscaping and outdoor improvement projects.
            </p>
          </div>
        </div>
      </section>

      {/* Image band (reuses an existing photo) */}
      <section className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/maint-page.jpg"
          alt="Weed wacker hitting grass"
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
      </section>

      {/* Services list */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl md:text-[1.75rem]">
            Maintenance and improvement services can include:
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
            <p>
              If you have a project that falls outside our standard service
              list, reach out to discuss the details and determine whether we
              can accommodate your needs.
            </p>
        <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className='btn btn-primary rounded-none mt-6'> Get Quote </a>
            <p className="mt-6">
              Call Carmelo’s Landscaping at{" "}
              <a className="underline" href="tel:+16107622705">(610) 762-2705</a>{" "}
              or email us at{" "}
              <a className="underline" href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a>{" "}
              to tell us about your project.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
