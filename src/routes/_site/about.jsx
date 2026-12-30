import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section } from "@/components/site/Bits";
import { CLINIC_RECEPTION } from "@/lib/clinic-images";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About — Cedarline" },
      { name: "description", content: "Why Cedarline exists: an independent product concept for intelligent dental practice operations." },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    t: "Answer before anything else",
    b: "A missed call is not a small inconvenience. It is a patient choosing somewhere else, quietly. Answering well is the whole product.",
  },
  {
    t: "Automate the repetition, not the judgement",
    b: "Scheduling a cleaning is repetition. Deciding whether a patient needs to be seen today is judgement. The system is built to know the difference.",
  },
  {
    t: "Leave a record a human can use",
    b: "Every conversation ends with a summary someone can act on without listening back. If the handover is poor, the automation failed.",
  },
  {
    t: "Be honest about what is not built",
    b: "This is a prototype. No live voice AI, no certified compliance, no connected practice management system. Saying so is part of the design.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A calmer front desk is a clinical improvement."
        description="Cedarline is an independent product concept for dental and orthodontic practices: an intelligent front desk that handles the phone, the follow-ups and the reporting so the team can stay with patients."
        image={CLINIC_RECEPTION}
        imageAlt="Modern dental clinic reception with sage green walls, oak slats and natural light"
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Mission</p>
            <h2 className="display-lg mt-3">Give every practice the front desk it cannot staff.</h2>
            <p className="lede mt-4">
              Dental practices are small businesses with clinical obligations. The person answering the phone is often
              also sterilising instruments, checking in a patient and chasing an insurance detail. Something has to
              give, and it is usually the phone.
            </p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-evergreen-600">
              We think that gap is solvable without replacing the team. Software should absorb the repetition and the
              after-hours coverage, then hand back a clean record of what happened. The team keeps the judgement, the
              relationships and the clinical work.
            </p>
          </div>
          <div className="rounded-[24px] border border-evergreen-100 bg-evergreen-50/60 p-6 sm:p-8">
            <p className="eyebrow">Vision</p>
            <p className="mt-3 font-display text-[20px] font-medium leading-[1.35] tracking-[-0.01em] text-evergreen-950">
              Every patient conversation accounted for — whether it happened at 10am on a Tuesday or 9pm on a Sunday.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5 border-t border-evergreen-200/60 pt-6">
              {[
                { v: "1", l: "Product concept" },
                { v: "3", l: "Core modules" },
                { v: "10", l: "Dashboard views" },
                { v: "0", l: "Certification claims" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-[24px] font-medium leading-none text-evergreen-950">{s.v}</p>
                  <p className="mt-1 text-[11px] text-evergreen-600">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <p className="eyebrow">Principles</p>
        <h2 className="display-lg mt-3 max-w-[620px]">Four rules we design against.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <div key={p.t} className="rounded-[20px] border border-evergreen-100 bg-white p-6">
              <span className="font-display text-[12px] font-medium text-evergreen-400">0{i + 1}</span>
              <h3 className="mt-2 text-[14px] font-medium text-evergreen-950">{p.t}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-evergreen-600">{p.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-[24px] border border-dashed border-evergreen-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">An independent project</p>
          <p className="mt-3 max-w-[720px] text-[13px] leading-relaxed text-evergreen-600">
            Cedarline is an original product concept built as a demonstration of a healthcare SaaS experience. It is not
            affiliated with, endorsed by, or derived from any existing dental software company. All practice data shown
            in the dashboard and marketing pages is synthetic. The product does not claim HIPAA certification, live
            telephony, connected practice management software or automated insurance verification.
          </p>
        </div>
      </Section>

      <CTABand title="Talk to the team behind it." description="We are happy to walk through the design decisions, the roadmap and what is intentionally not built yet." label="Contact us" to="/contact" />
    </>
  );
}