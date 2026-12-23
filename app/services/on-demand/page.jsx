import React from "react";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "On-Demand Property Services in Chester County, PA | Carmelo’s Landscaping",
  description:
    "One-time and seasonal property service visits in Chester County, PA: trimming, garden bed maintenance, brush removal, outdoor cleanups and yard waste hauling.",
  path: "/services/on-demand",
});

const services = [
  "Seasonal trimming",
  "Garden bed maintenance",
  "Brush removal",
  "Outdoor cleanups",
  "Yard waste hauling",
];

const page = () => {
  return (
    <div>
      <JsonLd
        data={serviceJsonLd({
          name: "On-Demand Property Services",
          description: metadata.description,
          path: "/services/on-demand",
        })}
      />
      {/* Intro */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            On-Demand Property Services in Chester County, PA
          </h1>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="text-2xl leading-relaxed md:text-[1.75rem]">
              Need help with your property without committing to a recurring
              maintenance plan?
            </p>
            <p className="mt-10">
              Carmelo’s Landscaping offers individual service visits throughout
              the year for homeowners, businesses and private estates.
            </p>
            <p className="mt-6">
              From seasonal trimming and garden bed maintenance to brush
              removal, outdoor cleanups and yard waste hauling, our team is
              available to help with projects both large and small.
            </p>
          </div>
        </div>
      </section>

      {/* Image band (reuses an existing photo) */}
      <section className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/hardscaping.jpg"
          alt="Flagstone patio with stone benches and a center planter, framed by trees and shade plants"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Services list */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl md:text-[1.75rem]">
            On-demand services can include:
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
              One-time visits, seasonal appointments and recurring service
              plans are available.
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
