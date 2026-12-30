import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Bot, PhoneCall, CalendarCheck, ArrowUpRight, AlertTriangle, Loader2 } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatCard, StatusBadge, Loading } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import { fmtDuration, fmtTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/app/ai-receptionist")({
  ssr: false,
  component: AIReceptionistPage,
});

const RULES = [
  { condition: "Patient describes severe pain with swelling", action: "Transfer to clinical line within 1 minute" },
  { condition: "Caller asks for a person", action: "Transfer to front desk with transcript" },
  { condition: "Insurance or payment arrangement question", action: "Create review task for the treatment coordinator" },
  { condition: "Caller is a new patient outside opening hours", action: "Book the earliest available slot and send intake link" },
  { condition: "Complaint about previous treatment", action: "Escalate to practice manager, no automated resolution" },
];

function AIReceptionistPage() {
  const { items: calls, loading } = useEntityList("Call");
  const { items: practices, reload } = useEntityList("Practice");
  const [saving, setSaving] = useState(false);
  const practice = practices[0] || null;

  const today = new Date().toDateString();
  const todays = useMemo(
    () => calls.filter((c) => c.started_at && new Date(c.started_at).toDateString() === today),
    [calls, today]
  );
  const attention = calls.filter((c) => c.status === "escalated" || c.status === "missed");
  const active = practice?.status !== "paused";

  const toggle = async () => {
    if (!practice) return;
    setSaving(true);
    try {
      await dataClient.entities.Practice.update(practice.id, { status: active ? "paused" : "active" });
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <AppTopbar title="AI Receptionist" subtitle="Inbound call handling and escalation" />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-col gap-4 rounded-[18px] bg-evergreen-950 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
              <Bot className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-[13px] font-medium text-white">Ava · AI receptionist</p>
              <p className="mt-0.5 max-w-[420px] text-[11.5px] leading-relaxed text-evergreen-300">
                {active
                  ? "Answering inbound calls for all three locations. Escalations follow the rules below."
                  : "Paused. New calls are not being answered by the AI in this demo."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggle}
            disabled={saving || !practice}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[11.5px] font-medium disabled:opacity-50",
              active ? "bg-white text-evergreen-950" : "bg-evergreen-900 text-white ring-1 ring-white/20"
            )}
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            {active ? "Pause answering" : "Resume answering"}
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Calls today" value={todays.length} hint="inbound" />
          <StatCard label="Booked by AI" value={todays.filter((c) => c.status === "booked").length} hint="appointments" />
          <StatCard label="Escalated" value={todays.filter((c) => c.status === "escalated").length} hint="to staff" />
          <StatCard
            label="Avg. handling time"
            value={todays.length ? fmtDuration(Math.round(todays.reduce((s, c) => s + (c.duration_seconds || 0), 0) / todays.length)) : "—"}
            hint="per call"
          />
        </div>

        {loading ? <Loading label="Loading call activity" /> : null}

        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Panel title="Needs a person">
            <div className="divide-y divide-evergreen-50">
              {attention.slice(0, 6).map((c) => (
                <Link key={c.id} to="/app/calls/$callId" params={{ callId: c.id }} className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-evergreen-50/40">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evergreen-500" />
                    <div>
                      <p className="text-[11.5px] font-medium text-evergreen-950">{c.caller_name}</p>
                      <p className="text-[10.5px] text-evergreen-500">{c.intent} · {fmtTime(c.started_at)}</p>
                    </div>
                  </div>
                  <StatusBadge status={c.status} />
                </Link>
              ))}
              {attention.length === 0 ? (
                <p className="px-4 py-10 text-center text-[11px] text-evergreen-400">Nothing waiting on a person.</p>
              ) : null}
            </div>
          </Panel>

          <div className="space-y-4">
            <Panel title="Greeting & script">
              <div className="space-y-3 p-4">
                <div className="rounded-[12px] bg-evergreen-50/60 px-3.5 py-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Opening line</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-evergreen-700">
                    “Thank you for calling {practice?.name || "the practice"}, this is Ava. How can I help you today?”
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-evergreen-500">Business hours</span>
                  <span className="font-medium text-evergreen-900">{practice?.business_hours || "Not set"}</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-evergreen-500">Default appointment</span>
                  <span className="font-medium text-evergreen-900">{practice?.appointment_duration || 45} min</span>
                </div>
                <Link to="/app/settings" className="inline-flex items-center gap-1 text-[11px] font-medium text-evergreen-800 hover:underline">
                  Edit in settings <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </Panel>

            <Panel title="Today's AI activity">
              <div className="divide-y divide-evergreen-50">
                {todays.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between gap-2 px-4 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-medium text-evergreen-950">{c.caller_name}</p>
                      <p className="text-[10px] text-evergreen-500">{c.intent}</p>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>
                ))}
                {todays.length === 0 ? (
                  <p className="px-4 py-8 text-center text-[11px] text-evergreen-400">No calls yet today.</p>
                ) : null}
              </div>
            </Panel>
          </div>
        </div>

        <Panel title="Escalation rules">
          <div className="divide-y divide-evergreen-50">
            {RULES.map((r) => (
              <div key={r.condition} className="grid gap-1 px-4 py-3 sm:grid-cols-[1fr_1fr] sm:items-center">
                <p className="text-[11.5px] text-evergreen-800">{r.condition}</p>
                <p className="flex items-center gap-1.5 text-[11px] text-evergreen-500">
                  <PhoneCall className="h-3 w-3" /> {r.action}
                </p>
              </div>
            ))}
          </div>
          <p className="border-t border-evergreen-50 px-4 py-2.5 text-[10px] text-evergreen-400">
            Rules are illustrative configuration for this prototype and are not executed by a live voice system.
          </p>
        </Panel>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: PhoneCall, label: "Calls in the last 7 days", value: calls.length },
            { icon: CalendarCheck, label: "Bookings via AI", value: calls.filter((c) => c.status === "booked").length },
            { icon: Bot, label: "Resolved without escalation", value: calls.filter((c) => c.status === "resolved").length },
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
      </div>
    </>
  );
}