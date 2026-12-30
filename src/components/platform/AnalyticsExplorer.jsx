import { useState } from "react";
import { Section, SectionHead, DemoBadge } from "@/components/site/Bits";
import { AreaTrend, Bars, Donut } from "@/components/site/Charts";
import { cn } from "@/lib/utils";

const RANGES = {
  "7d": {
    label: "Last 7 days",
    metrics: [
      { label: "Inbound calls", value: "412" },
      { label: "Outbound calls", value: "268" },
      { label: "Calls answered", value: "404" },
      { label: "Calls escalated", value: "31" },
      { label: "Appointments booked", value: "148" },
      { label: "Conversion rate", value: "35.9%" },
      { label: "Avg. call duration", value: "2m 41s" },
      { label: "Follow-ups completed", value: "236" },
    ],
    trend: [
      { label: "Mon", value: 58 },
      { label: "Tue", value: 71 },
      { label: "Wed", value: 64 },
      { label: "Thu", value: 82 },
      { label: "Fri", value: 76 },
      { label: "Sat", value: 39 },
      { label: "Sun", value: 22 },
    ],
    bookings: [
      { label: "Mon", value: 21 },
      { label: "Tue", value: 28 },
      { label: "Wed", value: 24 },
      { label: "Thu", value: 33 },
      { label: "Fri", value: 29 },
      { label: "Sat", value: 13 },
    ],
    outcomes: [
      { label: "Booked", value: 148, color: "#274F39" },
      { label: "Resolved", value: 196, color: "#6B9C7C" },
      { label: "Escalated", value: 31, color: "#C6DCCB" },
      { label: "Missed", value: 8, color: "#E7DFCE" },
    ],
    campaign: [
      { label: "Recall", value: 92 },
      { label: "Reminder", value: 74 },
      { label: "Recovery", value: 41 },
      { label: "Reactivation", value: 28 },
    ],
  },
  "30d": {
    label: "Last 30 days",
    metrics: [
      { label: "Inbound calls", value: "1,842" },
      { label: "Outbound calls", value: "1,104" },
      { label: "Calls answered", value: "1,835" },
      { label: "Calls escalated", value: "118" },
      { label: "Appointments booked", value: "612" },
      { label: "Conversion rate", value: "33.2%" },
      { label: "Avg. call duration", value: "2m 54s" },
      { label: "Follow-ups completed", value: "1,096" },
    ],
    trend: [
      { label: "W1", value: 386 },
      { label: "W2", value: 442 },
      { label: "W3", value: 468 },
      { label: "W4", value: 546 },
    ],
    bookings: [
      { label: "W1", value: 128 },
      { label: "W2", value: 146 },
      { label: "W3", value: 158 },
      { label: "W4", value: 180 },
    ],
    outcomes: [
      { label: "Booked", value: 612, color: "#274F39" },
      { label: "Resolved", value: 704, color: "#6B9C7C" },
      { label: "Escalated", value: 118, color: "#C6DCCB" },
      { label: "Missed", value: 7, color: "#E7DFCE" },
    ],
    campaign: [
      { label: "Recall", value: 402 },
      { label: "Reminder", value: 318 },
      { label: "Recovery", value: 164 },
      { label: "Reactivation", value: 96 },
    ],
  },
  "90d": {
    label: "Last 90 days",
    metrics: [
      { label: "Inbound calls", value: "5,214" },
      { label: "Outbound calls", value: "3,388" },
      { label: "Calls answered", value: "5,188" },
      { label: "Calls escalated", value: "342" },
      { label: "Appointments booked", value: "1,706" },
      { label: "Conversion rate", value: "32.7%" },
      { label: "Avg. call duration", value: "3m 02s" },
      { label: "Follow-ups completed", value: "3,142" },
    ],
    trend: [
      { label: "Sep", value: 1620 },
      { label: "Oct", value: 1712 },
      { label: "Nov", value: 1882 },
    ],
    bookings: [
      { label: "Sep", value: 520 },
      { label: "Oct", value: 568 },
      { label: "Nov", value: 618 },
    ],
    outcomes: [
      { label: "Booked", value: 1706, color: "#274F39" },
      { label: "Resolved", value: 2014, color: "#6B9C7C" },
      { label: "Escalated", value: 342, color: "#C6DCCB" },
      { label: "Missed", value: 26, color: "#E7DFCE" },
    ],
    campaign: [
      { label: "Recall", value: 1184 },
      { label: "Reminder", value: 962 },
      { label: "Recovery", value: 486 },
      { label: "Reactivation", value: 302 },
    ],
  },
};

