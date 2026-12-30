import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section, SectionHead } from "@/components/site/Bits";
import { CLINIC_WAITING } from "@/lib/clinic-images";

export const Route = createFileRoute("/_site/solutions/dental-practices")({
  head: () => ({
    meta: [
      { title: "For dental practices — Cedarline" },
      { name: "description", content: "How Cedarline handles new patient inquiries, hygiene booking, recalls and treatment follow-ups for general dental clinics." },
    ],
  }),
  component: DentalPracticesPage,
});

const PROBLEMS = [
  {
    problem: "The phone rings during treatment",
    solution: "Every call is answered, including the ones your front desk physically cannot pick up.",
  },
  {
    problem: "New patient inquiries go to voicemail",
    solution: "Inquiries are qualified, registered and booked in the same conversation.",
  },
  {
    problem: "Hygiene recall lives on a paper list",
    solution: "Recall campaigns run on a schedule and report bookings back to the dashboard.",
  },
  {
    problem: "Insurance details are collected twice",
    solution: "Coverage information is gathered at booking and attached to the appointment.",
  },
  {
    problem: "Unscheduled treatment quietly expires",
    solution: "Diagnosed treatment gets a follow-up sequence until it is booked or declined.",
  },
];

function DentalPracticesPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · Dental practices"
        title="A front desk that keeps up with a full chair schedule."
        description="General dental clinics lose appointments in the gaps: the call during a crown prep, the recall list nobody had time to work, the inquiry that arrived after 6pm. Cedarline closes those gaps."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "Estimate your return", to: "/resources/roi-calculator" }}
        image={CLINIC_WAITING}
        imageAlt="Dental clinic waiting area with an oak bench, sage cushions and natural light"
      />

      <Section>
        <SectionHead
          eyebrow="Where the leaks are"
          title="Five problems, handled by one front desk."
          align="left"
        />
        <div className="mt-8 divide-y divide-evergreen-100 overflow-hidden rounded-[22px] border border-evergreen-100">
          {PROBLEMS.map((p) => (
            <div key={p.problem} className="grid gap-3 px-6 py-5 sm:grid-cols-[1fr_1.2fr] sm:items-center">
              <p className="text-[13.5px] font-medium text-evergreen-950">{p.problem}</p>
              <p className="flex gap-2 text-[12.5px] leading-relaxed text-evergreen-600">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evergreen-500" />
                {p.solution}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sage">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">A typical week</p>
            <h2 className="display-lg mt-3">What changes in the first month.</h2>
            <p className="lede mt-4">
              These are illustrative outcomes from the demo dataset, not a guarantee. Your numbers depend on call
              volume, opening hours and how your schedule is built.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "0", label: "Calls unanswered after hours" },
              { value: "38%", label: "More hygiene bookings from recall" },
              { value: "6 hrs", label: "Front desk time returned each week" },
              { value: "94%", label: "Calls resolved without escalation" },
            ].map((s) => (
              <div key={s.label} className="rounded-[18px] border border-evergreen-100 bg-white p-5">
                <p className="font-display text-[28px] font-medium leading-none text-evergreen-950">{s.value}</p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-evergreen-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Day one"
          title="Onboarding without a rebuild."
          description="Cedarline sits in front of the phone line and alongside your practice management system."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { t: "1 · Configure", b: "Providers, appointment types, hours and escalation rules are mapped in a single session." },
            { t: "2 · Shadow", b: "Run the AI in listen-only mode next to your front desk and review every summary together." },
            { t: "3 · Go live", b: "Turn on answering, then outbound campaigns once the call quality is signed off." },
          ].map((s) => (
            <div key={s.t} className="rounded-[20px] border border-evergreen-100 bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-evergreen-500">{s.t}</p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-evergreen-600">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTABand title="See it against your own schedule." description="A 20-minute walkthrough using your appointment types, providers and call patterns." />
    </>
  );
}