import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatCard, Loading, StatusBadge } from "@/components/app/Ui";
import { TrendArea, ColumnChart, DonutChart } from "@/components/app/AppCharts";
import { useEntityList } from "@/hooks/useEntityList";
import { cn } from "@/lib/utils";
import { fmtDate, fmtDuration } from "@/lib/format";

export const Route = createFileRoute("/_authed/app/analytics")({
  ssr: false,
  component: AnalyticsPage,
});

const RANGES = [
  { key: 7, label: "7 days" },
  { key: 30, label: "30 days" },
  { key: 90, label: "90 days" },
];

const within = (iso, days) => {
  if (!iso) return false;
  const diff = (Date.now() - new Date(iso).getTime()) / 86400000;
  return diff <= days;
};

function AnalyticsPage() {
  const { items: calls, loading } = useEntityList("Call");
  const { items: appointments } = useEntityList("Appointment");
  const { items: followUps } = useEntityList("FollowUp");
  const { items: campaigns } = useEntityList("Campaign");
  const [range, setRange] = useState(30);

  const data = useMemo(() => {
    const scoped = calls.filter((c) => within(c.started_at, range));
    const booked = scoped.filter((c) => c.status === "booked").length;
    const answered = scoped.filter((c) => c.status !== "missed").length;
    const escalated = scoped.filter((c) => c.status === "escalated").length;
    const missed = scoped.filter((c) => c.status === "missed" || c.status === "voicemail").length;
    const avgDuration = scoped.length
      ? Math.round(scoped.reduce((s, c) => s + (c.duration_seconds || 0), 0) / scoped.length)
      : 0;

    const buckets = range === 7 ? 7 : range === 30 ? 4 : 3;
    const series = Array.from({ length: buckets }, (_, i) => {
      const size = range / buckets;
      const start = Date.now() - (buckets - i) * size * 86400000;
      const end = Date.now() - (buckets - i - 1) * size * 86400000;
      return {
        label: range === 7
          ? new Date(end).toLocaleDateString("en-IN", { weekday: "short" })
          : range === 30
            ? `W${i + 1}`
            : new Date(end).toLocaleDateString("en-IN", { month: "short" }),
        value: scoped.filter((c) => {
          const t = new Date(c.started_at).getTime();
          return t >= start && t < end;
        }).length,
      };
    });

    const bookings = Array.from({ length: buckets }, (_, i) => {
      const size = range / buckets;
      const start = Date.now() - (buckets - i) * size * 86400000;
      const end = Date.now() - (buckets - i - 1) * size * 86400000;
      return {
        label: series[i].label,
        value: appointments.filter((a) => {
          const t = new Date(`${a.date}T00:00:00`).getTime();
          return t >= start && t < end;
        }).length,
      };
    });

    return {
      scoped,
      booked,
      answered,
      escalated,
      missed,
      avgDuration,
      series,
      bookings,
      followUpsCompleted: followUps.filter((f) => f.status === "completed").length,
      outcomes: [
        { label: "Booked", value: booked, color: "#274F39" },
        { label: "Resolved", value: scoped.filter((c) => c.status === "resolved").length, color: "#6B9C7C" },
        { label: "Escalated", value: escalated, color: "#C6DCCB" },
        { label: "Missed", value: missed, color: "#E7DFCE" },
      ].filter((o) => o.value > 0),
    };
  }, [calls, appointments, followUps, range]);

  return (
    <>
      <AppTopbar title="Analytics" subtitle="Practice performance from live dashboard records" />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-[11.5px] text-evergreen-500">{data.scoped.length} calls in the selected period</p>
          <div className="flex rounded-full bg-evergreen-50 p-1">
            {RANGES.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRange(r.key)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-medium transition",
                  range === r.key ? "bg-white text-evergreen-950 shadow-soft" : "text-evergreen-600"
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? <Loading label="Crunching the numbers" /> : null}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Inbound calls" value={data.scoped.length} hint="in period" />
          <StatCard label="Calls answered" value={data.answered} delta={data.scoped.length ? `${Math.round((data.answered / data.scoped.length) * 100)}%` : "—"} />
          <StatCard label="Appointments booked" value={data.booked} hint="via AI" />
          <StatCard label="Avg. call duration" value={fmtDuration(data.avgDuration)} hint="per conversation" />
          <StatCard label="Escalated to staff" value={data.escalated} hint="human handover" />
          <StatCard label="Missed calls" value={data.missed} hint="unanswered" />
          <StatCard label="Follow-ups completed" value={data.followUpsCompleted} hint="all time" />
          <StatCard
            label="Conversion rate"
            value={data.scoped.length ? `${Math.round((data.booked / data.scoped.length) * 100)}%` : "—"}
            hint="call to booking"
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Panel title="Call volume">
            <div className="p-4"><TrendArea data={data.series} id="callsTrend" /></div>
          </Panel>
          <Panel title="Call outcomes">
            {data.outcomes.length ? (
              <div className="p-4">
                <DonutChart data={data.outcomes} height={170} />
                <div className="mt-2 space-y-1.5">
                  {data.outcomes.map((o) => (
                    <div key={o.label} className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1.5 text-evergreen-600">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: o.color }} />
                        {o.label}
                      </span>
                      <span className="font-medium text-evergreen-950">{o.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="px-4 py-12 text-center text-[11px] text-evergreen-400">No call outcomes in this period.</p>
            )}
          </Panel>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel title="Appointments booked">
            <div className="p-4"><ColumnChart data={data.bookings} /></div>
          </Panel>
          <Panel title="Campaign performance">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left">
                <thead>
                  <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                    <th className="px-4 py-2.5 font-medium">Campaign</th>
                    <th className="px-4 py-2.5 font-medium">Contacted</th>
                    <th className="px-4 py-2.5 font-medium">Booked</th>
                    <th className="px-4 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((c) => (
                    <tr key={c.id} className="border-b border-evergreen-50 last:border-0">
                      <td className="px-4 py-2.5">
                        <p className="text-[11.5px] font-medium text-evergreen-950">{c.name}</p>
                        <p className="text-[10px] text-evergreen-400">{c.type}</p>
                      </td>
                      <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{c.contacted_count || 0}</td>
                      <td className="px-4 py-2.5 text-[11px] font-medium text-evergreen-900">{c.booked_count || 0}</td>
                      <td className="px-4 py-2.5"><StatusBadge status={c.status} /></td>
                    </tr>
                  ))}
                  {campaigns.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-10 text-center text-[11px] text-evergreen-400">No campaigns yet.</td></tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <Panel title="Recent activity">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                  <th className="px-4 py-2.5 font-medium">Date</th>
                  <th className="px-4 py-2.5 font-medium">Caller</th>
                  <th className="px-4 py-2.5 font-medium">Intent</th>
                  <th className="px-4 py-2.5 font-medium">Status</th>
                  <th className="px-4 py-2.5 font-medium">Handled by</th>
                </tr>
              </thead>
              <tbody>
                {[...data.scoped]
                  .sort((a, b) => new Date(b.started_at || 0) - new Date(a.started_at || 0))
                  .slice(0, 8)
                  .map((c) => (
                    <tr key={c.id} className="border-b border-evergreen-50 last:border-0">
                      <td className="px-4 py-2.5 text-[11px] text-evergreen-500">{fmtDate(c.started_at)}</td>
                      <td className="px-4 py-2.5 text-[11.5px] font-medium text-evergreen-950">{c.caller_name}</td>
                      <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{c.intent}</td>
                      <td className="px-4 py-2.5"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{c.assigned_to || "AI"}</td>
                    </tr>
                  ))}
                {data.scoped.length === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-10 text-center text-[11px] text-evergreen-400">No activity in this period.</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </>
  );
}