const ACTIVITY = [
  { time: "09:41", caller: "Aarav Sharma", intent: "New patient booking", outcome: "Booked", staff: "Neha K." },
  { time: "10:12", caller: "Diya Patel", intent: "Reschedule request", outcome: "Rescheduled", staff: "AI" },
  { time: "11:04", caller: "Ishaan Reddy", intent: "Insurance question", outcome: "Escalated", staff: "Dr. Rao" },
  { time: "12:38", caller: "Meera Nair", intent: "Hygiene recall", outcome: "Booked", staff: "AI" },
  { time: "14:22", caller: "Kabir Singh", intent: "Treatment follow-up", outcome: "Booked", staff: "Priya S." },
  { time: "16:05", caller: "Riya Desai", intent: "Emergency — chipped tooth", outcome: "Escalated", staff: "Dr. Mehta" },
];

export default function AnalyticsExplorer() {
  const [range, setRange] = useState("30d");
  const data = RANGES[range];

  return (
    <Section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHead eyebrow="Analytics" title="One dashboard for every conversation." align="left" />
        <div className="flex items-center gap-2">
          <DemoBadge>Sample data</DemoBadge>
          <div className="flex rounded-full bg-evergreen-50 p-1">
            {Object.entries(RANGES).map(([key, r]) => (
              <button
                key={key}
                type="button"
                onClick={() => setRange(key)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11.5px] font-medium transition",
                  range === key ? "bg-white text-evergreen-950 shadow-soft" : "text-evergreen-600"
                )}
              >
                {r.label.replace("Last ", "")}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {data.metrics.map((m) => (
          <div key={m.label} className="rounded-[16px] border border-evergreen-100 bg-white px-4 py-4">
            <p className="text-[10.5px] uppercase tracking-[0.13em] text-evergreen-500">{m.label}</p>
            <p className="mt-2 font-display text-[24px] font-medium leading-none text-evergreen-950">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[20px] border border-evergreen-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-evergreen-950">Call volume</p>
            <span className="text-[10.5px] text-evergreen-500">{data.label}</span>
          </div>
          <div className="mt-4">
            <AreaTrend data={data.trend} height={200} />
          </div>
        </div>
        <div className="rounded-[20px] border border-evergreen-100 bg-white p-5">
          <p className="text-[12px] font-medium text-evergreen-950">Call outcomes</p>
          <div className="mt-4">
            <Donut segments={data.outcomes} size={148} centerLabel="Answered" centerValue="99.6%" />
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[20px] border border-evergreen-100 bg-white p-5">
          <p className="text-[12px] font-medium text-evergreen-950">Appointments booked</p>
          <div className="mt-5">
            <Bars data={data.bookings} height={170} />
          </div>
        </div>
        <div className="rounded-[20px] border border-evergreen-100 bg-white p-5">
          <p className="text-[12px] font-medium text-evergreen-950">Campaign performance</p>
          <div className="mt-5">
            <Bars data={data.campaign} height={170} color="#C6DCCB" />
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-[20px] border border-evergreen-100 bg-white">
        <div className="flex items-center justify-between border-b border-evergreen-100 px-5 py-4">
          <p className="text-[12px] font-medium text-evergreen-950">Recent activity</p>
          <span className="text-[10.5px] text-evergreen-500">Today · synthetic records</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-evergreen-50 text-[10px] uppercase tracking-[0.12em] text-evergreen-500">
                <th className="px-5 py-2.5 font-medium">Time</th>
                <th className="px-5 py-2.5 font-medium">Caller</th>
                <th className="px-5 py-2.5 font-medium">Intent</th>
                <th className="px-5 py-2.5 font-medium">Outcome</th>
                <th className="px-5 py-2.5 font-medium">Handled by</th>
              </tr>
            </thead>
            <tbody>
              {ACTIVITY.map((row) => (
                <tr key={row.time} className="border-b border-evergreen-50 last:border-0">
                  <td className="px-5 py-3 text-[12px] text-evergreen-500">{row.time}</td>
                  <td className="px-5 py-3 text-[12px] font-medium text-evergreen-950">{row.caller}</td>
                  <td className="px-5 py-3 text-[12px] text-evergreen-600">{row.intent}</td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10.5px] font-medium",
                        row.outcome === "Booked"
                          ? "bg-evergreen-100 text-evergreen-800"
                          : row.outcome === "Escalated"
                            ? "bg-sand-100 text-evergreen-700"
                            : "bg-evergreen-50 text-evergreen-600"
                      )}
                    >
                      {row.outcome}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-[12px] text-evergreen-600">{row.staff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}