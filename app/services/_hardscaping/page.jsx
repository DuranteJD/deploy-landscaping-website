import React from "react";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Hardscaping & Patios in Chester County, PA | Carmelo’s Landscaping",
  description:
    "Patios, paver and stone walkways, garden paths, edging and hardscape repairs that add structure to your outdoor space in Chester County, PA.",
  path: "/services/hardscaping",
});

const page = () => {
  const projects = [
  "Patio installation",
  "Paver and stone walkways",
  "Decorative stone features",
  "Landscape edging and borders",
  "Garden paths",
  "Outdoor living area improvements",
  "Hardscape repairs and updates",
  "Landscaping around existing patios and walkways",
];
  return (
    <div>
      <JsonLd
        data={serviceJsonLd({
          name: "Hardscaping & Outdoor Living",
          description: metadata.description,
          path: "/services/hardscaping",
        })}
      />
      {/* Intro */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Hardscaping &amp; Outdoor Living in Chester County, PA
          </h1>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="text-2xl leading-relaxed md:text-[1.75rem]">
              Hardscaping adds structure, function, and visual appeal to your
              outdoor space.
            </p>
            <p className="mt-10">
              Features such as patios, walkways, and stone elements can
              complement your landscaping while making your property more
              enjoyable and accessible.
            </p>
            <p className="mt-6">
              Whether you’re interested in creating a place to relax outdoors or
              improving the walkways around your home, we can discuss
              hardscaping options that complement your landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Image band (optional, reuses a home page photo) */}
      <section className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/hardscaping.jpg"
          alt="Flagstone patio with stone benches and a center planter, framed by trees and shade plants"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Projects list */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl md:text-[1.75rem]">
            Hardscaping projects may include:
          </h2>

          <ul className="mx-auto mt-16 grid max-w-4xl gap-x-12 gap-y-6 text-left md:grid-cols-2">
            {projects.map((project) => (
              <li
                key={project}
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
                <span>{project}</span>
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-20 max-w-3xl">
            <p>
              We consider the layout of your property and how your hardscaping
              will work with surrounding plants, landscape beds, and outdoor
              areas.
            </p>
              <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className='btn btn-primary rounded-none mt-6'> Get Quote </a>
            <p className="mt-6">
              Call Carmelo’s Landscaping at <a className='underline' href="tel:+16107622705">(610) 762-2705</a> or email us at <a className='underline' href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a> to discuss your hardscaping ideas
              and request a project estimate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
