import Script from "next/script";
import Hero from "../components/Hero";
import Services from "../components/Services";
import JsonLd from "../components/JsonLd";
import { homeJsonLd, pageMetadata, serviceArea, site, townList } from "@/lib/site";

export const metadata = pageMetadata({
  title:
    "Chester County Landscaping in Coatesville, Downingtown, Exton & Chester Springs | Carmelo’s Landscaping",
  description: site.description,
  path: "/",
});

const faqs = [
  {
    question: "What areas do you serve?",
    answer: (
      <>
        We serve {townList}, along with the surrounding communities in
        Chester County, PA. If you’re nearby and not sure whether we cover
        your property, give us a call.
      </>
    ),
  },
  {
    question: "Do you work with businesses as well as homes?",
    answer:
      "Yes. We provide landscaping, landscape design, planting, hardscaping, seasonal cleanups and maintenance for both residential and commercial properties.",
  },
  {
    question: "How do I get a quote?",
    answer: (
      <>
        <a
          className="underline"
          href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new"
        >
          Request a quote online
        </a>
        , call{" "}
        <a className="underline" href="tel:+16107622705">
          (610) 762-2705
        </a>{" "}
        or email{" "}
        <a className="underline" href="mailto:office@carmelolandscaping.com">
          office@carmelolandscaping.com
        </a>
        .
      </>
    ),
  },
];

export default function Home() {
  return (
    <div>
      <JsonLd data={homeJsonLd} />
      <Hero />
      <Services />
      <section className="px-10 py-12 md:py-24 bg-base-200">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            About Us
          </h2>

          <div className="mx-auto mt-16 max-w-4xl">
            <h3 className="text-2xl md:text-[1.75rem]">
              What We Do and Who We Serve
            </h3>
            <p className="mt-10">
              Carmelo’s Landscaping provides reliable landscaping, landscape
              design, planting, and hardscaping services throughout Chester
              County, Pennsylvania. From landscape installations and mulch to
              seasonal cleanups and outdoor improvements, we help homeowners and
              businesses enhance their properties with quality workmanship and
              attention to detail.
            </p>
            <p className="mt-4 font-bold">
              Proudly serving Coatesville, Downingtown, Exton, Chester Springs,
              and surrounding areas.{" "}
            </p>
          </div>

          <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-20">
            <div className="mx-auto max-w-lg">
              <h3 className=" text-2xl">We Care About the Details</h3>
              <p className="mt-10">
                Our company pays special attention to the details of every
                project to ensure the complete satisfaction of each client. Our
                goal is to enhance the exterior of your home, improve your
                property’s curb appeal, and beautify your whole neighborhood.
              </p>
            </div>

            <div className="mx-auto max-w-lg">
              <h3 className="text-2xl">Focused on Your Satisfaction</h3>
              <p className="mt-10">
                Your satisfaction is our priority and we strive to provide a
                service we are proud of. We start every project by providing a
                thorough consultation to understand your goals and the needs of
                the job, so the finished project reflects your preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-10 py-12 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
            Areas We Serve
          </h2>
          <p className="mx-auto mt-16 max-w-4xl text-2xl md:text-[1.75rem]">
            Landscaping in {serviceArea}
          </p>
          <p className="mx-auto mt-10 max-w-3xl">
            Carmelo’s Landscaping works on homes and businesses throughout
            Chester County, Pennsylvania, with regular work in {townList}{" "}
            and the surrounding communities.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl md:mt-24">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-base-300 py-8">
              <h3 className="text-xl">{faq.question}</h3>
              <p className="mt-4">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="py-24 px-10 blootrue-widget-0lTGlBfssJLd"></div>
      {/* Load after hydration: the widget adds attributes to the div above. */}
      <Script
        src="https://api.blootrue.com/api/widgets/platform.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
