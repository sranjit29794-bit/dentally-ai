import { Section, SectionHead } from "@/components/site/Bits";
import { Lock, Users, Eye, ScrollText, KeyRound } from "lucide-react";

const ITEMS = [
  { icon: Lock, title: "Secure data handling", body: "Patient records are scoped to a single practice and never shared across tenants." },
  { icon: Users, title: "Role-based access", body: "Front desk, clinical and admin roles each see only what their work requires." },
  { icon: Eye, title: "Access monitoring", body: "Every dashboard session is tied to a named user, not a shared login." },
  { icon: ScrollText, title: "Audit trails", body: "Call summaries, appointment changes and campaign sends are logged with a timestamp." },
  { icon: KeyRound, title: "Encryption in transit", body: "Traffic between the dashboard and the database uses encrypted connections." },
];

export default function Security() {
  return (
    <Section tone="sage">
      <SectionHead
        eyebrow="Security & trust"
        title="Built for patient information from the first line of code."
        description="Cedarline is designed around least-privilege access and a clear record of who did what."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-[20px] border border-evergreen-100 bg-white p-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-evergreen-900 text-white">
              <Icon className="h-4 w-4" />
            </span>
            <h3 className="mt-4 text-[14px] font-medium text-evergreen-950">{title}</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-evergreen-600">{body}</p>
          </div>
        ))}
        <div className="rounded-[20px] border border-dashed border-evergreen-200 bg-white/60 p-6">
          <p className="text-[12px] font-medium text-evergreen-900">A note on compliance</p>
          <p className="mt-2 text-[12px] leading-relaxed text-evergreen-600">
            This is a product prototype. Cedarline does not claim HIPAA certification or a completed security audit.
            Those steps belong before any live patient data is processed.
          </p>
        </div>
      </div>
    </Section>
  );
}