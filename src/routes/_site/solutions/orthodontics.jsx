import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { CLINIC_TREATMENT_ROOM } from "@/lib/clinic-images";
import CTABand from "@/components/site/CTABand";
import { Section, SectionHead } from "@/components/site/Bits";

export const Route = createFileRoute("/_site/solutions/orthodontics")({
  head: () => ({
    meta: [
      { title: "For orthodontic practices — Cedarline" },
      { name: "description", content: "Consultation scheduling, adjustment follow-ups, treatment inquiries and long-term patient engagement for orthodontic practices." },
    ],
  }),
  component: OrthodonticsPage,
});

const FOCUS = [
  { title: "Consultation scheduling", body: "New aligner and braces inquiries are qualified and booked into a consult slot with the right provider." },
  { title: "Follow-up appointments", body: "Adjustment and retention visits are booked in sequence, with the interval your protocol requires." },
  { title: "Treatment inquiries", body: "Questions about timelines, aligner options and payment plans are answered consistently, every time." },
  { title: "Rescheduling", body: "Missed adjustments are recovered quickly so treatment timelines do not slip." },
  { title: "Patient reminders", body: "Elastics, hygiene and retainer reminders sent on the cadence the clinician sets." },
  { title: "Long-term engagement", body: "Multi-year treatment needs steady contact — campaigns keep patients informed without manual lists." },
];

const TIMELINE = [
  { phase: "Inquiry", detail: "A parent calls about aligners for a 14-year-old. The AI captures age, concern and preferred clinic." },
  { phase: "Consult", detail: "Books a 30-minute consult, sends the new patient form and notes the referral source." },
  { phase: "Treatment", detail: "Adjustment visits booked in series; missed visits trigger a recovery call the same week." },
  { phase: "Retention", detail: "Retainer check reminders continue after treatment ends, keeping the patient in the practice." },
];

function OrthodonticsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · Orthodontics"
        title="Long treatments need a front desk with a long memory."
        description="Orthodontic care runs for years. Cedarline keeps every consult, adjustment and retention visit on track without adding administrative load."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "See multi-location", to: "/solutions/multi-location" }}
        image={CLINIC_TREATMENT_ROOM}
        imageAlt="Orthodontic treatment room with a dental chair beside large windows"
      />

      <Section>
        <SectionHead eyebrow="Focus areas" title="Built for the orthodontic calendar." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS.map((f) => (
            <div key={f.title} className="rounded-[18px] border border-evergreen-100 bg-white p-5">
              <h3 className="text-[13.5px] font-medium text-evergreen-950">{f.title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-evergreen-600">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sage">
        <SectionHead
          eyebrow="Patient journey"
          title="From first inquiry to retainer check."
          description="One record follows the patient through every stage, so the conversation never restarts."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {TIMELINE.map((t, i) => (
            <div key={t.phase} className="relative rounded-[20px] border border-evergreen-100 bg-white p-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-evergreen-400">
                Stage {i + 1}
              </span>
              <h3 className="mt-2 text-[14px] font-medium text-evergreen-950">{t.phase}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-evergreen-600">{t.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Why it matters</p>
            <h2 className="display-lg mt-3">A slipped adjustment costs more than a chair hour.</h2>
            <p className="lede mt-4">
              In orthodontics, a missed visit extends treatment, frustrates the family and delays the next stage.
              Cedarline treats rescheduling as urgent, not administrative.
            </p>
          </div>
          <div className="rounded-[22px] border border-evergreen-100 bg-evergreen-50/60 p-6">
            <p className="text-[12px] font-medium text-evergreen-900">Example escalation rule</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-evergreen-700">
              If a patient misses an adjustment and does not respond to the first two outreach attempts within 72
              hours, the treatment coordinator receives a task with the full conversation attached.
            </p>
            <p className="mt-4 text-[11px] text-evergreen-500">
              Rules are configurable per location. The workflow shown here is a demonstration.
            </p>
          </div>
        </div>
      </Section>

      <CTABand title="Walk through an orthodontic consult." description="We will script the call around your consult types, treatment options and payment questions." />
    </>
  );
}