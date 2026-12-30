import { useState } from "react";
import { Check } from "lucide-react";
import { Section, SectionHead } from "@/components/site/Bits";
import { cn } from "@/lib/utils";

const SCENARIOS = [
  {
    key: "new",
    label: "New patient",
    intent: "New patient inquiry",
    messages: [
      { role: "patient", text: "Do you take new patients? I chipped a tooth." },
      { role: "ai", text: "We do. I can get you in with Dr. Patel tomorrow at 9:40am for a same-day repair." },
      { role: "patient", text: "That works, but I'm nervous about the cost." },
      { role: "ai", text: "Understood. I'll note that and have the team review your coverage before you arrive." },
    ],
    outcome: "Appointment booked · Insurance review flagged",
  },
  {
    key: "existing",
    label: "Existing patient",
    intent: "Hygiene booking",
    messages: [
      { role: "patient", text: "Hi, it's Dana Whitfield. Time for my cleaning." },
      { role: "ai", text: "Welcome back, Dana. You're due for a hygiene visit. Wednesdays still work best?" },
      { role: "patient", text: "Yes, mornings if you have them." },
      { role: "ai", text: "Wednesday 8:30am with Jamie, our hygienist. Confirmed." },
    ],
    outcome: "Appointment booked · Reminder scheduled",
  },
  {
    key: "reschedule",
    label: "Rescheduling",
    intent: "Reschedule request",
    messages: [
      { role: "patient", text: "I need to move my Friday crown fitting." },
      { role: "ai", text: "No problem. I can hold Monday 11:00am or Thursday 3:30pm with Dr. Osei." },
      { role: "patient", text: "Monday, please." },
      { role: "ai", text: "Moved to Monday 11:00am. I've let the lab know the new fitting date." },
    ],
    outcome: "Appointment rescheduled · Lab notified",
  },
  {
    key: "insurance",
    label: "Insurance",
    intent: "Coverage question",
    messages: [
      { role: "patient", text: "Is a night guard covered under my plan?" },
      { role: "ai", text: "Most plans cover part of it. I can start a verification and call you back today." },
      { role: "patient", text: "Please do." },
      { role: "ai", text: "Verification started. I've added it to the front desk's review queue with your plan details." },
    ],
    outcome: "Verification workflow started · Staff task created",
  },
  {
    key: "followup",
    label: "Treatment follow-up",
    intent: "Unscheduled treatment",
    messages: [
      { role: "ai", text: "Hi Marcus, it's Ava from Northgate Dental. Dr. Patel recommended a filling in June." },
      { role: "patient", text: "I've been meaning to call about that." },
      { role: "ai", text: "I have two openings this week. Would Thursday at 4:10pm suit you?" },
      { role: "patient", text: "Yes, book it." },
    ],
    outcome: "Treatment scheduled · Campaign marked converted",
  },
];

export default function PatientExperience() {
  const [active, setActive] = useState("new");
  const scenario = SCENARIOS.find((s) => s.key === active);

  return (
    <Section>
      <SectionHead
        eyebrow="Patient experience"
        title="Conversations that sound like your practice."
        description="Pick a scenario to see how Cedarline handles the calls your front desk fields every day."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {SCENARIOS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(s.key)}
              className={cn(
                "shrink-0 rounded-[14px] border px-4 py-3 text-left text-[12.5px] font-medium transition lg:w-full",
                active === s.key
                  ? "border-evergreen-900 bg-evergreen-900 text-white"
                  : "border-evergreen-100 bg-white text-evergreen-800 hover:border-evergreen-200"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="rounded-[24px] border border-evergreen-100 bg-evergreen-50/50 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="pill bg-white">{scenario.intent}</span>
            <span className="text-[11px] text-evergreen-500">Synthetic conversation</span>
          </div>

          <div className="mt-5 space-y-3">
            {scenario.messages.map((m, i) => (
              <div key={i} className={cn("flex", m.role === "patient" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[85%] rounded-[16px] px-4 py-3 text-[13px] leading-relaxed",
                    m.role === "patient"
                      ? "rounded-br-[5px] bg-white text-evergreen-900 shadow-soft"
                      : "rounded-bl-[5px] bg-evergreen-900 text-white"
                  )}
                >
                  {m.role === "ai" ? (
                    <p className="mb-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-evergreen-300">
                      Ava
                    </p>
                  ) : null}
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-[14px] border border-evergreen-100 bg-white px-4 py-3">
            <Check className="h-3.5 w-3.5 text-evergreen-600" />
            <p className="text-[12px] font-medium text-evergreen-900">{scenario.outcome}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}