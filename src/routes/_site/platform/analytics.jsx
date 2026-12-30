import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section, SectionHead } from "@/components/site/Bits";
import AnalyticsExplorer from "@/components/platform/AnalyticsExplorer";

export const Route = createFileRoute("/_site/platform/analytics")({
  head: () => ({
    meta: [
      { title: "AI Analytics — Cedarline" },
      { name: "description", content: "Call volume, appointment conversion, campaign performance and front desk reporting for dental groups." },
    ],
  }),
  component: AnalyticsPage,
});

const CAPABILITIES = [
  { title: "Call volume", body: "Inbound and outbound calls by hour, day and location." },
  { title: "Conversion", body: "How many conversations end in a booked appointment." },
  { title: "Resolution", body: "What the AI closed on its own and what needed a person." },
  { title: "Campaign performance", body: "Bookings and responses attributed to each outbound campaign." },
  { title: "Missed-call recovery", body: "Calls that failed the first time and were recovered on a callback." },
  { title: "Patient engagement", body: "Response rates, opt-outs and reminder effectiveness." },
];

function AnalyticsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Analytics"
        title="Proof, not a feeling, about your front desk."
        description="Every call, booking and follow-up becomes a number. Filter by date, compare locations and see exactly where appointments are won or lost."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "See AI Receptionist", to: "/platform/ai-receptionist" }}
      />

      <AnalyticsExplorer />

      <Section tone="sage">
        <SectionHead
          eyebrow="What you can measure"
          title="Six questions every practice owner asks."
          description="The dashboard answers them with the same data your team works from, not a separate export."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className="rounded-[18px] border border-evergreen-100 bg-white p-5">
              <h3 className="text-[13.5px] font-medium text-evergreen-950">{c.title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-evergreen-600">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTABand
        title="See your own numbers in a demo."
        description="We will model the dashboard against a practice of your size so the reporting looks familiar from day one."
      />
    </>
  );
}