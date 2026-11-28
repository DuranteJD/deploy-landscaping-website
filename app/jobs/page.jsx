import React from 'react'
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const page = () => {
  return (
    <div>
      <Navbar />
        <section id="hiring" className="bg-neutral-50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-raleway)] text-3xl font-bold tracking-[0.08em] text-neutral-900 md:text-4xl">
            We&apos;re Hiring!
          </h2>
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
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
                  <path d="M16 3.1a4 4 0 0 1 0 7.8" />
                </svg>
              </span>

              <h3 className="mt-8 font-[family-name:var(--font-raleway)] text-3xl font-bold leading-tight tracking-[0.06em]">
                Join Our Team
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                If you&apos;re interested in one of our open positions, start by
                applying here and attaching your resume.
              </p>
            </div>
          </aside>

          {/* Form */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 md:p-10 lg:col-span-3">
            <h3 className="font-[family-name:var(--font-raleway)] text-2xl font-bold tracking-[0.06em] text-neutral-900">
              Apply Now
            </h3>

            <form
              action="https://formspree.io/f/YOUR_FORM_ID"
              method="POST"
              encType="multipart/form-data"
              className="mt-8 space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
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
                  className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Email<span className="text-green-700">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="resume"
                  className="block text-sm font-semibold text-neutral-700"
                >
                  Attach resume
                </label>
                <input
                  id="resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="mt-2 block w-full cursor-pointer rounded-md border border-neutral-300 bg-white text-sm text-neutral-600 file:mr-4 file:cursor-pointer file:border-0 file:bg-success hover:file:bg-success/75 hover:bg-gray-100 file:px-5 file:py-3 file:font-semibold file:text-white focus:outline-none focus:ring-2 focus:ring-green-700/20"
                />
              </div>

              <button
                type="submit"
                className="w-full btn btn-success btn-lg"
              >
                Submit application
              </button>

              <p className="text-center text-xs leading-5 text-neutral-500">
                This site is protected by reCAPTCHA and the Google{" "}
                <a
                  href="https://policies.google.com/privacy"
                  className="text-green-700 underline hover:text-green-800"
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/terms"
                  className="text-green-700 underline hover:text-green-800"
                >
                  Terms of Service
                </a>{" "}
                apply.
              </p>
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
