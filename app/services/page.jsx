import React from 'react'
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const page = () => {
  return (
    <div>
      <Navbar />
    <section className="bg-neutral-50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-raleway)] text-3xl font-bold tracking-[0.08em] text-neutral-900 md:text-4xl">
            Services for every season
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-500">
            Keeping your home or place of business running, from the first snowfall
            to the last leaf.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* Winter */}
          <article className="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-white/5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            >
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M3 10l3.5.5L7 14M21 14l-3.5-.5L17 10M3 14l3.5-.5L7 10M21 10l-3.5.5L17 14" />
            </svg>

            <div className="relative flex h-full flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2" />
                </svg>
              </span>

              <p className="mt-8 text-sm font-semibold text-blue-300">
                Commercial &amp; Residential
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-raleway)] text-3xl font-bold leading-tight tracking-[0.06em]">
                Snow removal
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Snow plowing and salt services that keep your driveway, lot, and
                walkways clear and safe all winter.
              </p>

              <ul className="mt-8 space-y-3 border-t border-white/10 pt-8">
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Sand
                </li>
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Salt
                </li>
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Sidewalks
                </li>
              </ul>
            </div>
          </article>

          {/* Spring */}
          <article className="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-white/5"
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

            <div className="relative flex h-full flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22v-9" />
                  <path d="M12 13c0-4-3-7-8-7 0 5 3 7 8 7z" />
                  <path d="M12 11c0-3 2-6 8-6 0 4-3 6-8 6z" />
                </svg>
              </span>

              <p className="mt-8 text-sm font-semibold text-green-300">Spring</p>
              <h3 className="mt-2 font-[family-name:var(--font-raleway)] text-3xl font-bold leading-tight tracking-[0.06em]">
                Spring clean ups
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Get your property ready for the growing season with a fresh start
                and fresh mulch.
              </p>

              <ul className="mt-8 space-y-3 border-t border-white/10 pt-8">
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  Season clean ups
                </li>
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  Mulching install
                </li>
              </ul>
            </div>
          </article>

          {/* Summer */}
          <article className="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-white/5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>

            <div className="relative flex h-full flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </span>

              <p className="mt-8 text-sm font-semibold text-amber-300">Summer</p>
              <h3 className="mt-2 font-[family-name:var(--font-raleway)] text-3xl font-bold leading-tight tracking-[0.06em]">
                Lawn care
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Regular maintenance that keeps your lawn and landscape looking
                sharp all summer long.
              </p>

              <ul className="mt-8 space-y-3 border-t border-white/10 pt-8">
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Lawn mowing service
                </li>
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Grounds keeping
                </li>
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Shrub trimming
                </li>
              </ul>
            </div>
          </article>

          {/* Fall */}
          <article className="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-white/5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 19C5 10 10 4 20 4c0 10-5 15-13 15" />
              <path d="M5 19L14 10" />
            </svg>

            <div className="relative flex h-full flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 19C5 10 10 4 20 4c0 10-5 15-13 15" />
                  <path d="M5 19L14 10" />
                </svg>
              </span>

              <p className="mt-8 text-sm font-semibold text-orange-300">Fall</p>
              <h3 className="mt-2 font-[family-name:var(--font-raleway)] text-3xl font-bold leading-tight tracking-[0.06em]">
                Fall clean ups
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Clear the leaves and debris so your property is ready for winter.
              </p>

              <ul className="mt-8 space-y-3 border-t border-white/10 pt-8">
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                  Leaf clean ups
                </li>
                <li className="flex items-center gap-3 text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                  Season clean ups
                </li>
              </ul>
            </div>
          </article>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="btn btn-lg btn-primary"
          >
            Request a free quote
          </a>
        </div>
      </div>
    </section>
      <Footer />
    </div>
  )
}

export default page
