import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, Loader2 } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatusBadge, Loading, EmptyState } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import { addDaysISO, fmtDate, prettyDay, to12h, todayISO } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import Field from "@/components/site/Field";

export const Route = createFileRoute("/_authed/app/appointments")({
  ssr: false,
  component: AppointmentsPage,
});

const VIEWS = ["Day", "Week", "List"];
const STATUSES = ["scheduled", "confirmed", "completed", "cancelled", "no show"];

function AppointmentsPage() {
  const { items, loading, error, reload } = useEntityList("Appointment");
  const [view, setView] = useState("Day");
  const [date, setDate] = useState(todayISO());
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ date: "", start_time: "", status: "", provider: "", notes: "" });
  const [saving, setSaving] = useState(false);

  const weekDays = useMemo(() => Array.from({ length: 7 }, (_, i) => addDaysISO(date, i)), [date]);

  const forDate = (d) =>
    items.filter((a) => a.date === d).sort((a, b) => (a.start_time || "").localeCompare(b.start_time || ""));

  const open = (appointment) => {
    setSelected(appointment);
    setForm({
      date: appointment.date || "",
      start_time: appointment.start_time || "",
      status: appointment.status || "scheduled",
      provider: appointment.provider || "",
      notes: appointment.notes || "",
    });
  };

  const save = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await dataClient.entities.Appointment.update(selected.id, {
        date: form.date,
        start_time: form.start_time,
        status: form.status,
        provider: form.provider,
        notes: form.notes,
      });
      await reload();
      setSelected(null);
    } finally {
      setSaving(false);
    }
  };

  const shift = (days) => setDate((d) => addDaysISO(d, days));

  const providers = [...new Set(items.map((a) => a.provider).filter(Boolean))];

  return (
    <>
      <AppTopbar title="Appointments" subtitle={`${items.length} appointments on file`} />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => shift(view === "Week" ? -7 : -1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-evergreen-200 bg-white text-evergreen-700">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 rounded-full border border-evergreen-200 bg-white px-3.5 py-2">
              <CalendarDays className="h-3.5 w-3.5 text-evergreen-500" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value || todayISO())}
                className="bg-transparent text-[11.5px] font-medium text-evergreen-900 outline-none"
              />
            </div>
            <button type="button" onClick={() => shift(view === "Week" ? 7 : 1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-evergreen-200 bg-white text-evergreen-700">
              <ChevronRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setDate(todayISO())} className="rounded-full bg-evergreen-50 px-3 py-2 text-[11px] font-medium text-evergreen-800">
              Today
            </button>
          </div>

          <div className="flex rounded-full bg-evergreen-50 p-1">
            {VIEWS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[11px] font-medium transition",
                  view === v ? "bg-white text-evergreen-950 shadow-soft" : "text-evergreen-600"
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {loading ? <Loading label="Loading the schedule" /> : null}
        {error ? <EmptyState title="Could not load appointments" body="This account does not have access to these records." /> : null}

        {!loading && !error && view === "Day" ? (
          <Panel title={`${prettyDay(date)} · ${forDate(date).length} appointments`}>
            <div className="divide-y divide-evergreen-50">
              {forDate(date).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => open(a)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-evergreen-50/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-[70px] shrink-0 text-[11.5px] font-medium text-evergreen-800">{to12h(a.start_time)}</span>
                    <div>
                      <p className="text-[12px] font-medium text-evergreen-950">{a.patient_name}</p>
                      <p className="text-[10.5px] text-evergreen-500">
                        {a.appointment_type} · {a.provider} · {a.duration_minutes} min · {a.source}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={a.status} />
                </button>
              ))}
              {forDate(date).length === 0 ? (
                <p className="px-4 py-14 text-center text-[11.5px] text-evergreen-400">No appointments on this day.</p>
              ) : null}
            </div>
          </Panel>
        ) : null}

        {!loading && !error && view === "Week" ? (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
            {weekDays.map((d) => (
              <div key={d} className="rounded-[14px] border border-evergreen-100 bg-white p-2.5">
                <p className={cn("text-[10.5px] font-medium", d === todayISO() ? "text-evergreen-900" : "text-evergreen-500")}>
                  {prettyDay(d)}
                </p>
                <div className="mt-2 space-y-1.5">
                  {forDate(d).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => open(a)}
                      className="w-full rounded-[9px] bg-evergreen-50/80 px-2 py-1.5 text-left hover:bg-evergreen-100"
                    >
                      <p className="text-[10px] font-medium text-evergreen-900">{to12h(a.start_time)}</p>
                      <p className="truncate text-[10px] text-evergreen-600">{a.patient_name}</p>
                    </button>
                  ))}
                  {forDate(d).length === 0 ? <p className="text-[10px] text-evergreen-300">—</p> : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {!loading && !error && view === "List" ? (
          <Panel>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Time</th>
                    <th className="px-4 py-3 font-medium">Patient</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Provider</th>
                    <th className="px-4 py-3 font-medium">Source</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[...items]
                    .sort((a, b) => `${a.date}${a.start_time}`.localeCompare(`${b.date}${b.start_time}`))
                    .map((a) => (
                      <tr key={a.id} className="cursor-pointer border-b border-evergreen-50 last:border-0 hover:bg-evergreen-50/40" onClick={() => open(a)}>
                        <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{fmtDate(a.date)}</td>
                        <td className="px-4 py-2.5 text-[11px] font-medium text-evergreen-900">{to12h(a.start_time)}</td>
                        <td className="px-4 py-2.5 text-[11.5px] font-medium text-evergreen-950">{a.patient_name}</td>
                        <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{a.appointment_type}</td>
                        <td className="px-4 py-2.5 text-[11px] text-evergreen-600">{a.provider}</td>
                        <td className="px-4 py-2.5 text-[11px] text-evergreen-500">{a.source}</td>
                        <td className="px-4 py-2.5"><StatusBadge status={a.status} /></td>
                      </tr>
                    ))}
                  {items.length === 0 ? (
                    <tr><td colSpan={7} className="px-4 py-12 text-center text-[11.5px] text-evergreen-400">No appointments yet.</td></tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </Panel>
        ) : null}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-[520px] rounded-[20px] border-evergreen-100">
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-[19px] font-medium text-evergreen-950">{selected.patient_name}</DialogTitle>
                <DialogDescription className="text-[11.5px] text-evergreen-500">
                  {selected.appointment_type} · {selected.duration_minutes} minutes · booked via {selected.source}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <Field label="Date" name="date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
                <Field label="Start time" name="start_time" type="time" value={form.start_time} onChange={(e) => setForm((f) => ({ ...f, start_time: e.target.value }))} />
                <Field
                  label="Provider"
                  name="provider"
                  as="select"
                  value={form.provider}
                  onChange={(e) => setForm((f) => ({ ...f, provider: e.target.value }))}
                  options={providers}
                />
                <Field
                  label="Status"
                  name="status"
                  as="select"
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  options={STATUSES}
                />
              </div>
              <div className="mt-3">
                <Field label="Notes" name="notes" as="textarea" rows={2} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-[10px] text-evergreen-400">Rescheduling moves this appointment record.</p>
                <button
                  type="button"
                  onClick={save}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-evergreen-900 px-4 py-2.5 text-[12px] font-medium text-white disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                  Save changes
                </button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}