import Image from "next/image";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Services from "../components/Services";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <section className="px-12 py-12 md:py-16 bg-base-200">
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
                goal is to enhance the exterior of your home, raise your
                property value, and beautify your whole neighborhood.
              </p>
            </div>

            <div className="mx-auto max-w-lg">
              <h3 className="text-2xl">Customer Satisfaction Guaranteed</h3>
              <p className="mt-10">
                Your satisfaction is our priority and we strive to provide a
                service we are proud of. We start every project by providing a
                thorough consultation to understand your goals and the needs of
                the project. We do this to guarantee that the project is
                completed according to your preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGES */}
      <section className="">
        {/* "No image open" state. Selecting another radio closes any open modal */}
        <input
          type="radio"
          name="gallery"
          id="g-none"
          className="hidden"
          defaultChecked
        />

        {/* Thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-3 h-80">
          <label
            htmlFor="g-1"
            className="group relative block cursor-zoom-in overflow-hidden"
          >
            <img
              src="/lawn-1.webp"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
              <div>
                <span className="badge badge-primary">Landscape design</span>
                <p className="mt-2 font-semibold">Rock garden &amp; walkway</p>
              </div>
            </div>
          </label>

          <label
            htmlFor="g-2"
            className="group relative block cursor-zoom-in overflow-hidden"
          >
            <img
              src="/lawn-2.webp"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
              <div>
                <span className="badge badge-primary">Lawn care</span>
                <p className="mt-2 font-semibold">Striped lawn mowing</p>
              </div>
            </div>
          </label>

          <label
            htmlFor="g-3"
            className="group relative block cursor-zoom-in overflow-hidden"
          >
            <img
              src="/lawn-3.webp"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
              <div>
                <span className="badge badge-primary">Grounds keeping</span>
                <p className="mt-2 font-semibold text-white">
                  Lawn &amp; bed maintenance
                </p>
              </div>
            </div>
          </label>
        </div>

        {/* Modal 1 */}
        <input type="radio" name="gallery" id="g-1" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-5xl p-0">
            <img src="/lawn-1.webp" className="w-full" />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <span className="badge badge-success">Landscape design</span>
                <p className="mt-2 font-semibold">Rock garden &amp; walkway</p>
              </div>
              <div className="join">
                <label
                  htmlFor="g-3"
                  className="btn join-item"
                  aria-label="Previous photo"
                >
                  ‹
                </label>
                <label
                  htmlFor="g-2"
                  className="btn join-item"
                  aria-label="Next photo"
                >
                  ›
                </label>
              </div>
            </div>
            <label
              htmlFor="g-none"
              className="btn btn-circle btn-sm absolute right-3 top-3"
              aria-label="Close"
            >
              ✕
            </label>
          </div>
          <label className="modal-backdrop" htmlFor="g-none">
            Close
          </label>
        </div>

        {/* Modal 2 */}
        <input type="radio" name="gallery" id="g-2" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-5xl p-0">
            <img
              src="/lawn-2.webp"
              alt="Home with a freshly mowed striped lawn and mature trees"
              className="w-full"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <span className="badge badge-success">Lawn care</span>
                <p className="mt-2 font-semibold">Striped lawn mowing</p>
              </div>
              <div className="join">
                <label
                  htmlFor="g-1"
                  className="btn join-item"
                  aria-label="Previous photo"
                >
                  ‹
                </label>
                <label
                  htmlFor="g-3"
                  className="btn join-item"
                  aria-label="Next photo"
                >
                  ›
                </label>
              </div>
            </div>
            <label
              htmlFor="g-none"
              className="btn btn-circle btn-sm absolute right-3 top-3"
              aria-label="Close"
            >
              ✕
            </label>
          </div>
          <label className="modal-backdrop" htmlFor="g-none">
            Close
          </label>
        </div>

        {/* Modal 3 */}
        <input type="radio" name="gallery" id="g-3" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-5xl p-0">
            <img
              src="/lawn-3.webp"
              alt="Neatly mowed lawn with landscaped beds along the walkway"
              className="w-full"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <span className="badge badge-success">Grounds keeping</span>
                <p className="mt-2 font-semibold">Lawn &amp; bed maintenance</p>
              </div>
              <div className="join">
                <label
                  htmlFor="g-2"
                  className="btn join-item"
                  aria-label="Previous photo"
                >
                  ‹
                </label>
                <label
                  htmlFor="g-1"
                  className="btn join-item"
                  aria-label="Next photo"
                >
                  ›
                </label>
              </div>
            </div>
            <label
              htmlFor="g-none"
              className="btn btn-circle btn-sm absolute right-3 top-3"
              aria-label="Close"
            >
              ✕
            </label>
          </div>
          <label className="modal-backdrop" htmlFor="g-none">
            Close
          </label>
        </div>
      </section>

      <Footer />
    </div>
  );
}
