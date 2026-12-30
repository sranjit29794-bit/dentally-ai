import { createFileRoute } from "@tanstack/react-router";
import { Phone, UserCheck, UserPlus, CalendarPlus, CalendarClock, CalendarX, HelpCircle, ArrowRightLeft, FileText, ClipboardList, AlertTriangle } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section, SectionHead } from "@/components/site/Bits";
import CallSimulation from "@/components/demo/CallSimulation";

export const Route = createFileRoute("/_site/platform/ai-receptionist")({
  head: () => ({
    meta: [
      { title: "AI Receptionist — Cedarline" },
      { name: "description", content: "24/7 inbound call handling, patient identification, scheduling, rescheduling and clean escalation for dental practices." },
    ],
  }),
  component: AIReceptionistPage,
});

const FEATURES = [
  { icon: Phone, title: "24/7 inbound handling", body: "Calls answered at 8pm on a Sunday exactly the way they are at 9am on a Tuesday." },
  { icon: HelpCircle, title: "Natural conversation", body: "Patients speak normally. No phone tree, no “press 1 for appointments”." },
  { icon: UserCheck, title: "Patient identification", body: "Matches the caller to an existing record by name, phone and date of birth." },
  { icon: UserPlus, title: "New patient registration", body: "Captures the details your intake form needs before the first visit." },
  { icon: CalendarPlus, title: "Appointment scheduling", body: "Reads real availability and books the right appointment type and duration." },
  { icon: CalendarClock, title: "Rescheduling", body: "Moves a visit, releases the old slot and keeps the provider's day intact." },
  { icon: CalendarX, title: "Cancellations", body: "Cancels cleanly, offers the next available slot and flags the gap to your team." },
  { icon: FileText, title: "Call summaries", body: "A short, structured summary with next steps lands in the dashboard." },
  { icon: ClipboardList, title: "Information collection", body: "Insurance details, referral source and reason for visit, collected in-flow." },
  { icon: AlertTriangle, title: "Emergency escalation", body: "Recognises urgent language and transfers to a human immediately." },
  { icon: ArrowRightLeft, title: "Human transfer", body: "Hands the call to the right person with the context already written down." },
  { icon: Phone, title: "FAQ handling", body: "Hours, parking, pricing ranges and preparation instructions, answered consistently." },
];

function AIReceptionistPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Receptionist"
        title="Every call answered, in your practice's voice."
        description="An inbound front desk that identifies patients, books and moves appointments, answers routine questions and knows exactly when a human should take over."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "See Outbound AI", to: "/platform/outbound" }}
      />

      <Section>
        <SectionHead
          eyebrow="Interactive demonstration"
          title="Listen to a full patient call."
          description="A scripted walkthrough of a new patient booking — transcript, detected intent, actions taken and the summary your team receives."
        />
        <div className="mt-10">
          <CallSimulation />
        </div>
      </Section>

      <Section tone="sage">
        <SectionHead
          eyebrow="Capabilities"
          title="Twelve things your front desk stops repeating."
          description="Each capability is configurable per practice, per location and per provider."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-[18px] border border-evergreen-100 bg-white p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-evergreen-50 text-evergreen-700">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <h3 className="mt-3.5 text-[13.5px] font-medium text-evergreen-950">{title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-evergreen-600">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">After the call</p>
            <h2 className="display-lg mt-3">The front desk gets a summary, not a mystery.</h2>
            <p className="lede mt-4">
              Every conversation produces a structured record: who called, what they needed, what was done and what
              still needs a person. No listening back through voicemail.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Patient identified or created with verified contact details",
                "Intent classified and linked to the right workflow",
                "Appointment written to the schedule with the correct type",
                "Next steps assigned to a named team member",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] text-evergreen-700">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border border-evergreen-100 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Call summary</p>
              <span className="rounded-full bg-evergreen-100 px-2.5 py-1 text-[10px] font-medium text-evergreen-800">
                Booked
              </span>
            </div>
            <p className="mt-3 text-[13px] font-medium text-evergreen-950">Jordan Ellis · (555) 014-2277</p>
            <p className="text-[11.5px] text-evergreen-500">New patient · Hygiene · Dr. Patel</p>
            <div className="mt-4 space-y-2.5 border-t border-evergreen-50 pt-4 text-[12px] text-evergreen-700">
              <p><span className="font-medium text-evergreen-900">Intent:</span> Book a cleaning</p>
              <p><span className="font-medium text-evergreen-900">Handled:</span> Registered patient, booked Thursday 2:15pm, sent intake link</p>
              <p><span className="font-medium text-evergreen-900">Next step:</span> Front desk to confirm coverage before arrival</p>
            </div>
            <div className="mt-4 rounded-[12px] bg-evergreen-50/70 px-4 py-3 text-[11.5px] text-evergreen-600">
              Demo record. No real patient information is stored.
            </div>
          </div>
        </div>
      </Section>

      <CTABand
        title="Hear it handle your busiest hour."
        description="We will walk through a live call scenario built around your practice, your providers and your appointment types."
      />
    </>
  );
}