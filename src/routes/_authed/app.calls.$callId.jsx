import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Phone, Clock, Check, UserCheck, AlertTriangle } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatusBadge, Loading } from "@/components/app/Ui";
import { dataClient } from "@/lib/dataClient";
import { useAuth } from "@/lib/AuthContext";
import { fmtDate, fmtDuration, fmtTime } from "@/lib/format";

export const Route = createFileRoute("/_authed/app/calls/$callId")({
  ssr: false,
  component: CallDetailPage,
});

function CallDetailPage() {
  const { callId } = Route.useParams();
  const { user } = useAuth();
  const [call, setCall] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    let active = true;
    dataClient.entities.Call.get(callId)
      .then((record) => { if (active) setCall(record); })
      .catch(() => { if (active) setCall(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [callId]);

  const update = async (patch) => {
    setSaving(true);
    try {
      const next = await dataClient.entities.Call.update(callId, patch);
      setCall((c) => ({ ...c, ...patch, ...(next || {}) }));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <AppTopbar title="Call detail" />
        <div className="p-4 sm:p-6"><Loading label="Loading the conversation" /></div>
      </>
    );
  }

  if (!call) {
    return (
      <>
        <AppTopbar title="Call detail" />
        <div className="p-4 sm:p-6">
          <div className="rounded-[18px] border border-evergreen-100 bg-white px-6 py-14 text-center">
            <p className="text-[13px] font-medium text-evergreen-900">This call could not be opened.</p>
            <p className="mt-1 text-[11.5px] text-evergreen-500">It may belong to another practice or no longer exist.</p>
            <Link to="/app/calls" className="mt-5 inline-flex rounded-full bg-evergreen-900 px-4 py-2.5 text-[12px] font-medium text-white">
              Back to calls
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AppTopbar title={call.caller_name} subtitle={`${fmtDate(call.started_at)} · ${fmtTime(call.started_at)}`} />

      <div className="space-y-4 p-4 sm:p-6">
        <Link to="/app/calls" className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-evergreen-600 hover:text-evergreen-900">
          <ArrowLeft className="h-3.5 w-3.5" /> All calls
        </Link>

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Panel title="Transcript">
            <div className="max-h-[520px] space-y-3 overflow-y-auto p-4">
              {(call.transcript || []).map((m, i) => (
                <div key={i} className={m.role === "patient" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      "max-w-[85%] rounded-[14px] px-3.5 py-2.5 text-[12px] leading-relaxed " +
                      (m.role === "patient"
                        ? "rounded-br-[4px] bg-evergreen-50 text-evergreen-900"
                        : "rounded-bl-[4px] bg-evergreen-900 text-white")
                    }
                  >
                    {m.role !== "patient" ? (
                      <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.14em] text-evergreen-300">
                        {m.role === "ai" ? "Ava · AI receptionist" : "System"}
                      </p>
                    ) : null}
                    {m.text}
                  </div>
                </div>
              ))}
              {(call.transcript || []).length === 0 ? (
                <p className="py-10 text-center text-[11.5px] text-evergreen-400">No transcript was recorded for this call.</p>
              ) : null}
            </div>
          </Panel>

          <div className="space-y-4">
            <Panel title="Caller">
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[11.5px] text-evergreen-600">
                    <Phone className="h-3.5 w-3.5" /> {call.phone}
                  </span>
                  <StatusBadge status={call.status} />
                </div>
                <div className="flex items-center gap-2 text-[11.5px] text-evergreen-600">
                  <Clock className="h-3.5 w-3.5" /> {fmtDuration(call.duration_seconds)} · {call.direction}
                </div>
                <div className="rounded-[12px] bg-evergreen-50/60 px-3.5 py-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Detected intent</p>
                  <p className="mt-1 text-[12px] font-medium text-evergreen-950">{call.intent || "Not classified"}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Assigned to</p>
                  <p className="mt-1 text-[12px] font-medium text-evergreen-950">{call.assigned_to || "AI receptionist"}</p>
                </div>
              </div>
            </Panel>

            <Panel title="Summary & next steps">
              <div className="space-y-3 p-4">
                <p className="text-[12px] leading-relaxed text-evergreen-700">{call.summary || "No summary recorded."}</p>
                <div className="rounded-[12px] border border-evergreen-100 px-3.5 py-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Next step</p>
                  <p className="mt-1 text-[11.5px] text-evergreen-700">{call.next_steps || "None required."}</p>
                </div>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Add a note for the team"
                  className="w-full resize-none rounded-[10px] border border-evergreen-200 px-3 py-2 text-[11.5px] outline-none focus:border-evergreen-400"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => update({ status: "resolved", next_steps: note || call.next_steps })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-evergreen-900 px-3.5 py-2 text-[11px] font-medium text-white disabled:opacity-60"
                  >
                    <Check className="h-3 w-3" /> Mark resolved
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => update({ assigned_to: user?.full_name || "Front desk" })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-evergreen-200 px-3.5 py-2 text-[11px] font-medium text-evergreen-900 disabled:opacity-60"
                  >
                    <UserCheck className="h-3 w-3" /> Assign to me
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => update({ status: "escalated" })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-evergreen-200 px-3.5 py-2 text-[11px] font-medium text-evergreen-900 disabled:opacity-60"
                  >
                    <AlertTriangle className="h-3 w-3" /> Escalate
                  </button>
                </div>
                <p className="text-[10px] text-evergreen-400">Changes save to this call record immediately.</p>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </>
  );
}