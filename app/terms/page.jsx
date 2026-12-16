import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";

// DRAFT: have a lawyer review this page, then remove the draft notice below.

export const metadata = pageMetadata({
  title: "Terms of Service | Carmelo’s Landscaping",
  description:
    "The terms for using the Carmelo’s Landscaping website and requesting quotes for landscaping work in Chester County, PA.",
  path: "/terms",
});

const page = () => {
  return (
    <section className="px-12 py-24 md:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
          Terms of Service
        </h1>
        <p className="mt-6 font-bold">Draft: pending legal review</p>
        <p className="mt-2">Last updated December 15, 2026</p>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <p>
          These terms apply when you use this website, which is operated by
          Carmelo’s Landscaping LLC (“we”, “us”). By using the website, you
          agree to them.
        </p>

        <h2 className="mt-12 text-2xl">Our services and quotes</h2>
        <p className="mt-4">
          The service descriptions on this website are general information, not
          an offer or a guarantee that a service is available for your property.
          Requesting a quote does not create a contract or require either of us
          to go ahead with the work.
        </p>
        <p className="mt-4">
          The scope, price, schedule and other terms of any project are set out
          in the quote or written agreement for that project. If that agreement
          conflicts with these terms, the agreement applies.
        </p>

        <h2 className="mt-12 text-2xl">Photos and project results</h2>
        <p className="mt-4">
          Photos on this website illustrate the kinds of work we offer. Results
          vary with the property, materials, plants, season and weather.
        </p>

        <h2 className="mt-12 text-2xl">Using this website</h2>
        <p className="mt-4">
          Please use this website lawfully. Do not try to disrupt it, gain
          unauthorized access to it, or submit false information or someone
          else’s details without permission.
        </p>

        <h2 className="mt-12 text-2xl">Content</h2>
        <p className="mt-4">
          The text, logo and images on this website belong to us or are used
          with permission. Please do not copy them for commercial use without
          our written consent.
        </p>

        <h2 className="mt-12 text-2xl">Other companies’ websites</h2>
        <p className="mt-4">
          Our quote form is hosted by Jobber, and our customer reviews are
          displayed by BlooTrue. Those services have their own terms, and we are
          not responsible for their websites.
        </p>

        <h2 className="mt-12 text-2xl">Disclaimer and liability</h2>
        <p className="mt-4">
          We try to keep this website accurate and available, but we provide it
          “as is” and without warranties. To the extent the law allows, we are
          not liable for losses that result from using this website. This
          section covers the website only. It does not limit any rights you have
          under a project agreement or under consumer protection law.
        </p>

        <h2 className="mt-12 text-2xl">Privacy</h2>
        <p className="mt-4">
          Our <Link className="underline" href="/privacy">Privacy Policy</Link>{" "}
          explains how we handle your information.
        </p>

        <h2 className="mt-12 text-2xl">Governing law</h2>
        <p className="mt-4">
          These terms are governed by the laws of Pennsylvania.
        </p>

        <h2 className="mt-12 text-2xl">Changes to these terms</h2>
        <p className="mt-4">
          If we change these terms, we will post the new version here and update
          the date at the top.
        </p>

        <h2 className="mt-12 text-2xl">Contact us</h2>
        <p className="mt-4">
          Questions about these terms? Call{" "}
          <a className="underline" href="tel:+16107622705">(610) 762-2705</a>{" "}
          or email{" "}
          <a className="underline" href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a>.
        </p>
      </div>
    </section>
  );
};

export default page;
