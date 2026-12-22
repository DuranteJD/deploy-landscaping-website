import Script from "next/script";
import Hero from "../components/Hero";
import Services from "../components/Services";
import JsonLd from "../components/JsonLd";
import { homeJsonLd, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Carmelo’s Landscaping | Landscaping in Chester County, PA",
  description: site.description,
  path: "/",
});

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

      <div className="py-24 px-10 blootrue-widget-0lTGlBfssJLd"></div>
      {/* Load after hydration: the widget adds attributes to the div above. */}
      <Script
        src="https://api.blootrue.com/api/widgets/platform.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
