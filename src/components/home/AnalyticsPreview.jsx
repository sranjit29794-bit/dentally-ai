import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section, SectionHead, DemoBadge } from "@/components/site/Bits";
import { AreaTrend, Donut } from "@/components/site/Charts";
import { cn } from "@/lib/utils";

const SERIES = {
  calls: {
    label: "Calls handled",
    total: "1,842",
    delta: "+14.2% vs last month",
    data: [
      { label: "Jul", value: 980 },
      { label: "Aug", value: 1120 },
      { label: "Sep", value: 1040 },
      { label: "Oct", value: 1310 },
      { label: "Nov", value: 1490 },
      { label: "Dec", value: 1842 },
    ],
  },
  booked: {
    label: "Appointments booked",
    total: "612",
    delta: "+9.6% vs last month",
    data: [
      { label: "Jul", value: 318 },
      { label: "Aug", value: 402 },
      { label: "Sep", value: 366 },
      { label: "Oct", value: 455 },
      { label: "Nov", value: 521 },
      { label: "Dec", value: 612 },
    ],
  },
  followups: {
    label: "Follow-ups completed",
    total: "1,096",
    delta: "+21.8% vs last month",
    data: [
      { label: "Jul", value: 540 },
      { label: "Aug", value: 620 },
      { label: "Sep", value: 710 },
      { label: "Oct", value: 830 },
      { label: "Nov", value: 940 },
      { label: "Dec", value: 1096 },
    ],
  },
};

const STATS = [
  { label: "Total calls handled", value: "1,842" },
  { label: "Appointments booked", value: "612" },
  { label: "Missed calls", value: "7" },
  { label: "Resolution rate", value: "94%" },
];

export default function AnalyticsPreview() {
  const [tab, setTab] = useState("calls");
  const series = SERIES[tab];

  return (
    <Section>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead
          eyebrow="Analytics"
          title="Know exactly what your front desk is doing."
          description="Every call, booking and follow-up becomes a number your practice can act on."
          align="left"
        />
        <DemoBadge>Sample data</DemoBadge>
      </div>

      <div className="mt-10 rounded-[26px] border border-evergreen-100 bg-white p-5 shadow-soft sm:p-7">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-[16px] bg-evergreen-50/60 px-4 py-3.5">
              <p className="text-[10.5px] uppercase tracking-[0.14em] text-evergreen-500">{s.label}</p>
              <p className="mt-1.5 font-display text-[24px] font-medium leading-none text-evergreen-950">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-[18px] border border-evergreen-100 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-evergreen-500">{series.label}</p>
                <p className="mt-1 font-display text-[26px] font-medium leading-none text-evergreen-950">
                  {series.total}
                </p>
                <p className="mt-1 text-[11px] text-evergreen-600">{series.delta}</p>
              </div>
              <div className="flex rounded-full bg-evergreen-50 p-1">
                {Object.entries(SERIES).map(([key, s]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[11px] font-medium capitalize transition",
                      tab === key ? "bg-white text-evergreen-950 shadow-soft" : "text-evergreen-600"
                    )}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <AreaTrend data={series.data} height={200} />
            </div>
          </div>

          <div className="rounded-[18px] border border-evergreen-100 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-evergreen-500">Call outcomes</p>
            <div className="mt-5">
              <Donut
                segments={[
                  { label: "Booked", value: 612, color: "#274F39" },
                  { label: "Answered & resolved", value: 704, color: "#6B9C7C" },
                  { label: "Escalated to staff", value: 118, color: "#C6DCCB" },
                  { label: "No answer", value: 7, color: "#E7DFCE" },
                ]}
                size={150}
                centerLabel="Resolution rate"
                centerValue="94%"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            to="/platform/analytics"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-evergreen-900 hover:gap-2.5"
          >
            Open the full analytics tour <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Section>
  );
}