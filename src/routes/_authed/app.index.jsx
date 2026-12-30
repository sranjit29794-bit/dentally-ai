import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, PhoneCall, CalendarCheck, Clock, Megaphone } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { StatCard, Panel, StatusBadge, Loading, EmptyState } from "@/components/app/Ui";
import { TrendArea, DonutChart } from "@/components/app/AppCharts";
import { useEntityList } from "@/hooks/useEntityList";
import { fmtDuration, fmtTime, to12h, todayISO } from "@/lib/format";

export const Route = createFileRoute("/_authed/app/")({
  ssr: false,
  component: OverviewPage,
});

const sameDay = (iso) => {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
};

function lastSevenDays(calls) {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toDateString();
    days.push({
      label: d.toLocaleDateString("en-IN", { weekday: "short" }),
      value: calls.filter((c) => c.started_at && new Date(c.started_at).toDateString() === key).length,
    });
  }
  return days;
}

function OverviewPage() {
  const { items: calls, loading } = useEntityList("Call");
  const { items: appointments } = useEntityList("Appointment");
  const { items: followUps } = useEntityList("FollowUp");
  const { items: campaigns } = useEntityList("Campaign");

  const todayCalls = calls.filter((c) => sameDay(c.started_at));
  const answered = todayCalls.filter((c) => c.status !== "missed").length;
  const booked = calls.filter((c) => c.status === "booked").length;
  const pendingFollowUps = followUps.filter((f) => f.status !== "completed");
  const activeCampaigns = campaigns.filter((c) => c.status === "running");
  const todaysAppointments = appointments
    .filter((a) => a.date === todayISO())
    .sort((a, b) => a.start_time.localeCompare(b.start_time));

  const outcomes = [
    { label: "Booked", value: calls.filter((c) => c.status === "booked").length, color: "#274F39" },
    { label: "Resolved", value: calls.filter((c) => c.status === "resolved").length, color: "#6B9C7C" },
    { label: "Escalated", value: calls.filter((c) => c.status === "escalated").length, color: "#C6DCCB" },
    { label: "Missed", value: calls.filter((c) => c.status === "missed" || c.status === "voicemail").length, color: "#E7DFCE" },
  ].filter((o) => o.value > 0);

  const recent = [...calls]
    .sort((a, b) => new Date(b.started_at || 0) - new Date(a.started_at || 0))
    .slice(0, 6);

  return (
    <>
      <AppTopbar
        title="Overview"
        subtitle={new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
      />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard label="Calls today" value={todayCalls.length} hint="all locations" tone="dark" />
          <StatCard label="Answered" value={answered} delta={todayCalls.length ? `${Math.round((answered / todayCalls.length) * 100)}%` : "—"} />
          <StatCard label="Appointments booked" value={booked} hint="from AI conversations" />
          <StatCard label="Pending follow-ups" value={pendingFollowUps.length} hint="needs outreach" />
          <StatCard label="Active campaigns" value={activeCampaigns.length} hint="running now" />
        </div>

        {loading ? (
          <Loading label="Loading your practice" />
        ) : (
          <>
            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
              <Panel
                title="Call volume · last 7 days"
                action={<Link to="/app/analytics" className="text-[11px] font-medium text-evergreen-700">Open analytics</Link>}
              >
                <div className="p-4">
                  <TrendArea data={lastSevenDays(calls)} />
                </div>
              </Panel>

              <Panel title="Call outcomes">
                {outcomes.length ? (
                  <div className="p-4">
                    <DonutChart data={outcomes} height={160} />
                    <div className="mt-2 space-y-1.5">
                      {outcomes.map((o) => (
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
                  <div className="p-4">
                    <EmptyState title="No calls recorded yet" body="Calls will appear here once the AI receptionist starts handling them." />
                  </div>
                )}
              </Panel>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
              <Panel
                title="Recent activity"
                action={<Link to="/app/calls" className="text-[11px] font-medium text-evergreen-700">View all calls</Link>}
              >
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left">
                    <thead>
                      <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                        <th className="px-4 py-2 font-medium">Caller</th>
                        <th className="px-4 py-2 font-medium">Intent</th>
                        <th className="px-4 py-2 font-medium">Time</th>
                        <th className="px-4 py-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recent.map((c) => (
                        <tr key={c.id} className="border-b border-evergreen-50 last:border-0">
                          <td className="px-4 py-2.5">
                            <Link to="/app/calls/$callId" params={{ callId: c.id }} className="text-[11.5px] font-medium text-evergreen-950 hover:underline">
                              {c.caller_name}
                            </Link>
                            <p className="text-[10px] text-evergreen-400">{c.phone}</p>
                          </td>
                          <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{c.intent}</td>
                          <td className="px-4 py-2.5 text-[11px] text-evergreen-500">{fmtTime(c.started_at)}</td>
                          <td className="px-4 py-2.5"><StatusBadge status={c.status} /></td>
                        </tr>
                      ))}
                      {recent.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-4 py-10 text-center text-[11.5px] text-evergreen-400">
                            No calls yet.
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </Panel>

              <div className="space-y-4">
                <Panel
                  title="Today's schedule"
                  action={<Link to="/app/appointments" className="text-[11px] font-medium text-evergreen-700">Calendar</Link>}
                >
                  <div className="divide-y divide-evergreen-50">
                    {todaysAppointments.slice(0, 5).map((a) => (
                      <div key={a.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-[11.5px] font-medium text-evergreen-950">{a.patient_name}</p>
                          <p className="text-[10px] text-evergreen-500">{a.appointment_type} · {a.provider}</p>
                        </div>
                        <span className="shrink-0 text-[10.5px] font-medium text-evergreen-700">{to12h(a.start_time)}</span>
                      </div>
                    ))}
                    {todaysAppointments.length === 0 ? (
                      <p className="px-4 py-8 text-center text-[11px] text-evergreen-400">Nothing scheduled today.</p>
                    ) : null}
                  </div>
                </Panel>

                <Panel title="Follow-ups needing attention">
                  <div className="divide-y divide-evergreen-50">
                    {pendingFollowUps.slice(0, 4).map((f) => (
                      <div key={f.id} className="flex items-center justify-between gap-2 px-4 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-[11.5px] font-medium text-evergreen-950">{f.patient_name}</p>
                          <p className="text-[10px] text-evergreen-500">{f.type}</p>
                        </div>
                        <StatusBadge status={f.status} />
                      </div>
                    ))}
                    {pendingFollowUps.length === 0 ? (
                      <p className="px-4 py-8 text-center text-[11px] text-evergreen-400">All caught up.</p>
                    ) : null}
                  </div>
                </Panel>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: PhoneCall, label: "Avg. call duration", value: calls.length ? fmtDuration(Math.round(calls.reduce((s, c) => s + (c.duration_seconds || 0), 0) / calls.length)) : "—" },
                { icon: CalendarCheck, label: "AI bookings", value: appointments.filter((a) => a.source === "AI receptionist").length },
                { icon: Megaphone, label: "Campaign bookings", value: campaigns.reduce((s, c) => s + (c.booked_count || 0), 0) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 rounded-[14px] border border-evergreen-100 bg-white px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-evergreen-50 text-evergreen-700">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">{label}</p>
                    <p className="text-[13px] font-medium text-evergreen-950">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}