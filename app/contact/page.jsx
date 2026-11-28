import React from 'react'
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const page = () => {

   const field =
    "mt-2 w-full rounded-md border border-neutral-300 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20";
  const label = "block text-sm font-semibold text-neutral-700";
  return (
    <div>
      <Navbar />
      <section id="contact" className="bg-neutral-50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-raleway)] text-3xl font-bold tracking-[0.08em] text-neutral-900 md:text-4xl">
            Get in Touch!
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-500">
            We strive to be in constant communication with our customers until
            the job is done. If you have questions or special requests, just drop
            us a line.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Info panel */}
          <aside className="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-white lg:col-span-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 text-white/5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22v-9" />
              <path d="M12 13c0-4-3-7-8-7 0 5 3 7 8 7z" />
              <path d="M12 11c0-3 2-6 8-6 0 4-3 6-8 6z" />
            </svg>

            <div className="relative">
              <h3 className="font-[family-name:var(--font-raleway)] text-2xl font-bold tracking-[0.06em]">
                Carmelo&apos;s landscaping services
              </h3>

              <p className="mt-6 leading-7 text-slate-300">
                To get a free quote, send yard measurements and a description of
                your project along with any pictures of your yard so that we can
                provide you with a more accurate quote.
              </p>

              <p className="mt-4 leading-7 text-slate-300">
                Contact us at your convenience with any questions. We look
                forward to working with you!
              </p>

              <div className="mt-10 border-t border-white/10 pt-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </span>
                  <h4 className="font-[family-name:var(--font-raleway)] text-xl font-bold tracking-[0.06em]">
                    Hours
                  </h4>
                </div>

                <ul className="mt-6 space-y-3">
                  <li className="flex justify-between gap-4 text-slate-100">
                    <span>Monday - Friday</span>
                    <span className="text-slate-300">7am - 5pm</span>
                  </li>
                  <li className="flex justify-between gap-4 text-slate-100">
                    <span>Saturday</span>
                    <span className="text-slate-300">By appointment</span>
                  </li>
                  <li className="flex justify-between gap-4 text-slate-100">
                    <span>Sunday</span>
                    <span className="text-slate-300">Closed</span>
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 md:p-10 lg:col-span-3">
            <form
              action="https://formspree.io/f/YOUR_FORM_ID"
              method="POST"
              className="space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-neutral-700"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Smith"
                    className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-neutral-700"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(000) 000-0000"
                    className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="property"
                    className="block text-sm font-semibold text-neutral-700"
                  >
                    Property type
                  </label>
                  <select
                    id="property"
                    name="property"
                    defaultValue=""
                    className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    <option>Residential</option>
                    <option>Commercial</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-neutral-700"
                  >
                    Service needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    <option>Snow service</option>
                    <option>Season clean ups</option>
                    <option>Mulching install</option>
                    <option>Grounds keeping</option>
                    <option>Lawn mowing service</option>
                    <option>Leaf clean ups</option>
                    <option>Shrub trimming</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="measurements"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Yard measurements
                </label>
                <input
                  id="measurements"
                  name="measurements"
                  type="text"
                  placeholder="Approximate size of the area"
                  className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Project description
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project and any special requests."
                  className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <button
                type="submit"
                className="btn btn-lg btn-success"
              >
                Get a free quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
      <Footer />
    </div>
  )
}

export default page
