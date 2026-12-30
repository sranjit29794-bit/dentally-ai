import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Mail, Phone, CalendarDays, MessageSquare, ShieldCheck } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatusBadge, Loading } from "@/components/app/Ui";
import { dataClient } from "@/lib/dataClient";
import { useEntityList } from "@/hooks/useEntityList";
import { fmtDate, fmtTime, initialsOf, to12h } from "@/lib/format";

export const Route = createFileRoute("/_authed/app/patients/$patientId")({
  ssr: false,
  component: PatientProfilePage,
});

const FOLLOW_UP_OPTIONS = ["none", "scheduled", "awaiting response", "needs review"];

function PatientProfilePage() {
  const { patientId } = Route.useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { items: appointments } = useEntityList("Appointment");
  const { items: calls } = useEntityList("Call");
  const { items: followUps } = useEntityList("FollowUp");

  useEffect(() => {
    let active = true;
    dataClient.entities.Patient.get(patientId)
      .then((record) => { if (active) setPatient(record); })
      .catch(() => { if (active) setPatient(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [patientId]);

  const fullName = patient ? `${patient.first_name} ${patient.last_name}` : "";
  const patientAppointments = useMemo(
    () => appointments.filter((a) => a.patient_id === patientId || a.patient_name === fullName)
      .sort((a, b) => `${b.date}${b.start_time}`.localeCompare(`${a.date}${a.start_time}`)),
    [appointments, patientId, fullName]
  );
  const patientCalls = useMemo(
    () => calls.filter((c) => (c.caller_name || "").toLowerCase() === fullName.toLowerCase())
      .sort((a, b) => new Date(b.started_at || 0) - new Date(a.started_at || 0)),
    [calls, fullName]
  );
  const patientFollowUps = useMemo(() => followUps.filter((f) => f.patient_id === patientId), [followUps, patientId]);

  const setFollowUp = async (value) => {
    setSaving(true);
    try {
      await dataClient.entities.Patient.update(patientId, { follow_up_status: value });
      setPatient((p) => ({ ...p, follow_up_status: value }));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <AppTopbar title="Patient" />
        <div className="p-4 sm:p-6"><Loading label="Loading the patient record" /></div>
      </>
    );
  }

  if (!patient) {
    return (
      <>
        <AppTopbar title="Patient" />
        <div className="p-4 sm:p-6">
          <div className="rounded-[18px] border border-evergreen-100 bg-white px-6 py-14 text-center">
            <p className="text-[13px] font-medium text-evergreen-900">This patient record could not be opened.</p>
            <Link to="/app/patients" className="mt-5 inline-flex rounded-full bg-evergreen-900 px-4 py-2.5 text-[12px] font-medium text-white">
              Back to patients
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AppTopbar title={fullName} subtitle={`Patient since ${fmtDate(patient.created_date)}`} />

      <div className="space-y-4 p-4 sm:p-6">
        <Link to="/app/patients" className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-evergreen-600 hover:text-evergreen-900">
          <ArrowLeft className="h-3.5 w-3.5" /> All patients
        </Link>

        <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <Panel title="Profile">
              <div className="p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-evergreen-900 font-display text-[15px] font-medium text-white">
                    {initialsOf(fullName)}
                  </span>
                  <div>
                    <p className="text-[14px] font-medium text-evergreen-950">{fullName}</p>
                    <p className="text-[11px] capitalize text-evergreen-500">{patient.status} patient</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2.5 border-t border-evergreen-50 pt-4 text-[11.5px] text-evergreen-700">
                  <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-evergreen-400" /> {patient.phone || "—"}</p>
                  <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-evergreen-400" /> {patient.email || "—"}</p>
                  <p className="flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5 text-evergreen-400" /> DOB {patient.date_of_birth || "—"}</p>
                  <p className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-evergreen-400" /> {patient.insurance_provider || "No insurance on file"}</p>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-[12px] bg-evergreen-50/60 px-3.5 py-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Insurance</p>
                    <div className="mt-1"><StatusBadge status={patient.insurance_status} /></div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Provider</p>
                    <p className="mt-1 text-[11.5px] font-medium text-evergreen-950">{patient.provider || "—"}</p>
                  </div>
                </div>
              </div>
            </Panel>

            <Panel title="Follow-up status">
              <div className="space-y-3 p-4">
                <select
                  value={patient.follow_up_status || "none"}
                  onChange={(e) => setFollowUp(e.target.value)}
                  disabled={saving}
                  className="w-full rounded-[10px] border border-evergreen-200 px-3 py-2.5 text-[11.5px] text-evergreen-900 outline-none focus:border-evergreen-400"
                >
                  {FOLLOW_UP_OPTIONS.map((o) => (
                    <option key={o} value={o} className="capitalize">{o}</option>
                  ))}
                </select>
                {patientFollowUps.length ? (
                  <div className="space-y-2">
                    {patientFollowUps.map((f) => (
                      <div key={f.id} className="flex items-center justify-between gap-2 rounded-[10px] border border-evergreen-100 px-3 py-2">
                        <span className="text-[11px] text-evergreen-700">{f.type}</span>
                        <StatusBadge status={f.status} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-evergreen-400">No open follow-up tasks for this patient.</p>
                )}
              </div>
            </Panel>
          </div>

          <div className="space-y-4">
            <Panel title={`Appointment history (${patientAppointments.length})`}>
              <div className="divide-y divide-evergreen-50">
                {patientAppointments.slice(0, 6).map((a) => (
                  <div key={a.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div>
                      <p className="text-[11.5px] font-medium text-evergreen-950">{a.appointment_type}</p>
                      <p className="text-[10.5px] text-evergreen-500">
                        {fmtDate(a.date)} · {to12h(a.start_time)} · {a.provider}
                      </p>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                ))}
                {patientAppointments.length === 0 ? (
                  <p className="px-4 py-8 text-center text-[11px] text-evergreen-400">No appointments recorded.</p>
                ) : null}
              </div>
            </Panel>

            <Panel title={`Communication history (${patientCalls.length})`}>
              <div className="divide-y divide-evergreen-50">
                {patientCalls.slice(0, 6).map((c) => (
                  <Link key={c.id} to="/app/calls/$callId" params={{ callId: c.id }} className="flex items-start gap-3 px-4 py-3 hover:bg-evergreen-50/40">
                    <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evergreen-400" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11.5px] font-medium text-evergreen-950">{c.intent}</p>
                      <p className="text-[10.5px] text-evergreen-500">
                        {fmtDate(c.started_at)} · {fmtTime(c.started_at)} · {c.status}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-evergreen-500">{c.summary}</p>
                    </div>
                  </Link>
                ))}
                {patientCalls.length === 0 ? (
                  <p className="px-4 py-8 text-center text-[11px] text-evergreen-400">No calls linked to this patient.</p>
                ) : null}
              </div>
            </Panel>

            {patient.notes ? (
              <Panel title="Notes">
                <p className="p-4 text-[11.5px] leading-relaxed text-evergreen-600">{patient.notes}</p>
              </Panel>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}