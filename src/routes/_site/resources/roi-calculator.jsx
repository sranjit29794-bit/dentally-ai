import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section } from "@/components/site/Bits";

export const Route = createFileRoute("/_site/resources/roi-calculator")({
  head: () => ({
    meta: [
      { title: "ROI Calculator — Cedarline" },
      { name: "description", content: "Estimate the missed-call recovery, additional appointments and time saved by automating your dental front desk." },
    ],
  }),
  component: ROICalculatorPage,
});

const FIELDS = [
  { key: "dentists", label: "Number of dentists", min: 1, max: 25, step: 1, suffix: "" },
  { key: "locations", label: "Number of locations", min: 1, max: 12, step: 1, suffix: "" },
  { key: "callsPerDay", label: "Incoming calls per day", min: 10, max: 400, step: 5, suffix: "" },
  { key: "missedPct", label: "Percentage of missed calls", min: 2, max: 45, step: 1, suffix: "%" },
  { key: "avgValue", label: "Average appointment value", min: 500, max: 25000, step: 500, suffix: "₹" },
  { key: "overduePatients", label: "Overdue patients on file", min: 0, max: 3000, step: 25, suffix: "" },
  { key: "staffHours", label: "Monthly staff hours on follow-ups", min: 0, max: 200, step: 2, suffix: "h" },
];

const DEFAULTS = {
  dentists: 3,
  locations: 1,
  callsPerDay: 85,
  missedPct: 22,
  avgValue: 4500,
  overduePatients: 640,
  staffHours: 46,
};

const inr = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    Math.round(value)
  );

function ROICalculatorPage() {
  const [values, setValues] = useState(DEFAULTS);

  const results = useMemo(() => {
    const workingDays = 26;
    const monthlyCalls = values.callsPerDay * workingDays;
    const missedMonthly = monthlyCalls * (values.missedPct / 100);
    const recovered = missedMonthly * 0.7;
    const additionalAppointments = Math.round(recovered * 0.35 + values.overduePatients * 0.04);
    const monthlyRevenue = additionalAppointments * values.avgValue;
    const hoursSaved = values.staffHours * 0.55 + (recovered * 2.5) / 60;
    return {
      recovered: Math.round(recovered),
      additionalAppointments,
      monthlyRevenue,
      annualRevenue: monthlyRevenue * 12,
      hoursSaved: Math.round(hoursSaved),
    };
  }, [values]);

  const set = (key, raw) => {
    const n = Number(raw);
    setValues((v) => ({ ...v, [key]: Number.isNaN(n) ? 0 : n }));
  };

  return (
    <>
      <PageHero
        eyebrow="Resources · ROI calculator"
        title="What is an unanswered call worth?"
        description="Adjust the inputs to see an illustrative estimate of the appointments and time a fully answered front desk could return to your practice."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[24px] border border-evergreen-100 bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Your practice</p>
              <button
                type="button"
                onClick={() => setValues(DEFAULTS)}
                className="text-[11.5px] font-medium text-evergreen-600 underline-offset-4 hover:underline"
              >
                Reset
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {FIELDS.map((f) => (
                <div key={f.key}>
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor={f.key} className="text-[12.5px] font-medium text-evergreen-800">
                      {f.label}
                    </label>
                    <div className="flex items-center gap-1 rounded-[10px] border border-evergreen-200 px-2.5 py-1.5">
                      {f.suffix === "₹" ? <span className="text-[11px] text-evergreen-500">₹</span> : null}
                      <input
                        id={f.key}
                        type="number"
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        value={values[f.key]}
                        onChange={(e) => set(f.key, e.target.value)}
                        className="w-[76px] bg-transparent text-right text-[12.5px] font-medium text-evergreen-950 outline-none"
                      />
                      {f.suffix && f.suffix !== "₹" ? (
                        <span className="text-[11px] text-evergreen-500">{f.suffix}</span>
                      ) : null}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={values[f.key]}
                    onChange={(e) => set(f.key, e.target.value)}
                    className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-evergreen-100 accent-evergreen-800"
                    aria-label={f.label}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[24px] bg-evergreen-950 p-6 sm:p-7">
              <p className="text-[11px] uppercase tracking-[0.16em] text-evergreen-400">Monthly opportunity</p>
              <p className="mt-2 font-display text-[clamp(2rem,4vw,2.7rem)] font-medium leading-none text-white">
                {inr(results.monthlyRevenue)}
              </p>
              <p className="mt-2 text-[12px] text-evergreen-300">
                Illustrative only — not guaranteed revenue. Annualised: {inr(results.annualRevenue)}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-display text-[24px] font-medium text-white">{results.recovered}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-evergreen-300">Missed calls recovered per month</p>
                </div>
                <div>
                  <p className="font-display text-[24px] font-medium text-white">{results.additionalAppointments}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-evergreen-300">Additional appointments per month</p>
                </div>
                <div>
                  <p className="font-display text-[24px] font-medium text-white">{results.hoursSaved} hrs</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-evergreen-300">Staff time returned each month</p>
                </div>
                <div>
                  <p className="font-display text-[24px] font-medium text-white">
                    {Math.round(values.callsPerDay * 26 * (values.missedPct / 100))}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-evergreen-300">Calls currently going unanswered</p>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-evergreen-100 bg-white p-6">
              <p className="text-[11.5px] font-medium text-evergreen-900">How this is estimated</p>
              <ul className="mt-3 space-y-2 text-[11.5px] leading-relaxed text-evergreen-600">
                <li>· 26 working days per month across the locations entered.</li>
                <li>· 70% of missed calls assumed recoverable through automated callback.</li>
                <li>· 35% of recovered calls assumed to convert into a booked appointment.</li>
                <li>· 4% of overdue patients assumed bookable in a recall campaign.</li>
                <li>· 55% of manual follow-up time assumed removed.</li>
              </ul>
              <p className="mt-3 text-[11px] text-evergreen-400">
                These are modelling assumptions for illustration, not a performance guarantee.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CTABand
        title="Want the numbers for your group?"
        description="We will model this against your actual call volume, appointment values and recall list."
      />
    </>
  );
}