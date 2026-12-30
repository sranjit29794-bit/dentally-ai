import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_site/terms")({
  head: () => ({
    meta: [{ title: "Terms of Service — Cedarline" }, { name: "description", content: "Terms for using the Cedarline prototype." }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="container-page max-w-[760px] py-16 sm:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="display-lg mt-3">Terms of Service</h1>
      <p className="mt-3 text-[12px] text-evergreen-500">Last updated 30 December 2026</p>

      <div className="mt-8 space-y-6 text-[13.5px] leading-[1.8] text-evergreen-700">
        <section>
          <h2 className="display-md text-[18px]">Demonstration use</h2>
          <p className="mt-2">
            Cedarline is provided as a product demonstration. Features shown may be simulated, incomplete or subject to
            change. Nothing in this app constitutes clinical, legal, financial or compliance advice.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">No clinical use</h2>
          <p className="mt-2">
            The dashboard must not be used to store or manage real patient information. Call simulations, campaigns and
            analytics are illustrative and do not contact patients.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">Accounts</h2>
          <p className="mt-2">
            You are responsible for the accuracy of information submitted through forms and for keeping your account
            credentials secure. Access to demo records is limited to the account that created them and to app
            administrators.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">No warranty</h2>
          <p className="mt-2">
            The app is provided as-is without warranties of any kind. Estimates produced by the ROI calculator are
            illustrative modelling outputs, not a forecast or guarantee of revenue.
          </p>
        </section>
        <section>
          <h2 className="display-md text-[18px]">Changes</h2>
          <p className="mt-2">These terms may be updated as the product evolves. Continued use constitutes acceptance.</p>
        </section>
      </div>
    </div>
  );
}