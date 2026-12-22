import React from "react";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Landscape Design in Chester County, PA | Carmelo’s Landscaping",
  description:
    "Landscape design in Chester County, PA: bed layouts, plant selection and outdoor living concepts planned around your property and budget.",
  path: "/services/landscape-design",
});

const page = () => {
  const services = [
  "Front yard and backyard landscape concepts",
  "Plant and shrub selection",
  "Landscape bed layouts",
  "Garden and planting plans",
  "Outdoor living space concepts",
  "Landscape renovation planning",
  "Material and color coordination",
  "Planning for new landscaping and hardscaping",
];
  return (
  <div>
    <JsonLd
      data={serviceJsonLd({
        name: "Landscape Design",
        description: metadata.description,
        path: "/services/landscape-design",
      })}
    />
      {/* Intro */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Landscape Design in Chester County, PA
          </h1>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="text-2xl leading-relaxed md:text-[1.75rem]">
              A beautiful landscape starts with a plan.
            </p>
            <p className="mt-10">
              Our landscape design services help you explore ways to improve
              your property’s layout, appearance, and functionality before
              installation begins.
            </p>
            <p className="mt-6">
              Whether you have a clear vision or need help deciding where to
              start, we can work with you to develop landscaping ideas that suit
              your preferences, property, and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Image band (optional, reuses a home page photo) */}
      <section className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/landscape-design.jpg"
          alt="Rock-lined stream bed with rounded evergreen shrubs and a red Japanese maple beside a stone house"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Services list */}
      <section className="px-12 py-24 md:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl md:text-[1.75rem]">
            Landscape design and planning can include:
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
              We consider how the different elements of your outdoor space work
              together to create a cohesive look. From simple landscape updates
              to larger transformations, we can help you plan your next project.
            </p>

            
            <p className="mt-6">
              Have an idea for your property? Contact us to discuss your vision
              and explore the possibilities.
            </p>
             <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className='btn btn-primary rounded-none mt-6'> Get Quote </a>
            <p className="mt-6">
              Call Carmelo’s Landscaping at <a className='underline' href="tel:+16107622705">(610) 762-2705</a> or email us at <a className='underline' href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a> to discuss your landscape design ideas
              and request a project estimate.
            </p>
  
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
