import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section, SectionHead } from "@/components/site/Bits";
import OutboundSimulation from "@/components/platform/OutboundSimulation";

export const Route = createFileRoute("/_site/platform/outbound")({
  head: () => ({
    meta: [
      { title: "Outbound AI — Cedarline" },
      { name: "description", content: "Automated hygiene recall, unscheduled treatment follow-up, reminders and patient reactivation for dental practices." },
    ],
  }),
  component: OutboundPage,
});

const FEATURES = [
  { title: "Overdue hygiene recall", body: "Find patients past their recall window and invite them back with the next available slot." },
  { title: "Unscheduled treatment follow-up", body: "Follow up on diagnosed treatment that was never booked, with the provider's plan attached." },
  { title: "Appointment reminders", body: "Timed reminders that reduce no-shows without adding work for your team." },
  { title: "Missed appointment recovery", body: "Reach patients who did not attend and offer to rebook the same week." },
  { title: "Inactive patient re-engagement", body: "Win back patients who have not visited in 12 or 18 months." },
  { title: "Treatment plan follow-ups", body: "Multi-step sequences for staged treatment such as crowns, aligners and implants." },
  { title: "Automated SMS reminders", body: "Short, branded messages with a clear next step and an easy opt-out." },
  { title: "Personalised communication", body: "Each message references the patient's own treatment, provider and timing." },
  { title: "Multilingual support", body: "Language preference is configurable per practice and per patient." },
];

const WORKFLOW = [
  { step: "01", title: "Choose an audience", body: "Select a campaign type and the eligible patients are assembled from your records." },
  { step: "02", title: "Review the message", body: "Edit the script once, preview it on a sample patient, and approve the send window." },
  { step: "03", title: "AI reaches out", body: "Calls or messages go out inside your opening hours, with quiet-hour rules applied." },
  { step: "04", title: "Results land in the dashboard", body: "Responses, bookings and opt-outs are tracked against the campaign." },
];

function OutboundPage() {
  return (
    <>
      <PageHero
        eyebrow="Outbound AI"
        title="The patients you meant to call back."
        description="Cedarline reaches overdue, unscheduled and inactive patients automatically — and books them while the conversation is still warm."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "See AI Receptionist", to: "/platform/ai-receptionist" }}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Campaign preview</p>
            <h2 className="display-lg mt-3">Overdue hygiene recall, run end to end.</h2>
            <p className="lede mt-4">
              Launch the simulation to watch eligible patients move from pending to contacted, responded and booked.
              This is a demonstration: no calls or messages leave the page.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-[16px] border border-evergreen-100 bg-white px-4 py-3.5">
                <p className="text-[10.5px] uppercase tracking-[0.13em] text-evergreen-500">Eligible patients</p>
                <p className="mt-1.5 font-display text-[22px] font-medium text-evergreen-950">8 of 248</p>
              </div>
              <div className="rounded-[16px] border border-evergreen-100 bg-white px-4 py-3.5">
                <p className="text-[10.5px] uppercase tracking-[0.13em] text-evergreen-500">Expected booking rate</p>
                <p className="mt-1.5 font-display text-[22px] font-medium text-evergreen-950">18–24%</p>
              </div>
            </div>
          </div>
          <OutboundSimulation />
        </div>
      </Section>

      <Section tone="sage">
        <SectionHead
          eyebrow="Campaign types"
          title="Nine ways to bring patients back."
          description="Every campaign is a saved configuration you can pause, duplicate or schedule."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-[18px] border border-evergreen-100 bg-white p-5">
              <h3 className="text-[13.5px] font-medium text-evergreen-950">{f.title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-evergreen-600">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Workflow" title="From list to booked, in four moves." />
        <div className="relative mt-12">
          <div className="absolute left-0 right-0 top-[22px] hidden border-t border-dashed border-evergreen-200 lg:block" />
          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {WORKFLOW.map((w) => (
              <div key={w.step}>
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-evergreen-200 bg-white font-display text-[12.5px] font-medium text-evergreen-800">
                  {w.step}
                </span>
                <h3 className="mt-4 text-[13.5px] font-medium text-evergreen-950">{w.title}</h3>
                <p className="mt-1.5 max-w-[250px] text-[12px] leading-relaxed text-evergreen-600">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 max-w-2xl rounded-[16px] border border-dashed border-evergreen-200 bg-evergreen-50/50 px-5 py-4 text-[11.5px] leading-relaxed text-evergreen-600">
          Outbound messaging requires a connected SMS or telephony provider and patient consent records. In this
          prototype, campaigns are simulated locally and no communication is sent.
        </p>
      </Section>

      <CTABand
        title="Fill the gaps in next month's schedule."
        description="Bring your recall list and we will show you what an automated campaign would recover."
      />
    </>
  );
}