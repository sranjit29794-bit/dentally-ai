import { Link } from "@tanstack/react-router";
import { ArrowRight, Database, CalendarDays, MessageSquare, ShieldCheck } from "lucide-react";
import { Section, SectionHead } from "@/components/site/Bits";

const CATEGORIES = [
  {
    icon: Database,
    title: "Practice management",
    body: "Patient records, treatment history and appointment writes flow into your PMS.",
    examples: ["Dentrix (planned)", "Open Dental (planned)", "Curve Dental (planned)"],
  },
  {
    icon: CalendarDays,
    title: "Scheduling",
    body: "Read availability and write bookings without double-booking a provider.",
    examples: ["Google Calendar (configurable)", "Outlook (planned)"],
  },
  {
    icon: MessageSquare,
    title: "Communication",
    body: "Reminders and intake links over SMS and email, with delivery status.",
    examples: ["Twilio SMS (planned)", "Email (available)"],
  },
  {
    icon: ShieldCheck,
    title: "Insurance verification",
    body: "Configurable eligibility workflow with a manual review step for your team.",
    examples: ["Payer portal workflow (planned)", "Manual review (available)"],
  },
];

export default function IntegrationsPreview() {
  return (
    <Section tone="sage">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead
          eyebrow="Integrations"
          title="Fits right into your existing practice."
          description="Cedarline is designed to sit between your phone line and your practice management system — not replace it."
          align="left"
        />
        <Link
          to="/integrations"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-evergreen-200 bg-white px-4 py-2.5 text-[12.5px] font-medium text-evergreen-900 transition hover:border-evergreen-300"
        >
          Browse the directory <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {CATEGORIES.map(({ icon: Icon, ...c }) => (
          <div key={c.title} className="rounded-[20px] border border-evergreen-100 bg-white p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-evergreen-50 text-evergreen-700">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <h3 className="text-[14.5px] font-medium text-evergreen-950">{c.title}</h3>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-evergreen-600">{c.body}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {c.examples.map((e) => (
                <span key={e} className="rounded-full bg-evergreen-50 px-2.5 py-1 text-[10.5px] text-evergreen-600">
                  {e}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[11.5px] text-evergreen-500">
        Items marked planned are on the roadmap and not connected. Demonstration integrations use mock data.
      </p>
    </Section>
  );
}