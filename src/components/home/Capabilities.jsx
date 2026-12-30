import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, Send, BarChart3, Check } from "lucide-react";
import { Section, SectionHead } from "@/components/site/Bits";
import { Bars } from "@/components/site/Charts";

const CARDS = [
  {
    icon: Phone,
    title: "AI Receptionist",
    description:
      "Answer patient calls, understand their needs, schedule appointments and route complicated requests.",
    labels: ["Inbound calls", "Scheduling", "Escalation"],
    to: "/platform/ai-receptionist",
    preview: "reception",
  },
  {
    icon: Send,
    title: "Outbound AI",
    description:
      "Automatically contact overdue patients, send reminders and follow up on pending treatments.",
    labels: ["Hygiene recall", "Reminders", "Reactivation"],
    to: "/platform/outbound",
    preview: "outbound",
  },
  {
    icon: BarChart3,
    title: "AI Analytics",
    description:
      "Understand call activity, appointment conversions, patient engagement and operational performance.",
    labels: ["Call outcomes", "Conversion", "Reporting"],
    to: "/platform/analytics",
    preview: "analytics",
  },
];

function ReceptionPreview() {
  return (
    <div className="space-y-2">
      <div className="rounded-[12px] bg-white px-3 py-2 text-[11px] text-evergreen-700 shadow-soft">
        <span className="mr-1.5 text-[9px] uppercase tracking-[0.14em] text-evergreen-400">Ava</span>
        Northgate Dental, how can I help?
      </div>
      <div className="ml-auto w-[78%] rounded-[12px] rounded-br-[4px] bg-evergreen-900 px-3 py-2 text-[11px] text-white">
        I need to move my Thursday cleaning.
      </div>
      <div className="w-[88%] rounded-[12px] bg-white px-3 py-2 text-[11px] text-evergreen-700 shadow-soft">
        <span className="mr-1.5 text-[9px] uppercase tracking-[0.14em] text-evergreen-400">Ava</span>
        I can offer Friday 9:10am with Dr. Patel. Shall I move it?
      </div>
    </div>
  );
}

function OutboundPreview() {
  const rows = [
    { name: "Marcus Reed", note: "Hygiene due 4 months ago", state: "Booked" },
    { name: "Priya Shah", note: "Whitening consult pending", state: "Contacted" },
    { name: "Elena Ortiz", note: "Crown follow-up", state: "Queued" },
  ];
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.name} className="flex items-center justify-between rounded-[12px] bg-white px-3 py-2 shadow-soft">
          <div>
            <p className="text-[11.5px] font-medium text-evergreen-950">{r.name}</p>
            <p className="text-[10px] text-evergreen-500">{r.note}</p>
          </div>
          <span
            className={
              "rounded-full px-2 py-0.5 text-[9.5px] font-medium " +
              (r.state === "Booked"
                ? "bg-evergreen-100 text-evergreen-800"
                : r.state === "Contacted"
                  ? "bg-sand-100 text-evergreen-700"
                  : "bg-evergreen-50 text-evergreen-500")
            }
          >
            {r.state}
          </span>
        </div>
      ))}
    </div>
  );
}

function AnalyticsPreview() {
  return (
    <div className="rounded-[14px] bg-white p-4 shadow-soft">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-evergreen-500">Calls answered</p>
          <p className="font-display text-[22px] font-medium text-evergreen-950">1,284</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-evergreen-50 px-2 py-0.5 text-[10px] font-medium text-evergreen-700">
          <Check className="h-2.5 w-2.5" /> 96%
        </span>
      </div>
      <div className="mt-3">
        <Bars
          data={[
            { label: "M", value: 38 },
            { label: "T", value: 52 },
            { label: "W", value: 44 },
            { label: "T", value: 61 },
            { label: "F", value: 48 },
            { label: "S", value: 22 },
          ]}
          height={82}
        />
      </div>
    </div>
  );
}

const PREVIEWS = { reception: ReceptionPreview, outbound: OutboundPreview, analytics: AnalyticsPreview };

export default function Capabilities() {
  return (
    <Section>
      <SectionHead
        eyebrow="The platform"
        title="Everything your front desk needs. Working together."
        description="Three connected products that answer, follow up and measure — built on the same patient record."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {CARDS.map(({ icon: Icon, ...card }) => {
          const Preview = PREVIEWS[card.preview];
          return (
            <div
              key={card.title}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-evergreen-100 bg-white transition hover:border-evergreen-200 hover:shadow-soft"
            >
              <div className="flex h-[218px] items-center justify-center bg-evergreen-50/70 p-5">
                <div className="w-full">
                  <Preview />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-evergreen-900 text-white">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="display-md text-[19px]">{card.title}</h3>
                </div>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-evergreen-600">{card.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {card.labels.map((l) => (
                    <span key={l} className="pill">
                      {l}
                    </span>
                  ))}
                </div>
                <Link
                  to={card.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-evergreen-900 transition group-hover:gap-2.5"
                >
                  Explore feature <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}