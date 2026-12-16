import React from "react";
import { pageMetadata } from "@/lib/site";

// DRAFT: have a lawyer review this page, then remove the draft notice below.

export const metadata = pageMetadata({
  title: "Privacy Policy | Carmelo’s Landscaping",
  description:
    "How Carmelo’s Landscaping handles the information you share when you visit our website, call, email or request a quote.",
  path: "/privacy",
});

const page = () => {
  return (
    <section className="px-12 py-24 md:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-600">
          Privacy Policy
        </h1>
        <p className="mt-6 font-bold">Draft: pending legal review</p>
        <p className="mt-2">Last updated December 15, 2026</p>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <p>
          This policy explains how Carmelo’s Landscaping LLC (“we”, “us”)
          handles information when you use this website or contact us about our
          services.
        </p>

        <h2 className="mt-12 text-2xl">Information you give us</h2>
        <p className="mt-4">
          When you call, email or request a quote, you may give us your name,
          phone number, email address, property address and details about your
          project, including photos.
        </p>
        <p className="mt-4">
          Our “Get Quote” buttons open a form hosted by Jobber, the service we
          use to manage quote requests. Jobber processes what you enter there
          under its own privacy policy.
        </p>

        <h2 className="mt-12 text-2xl">Information collected automatically</h2>
        <p className="mt-4">
          Our website is hosted by Vercel. Like most web hosts, it processes
          technical information such as your IP address, browser type and the
          pages you request so that it can deliver the site and keep it secure.
        </p>
        <p className="mt-4">
          Our home page shows customer reviews through a widget from BlooTrue.
          When it loads, your browser connects to BlooTrue, which receives your
          IP address, browser details and the website address you are visiting.
        </p>

        <h2 className="mt-12 text-2xl">Cookies and analytics</h2>
        <p className="mt-4">
          This website does not set cookies, and we do not use analytics or
          advertising trackers on it. The reviews widget may save display
          settings, such as its height, in your browser’s local storage. You
          can clear these in your browser settings. Websites we link to may
          use their own cookies.
        </p>

        <h2 className="mt-12 text-2xl">How we use information</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>To answer your questions and prepare quotes</li>
          <li>To schedule, carry out and bill for our services</li>
          <li>To keep business records and meet legal obligations</li>
          <li>To keep our website working and secure</li>
        </ul>

        <h2 className="mt-12 text-2xl">How we share information</h2>
        <p className="mt-4">
          We share information with the companies that help us run our business
          and website, such as Jobber, our email provider and our web host. We
          may also share it when the law requires it or to protect our rights.
          We do not sell your personal information.
        </p>

        <h2 className="mt-12 text-2xl">How long we keep it</h2>
        <p className="mt-4">
          We keep information for as long as we need it to provide our
          services, keep business records and meet legal obligations.
        </p>

        <h2 className="mt-12 text-2xl">Your choices</h2>
        <p className="mt-4">
          You can ask us to show you, correct or delete the personal
          information we hold about you. We may need to keep some records where
          the law requires it.
        </p>

        <h2 className="mt-12 text-2xl">Children</h2>
        <p className="mt-4">
          This website is not directed to children under 13, and we do not
          knowingly collect their information.
        </p>

        <h2 className="mt-12 text-2xl">Changes to this policy</h2>
        <p className="mt-4">
          If we change this policy, we will post the new version here and
          update the date at the top.
        </p>

        <h2 className="mt-12 text-2xl">Contact us</h2>
        <p className="mt-4">
          Questions about this policy? Call{" "}
          <a className="underline" href="tel:+16107622705">(610) 762-2705</a>{" "}
          or email{" "}
          <a className="underline" href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a>.
        </p>
      </div>
    </section>
  );
};

export default page;
