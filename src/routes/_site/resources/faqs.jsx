import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section } from "@/components/site/Bits";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/_site/resources/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — Cedarline" },
      { name: "description", content: "How the Cedarline AI receptionist works, how appointments are booked, integrations, security, escalation and onboarding." },
    ],
  }),
  component: FAQsPage,
});

const GROUPS = [
  {
    title: "How it works",
    items: [
      {
        q: "How does the AI receptionist actually answer a call?",
        a: "Your practice number routes to Cedarline. The AI greets the caller, identifies whether they are new or existing, understands the reason for the call and then completes the task — booking, moving, cancelling, answering a question or handing over to a person.",
      },
      {
        q: "Does it sound like a robot?",
        a: "It uses natural conversational speech with your practice name, providers and appointment types. You approve the greeting and the tone during onboarding, and you can review call transcripts to refine it.",
      },
      {
        q: "What happens if the AI does not understand?",
        a: "It asks a clarifying question once, then transfers to your front desk or takes a message with the transcript attached. Escalation rules are configured per practice and per location.",
      },
    ],
  },
  {
    title: "Appointments",
    items: [
      {
        q: "How are appointments booked?",
        a: "Cedarline reads your availability and books the appointment type with the correct duration and provider. In this prototype, bookings are written to the demo schedule inside the app, not to a live practice management system.",
      },
      {
        q: "Can it reschedule and cancel?",
        a: "Yes. Moving a visit releases the original slot, checks the new one and updates the record. Cancellations offer the next available option and flag the gap to your team.",
      },
      {
        q: "What about emergencies?",
        a: "Urgent language — pain with swelling, trauma, bleeding — triggers an immediate transfer to your clinical line, with the summary read to the person who picks up.",
      },
    ],
  },
  {
    title: "Integrations",
    items: [
      {
        q: "Which practice management systems do you support?",
        a: "The integrations directory lists what is configurable today and what is planned. No live third-party connection is active in this prototype — the dashboard uses its own synthetic records.",
      },
      {
        q: "Can it verify insurance?",
        a: "Insurance verification is implemented as a configurable workflow with a manual review step, not an automated payer lookup. Coverage questions create a task for your team with the plan details attached.",
      },
    ],
  },
  {
    title: "Security & data",
    items: [
      {
        q: "How is patient data protected?",
        a: "Records are scoped to a single practice, access is role-based, and every dashboard action is tied to a named user. Audit entries record call summaries, appointment changes and campaign activity.",
      },
      {
        q: "Are you HIPAA certified?",
        a: "No. This is a working prototype and makes no certification claim. A compliance programme, business associate agreements and an independent audit belong before any live patient data is processed.",
      },
      {
        q: "Can staff see everything?",
        a: "Roles control what each person sees. Front desk staff work with the call queue and schedule; clinical and admin roles have broader access. Admins can see and manage all practice data.",
      },
    ],
  },
  {
    title: "Escalation & onboarding",
    items: [
      {
        q: "When does a call go to a human?",
        a: "You define it: clinical questions, complaints, financial arrangements, or simply any caller who asks for a person. Transfers include the transcript and the patient record.",
      },
      {
        q: "How long does onboarding take?",
        a: "Configuration is a single working session: providers, hours, appointment types and escalation rules. Most practices run in shadow mode for a week before going live.",
      },
    ],
  },
  {
    title: "Pricing",
    items: [
      {
        q: "How is pricing structured?",
        a: "Pricing is quoted per location based on call volume and the modules you enable. This prototype does not include live billing, and no plan has been purchased by using it.",
      },
      {
        q: "Is there a contract?",
        a: "Commercial terms are agreed per group. Nothing in this demo creates a subscription or a charge.",
      },
    ],
  },
];

function FAQsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources · FAQs"
        title="Questions practices ask us first."
        description="Straight answers about how the platform works, what is real in this build, and what is still a prototype."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 space-y-2">
              {GROUPS.map((g) => (
                <li key={g.title}>
                  <a href={`#${g.title.replace(/[^a-z]/gi, "-").toLowerCase()}`} className="text-[12.5px] text-evergreen-600 hover:text-evergreen-950">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            {GROUPS.map((group) => (
              <div key={group.title} id={group.title.replace(/[^a-z]/gi, "-").toLowerCase()}>
                <h2 className="display-md text-[20px]">{group.title}</h2>
                <Accordion type="single" collapsible className="mt-4">
                  {group.items.map((item, i) => (
                    <AccordionItem key={item.q} value={`${group.title}-${i}`} className="border-evergreen-100">
                      <AccordionTrigger className="py-4 text-left text-[13.5px] font-medium text-evergreen-950 hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-[12.5px] leading-relaxed text-evergreen-600">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTABand title="Still have a question?" description="Send it over and we will answer it directly, usually the same day." label="Contact us" to="/contact" />
    </>
  );
}