import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [{ title: "Privacy Policy — Cedarline" }, { name: "description", content: "How Cedarline handles data in this prototype." }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="container-page max-w-[760px] py-16 sm:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="display-lg mt-3">Privacy Policy</h1>
      <p className="mt-3 text-[12px] text-evergreen-500">Last updated 30 December 2026</p>

      <div className="mt-8 space-y-6 text-[13.5px] leading-[1.8] text-evergreen-700">
        <section>
          <h2 className="display-md text-[18px]">This is a prototype</h2>
          <p className="mt-2">
            Cedarline is a product demonstration. It does not process real patient records, place real phone calls, send
            real SMS messages or connect to a live practice management system. Please do not submit patient information
            through any form on this site.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">What we store</h2>
          <p className="mt-2">
            Contact and demo request forms save the details you enter (name, email, practice name, phone, location count
            and message) so the team can respond. Account holders see the demo dashboard records associated with their
            own account.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">Synthetic data</h2>
          <p className="mt-2">
            Every patient, appointment, call and campaign shown in the dashboard and marketing pages is fictional sample
            data created for demonstration.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">Access</h2>
          <p className="mt-2">
            Dashboard records are restricted to the account that created them and to app administrators. Patient-level
            records are never published publicly.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">Contact</h2>
          <p className="mt-2">Questions about this policy can be sent through the contact form on this site.</p>
        </section>
      </div>
    </div>
  );
}