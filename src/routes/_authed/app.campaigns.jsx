import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Plus, Play, Loader2, Megaphone, Users, CalendarCheck, MessageSquare } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatusBadge, Loading, EmptyState } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import Field from "@/components/site/Field";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/app/campaigns")({
  ssr: false,
  component: CampaignsPage,
});

const TYPES = [
  "Hygiene recall",
  "Unscheduled treatment",
  "Appointment reminder",
  "Missed appointment recovery",
  "Inactive patient reactivation",
  "Treatment plan follow-up",
];

const EMPTY = { name: "", type: "Hygiene recall", channel: "AI call", message: "" };

function CampaignsPage() {
  const { items: campaigns, loading, reload } = useEntityList("Campaign");
  const { items: patients } = useEntityList("Patient");
  const { items: recipients, reload: reloadRecipients } = useEntityList("CampaignRecipient");
  const [selectedId, setSelectedId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [simulating, setSimulating] = useState(false);

  const ordered = useMemo(() => {
    const rank = { running: 0, draft: 1, paused: 2, completed: 3 };
    return [...campaigns].sort((a, b) => (rank[a.status] ?? 4) - (rank[b.status] ?? 4));
  }, [campaigns]);

  const selected = useMemo(
    () => ordered.find((c) => c.id === selectedId) || ordered[0] || null,
    [ordered, selectedId]
  );
  const audience = useMemo(
    () => (selected ? recipients.filter((r) => r.campaign_id === selected.id) : []),
    [recipients, selected]
  );

  useEffect(() => {
    if (!selectedId && ordered.length) setSelectedId(ordered[0].id);
  }, [ordered, selectedId]);

  const create = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      const eligible = patients.slice(0, 8);
      const created = await dataClient.entities.Campaign.create({
        ...form,
        status: "draft",
        audience_count: eligible.length,
        contacted_count: 0,
        responded_count: 0,
        booked_count: 0,
        scheduled_date: new Date().toISOString().slice(0, 10),
      });
      if (eligible.length) {
        await dataClient.entities.CampaignRecipient.bulkCreate(
          eligible.map((p) => ({
            campaign_id: created.id,
            patient_id: p.id,
            patient_name: `${p.first_name} ${p.last_name}`,
            phone: p.phone,
            status: "pending",
          }))
        );
      }
      await reload();
      await reloadRecipients();
      setSelectedId(created.id);
      setCreating(false);
      setForm(EMPTY);
    } finally {
      setSaving(false);
    }
  };

  const simulate = async () => {
    if (!selected || !audience.length) return;
    setSimulating(true);
    try {
      await dataClient.entities.Campaign.update(selected.id, { status: "running" });
      await new Promise((r) => setTimeout(r, 700));
      const updates = audience.map((r, i) => ({
        id: r.id,
        status: i % 3 === 0 ? "booked" : i % 2 === 0 ? "responded" : i === audience.length - 1 ? "no response" : "contacted",
        last_contact: new Date().toISOString(),
      }));
      await dataClient.entities.CampaignRecipient.bulkUpdate(updates);
      await dataClient.entities.Campaign.update(selected.id, {
        status: "completed",
        contacted_count: updates.length,
        responded_count: updates.filter((u) => u.status === "responded").length,
        booked_count: updates.filter((u) => u.status === "booked").length,
      });
      await reload();
      await reloadRecipients();
    } finally {
      setSimulating(false);
    }
  };

  return (
    <>
      <AppTopbar title="Outbound campaigns" subtitle="Recall, reminders and reactivation · demonstration mode" />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-[11.5px] text-evergreen-500">
            {campaigns.length} campaigns · no calls or messages are sent from this prototype
          </p>
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-evergreen-900 px-3.5 py-2 text-[11.5px] font-medium text-white hover:bg-evergreen-800"
          >
            <Plus className="h-3.5 w-3.5" /> New campaign
          </button>
        </div>

        {loading ? <Loading label="Loading campaigns" /> : null}

        {!loading && campaigns.length === 0 ? (
          <EmptyState
            title="No campaigns yet"
            body="Create a recall or reminder campaign to see how outbound outreach would run."
            action={
              <button type="button" onClick={() => setCreating(true)} className="rounded-full bg-evergreen-900 px-4 py-2.5 text-[12px] font-medium text-white">
                Create the first campaign
              </button>
            }
          />
        ) : null}

        {!loading && campaigns.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
            <div className="min-w-0 space-y-2">
              {ordered.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={cn(
                    "w-full rounded-[14px] border px-4 py-3 text-left transition",
                    selected?.id === c.id
                      ? "border-evergreen-900 bg-evergreen-900 text-white"
                      : "border-evergreen-100 bg-white hover:border-evergreen-200"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className={cn("text-[12px] font-medium", selected?.id === c.id ? "text-white" : "text-evergreen-950")}>
                      {c.name}
                    </p>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[9px] font-medium capitalize",
                        selected?.id === c.id ? "bg-white/15 text-white" : "bg-evergreen-50 text-evergreen-600"
                      )}
                    >
                      {c.status}
                    </span>
                  </div>
                  <p className={cn("mt-1 text-[10.5px]", selected?.id === c.id ? "text-evergreen-200" : "text-evergreen-500")}>
                    {c.type} · {c.audience_count} patients
                  </p>
                </button>
              ))}
            </div>

            {selected ? (
              <div className="min-w-0 space-y-4">
                <Panel
                  title={selected.name}
                  action={
                    <button
                      type="button"
                      onClick={simulate}
                      disabled={simulating || !audience.length}
                      className="inline-flex items-center gap-1.5 rounded-full bg-evergreen-900 px-3 py-1.5 text-[10.5px] font-medium text-white disabled:opacity-50"
                    >
                      {simulating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                      {selected.status === "completed" ? "Run again" : "Simulate launch"}
                    </button>
                  }
                >
                  <div className="grid grid-cols-2 gap-px bg-evergreen-100 sm:grid-cols-4">
                    {[
                      { icon: Users, label: "Audience", value: selected.audience_count || 0 },
                      { icon: Megaphone, label: "Contacted", value: selected.contacted_count || 0 },
                      { icon: MessageSquare, label: "Responded", value: selected.responded_count || 0 },
                      { icon: CalendarCheck, label: "Booked", value: selected.booked_count || 0 },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="bg-white px-4 py-3">
                        <p className="flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                          <Icon className="h-3 w-3" /> {label}
                        </p>
                        <p className="mt-1.5 font-display text-[19px] font-medium text-evergreen-950">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 p-4">
                    <div className="rounded-[12px] bg-evergreen-50/60 px-4 py-3">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-500">Message</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-evergreen-700">
                        {selected.message || "No message configured for this campaign."}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10.5px] text-evergreen-500">
                      <span className="pill">{selected.type}</span>
                      <span className="pill">{selected.channel}</span>
                      <span className="pill">Status: {selected.status}</span>
                    </div>
                  </div>
                </Panel>

                <Panel title={`Eligible patients (${audience.length})`}>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left">
                      <thead>
                        <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                          <th className="px-4 py-2.5 font-medium">Patient</th>
                          <th className="px-4 py-2.5 font-medium">Phone</th>
                          <th className="px-4 py-2.5 font-medium">Last contact</th>
                          <th className="px-4 py-2.5 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {audience.map((r) => (
                          <tr key={r.id} className="border-b border-evergreen-50 last:border-0">
                            <td className="px-4 py-2.5 text-[11.5px] font-medium text-evergreen-950">{r.patient_name}</td>
                            <td className="px-4 py-2.5 text-[11px] text-evergreen-500">{r.phone}</td>
                            <td className="px-4 py-2.5 text-[11px] text-evergreen-500">
                              {r.last_contact ? new Date(r.last_contact).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—"}
                            </td>
                            <td className="px-4 py-2.5"><StatusBadge status={r.status} /></td>
                          </tr>
                        ))}
                        {audience.length === 0 ? (
                          <tr><td colSpan={4} className="px-4 py-10 text-center text-[11px] text-evergreen-400">No recipients attached to this campaign.</td></tr>
                        ) : null}
                      </tbody>
                    </table>
                  </div>
                  <p className="border-t border-evergreen-50 px-4 py-2.5 text-[10px] text-evergreen-400">
                    Simulation only. Statuses are written to this campaign's demo records.
                  </p>
                </Panel>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent className="max-w-[500px] rounded-[20px] border-evergreen-100">
          <DialogHeader>
            <DialogTitle className="font-display text-[19px] font-medium text-evergreen-950">New campaign</DialogTitle>
            <DialogDescription className="text-[11.5px] text-evergreen-500">
              Eligible patients are attached from your demo patient list. Nothing is sent.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-3">
            <Field label="Campaign name" name="name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Overdue hygiene recall · Q1" required />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Type" name="type" as="select" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} options={TYPES} />
              <Field label="Channel" name="channel" as="select" value={form.channel} onChange={(e) => setForm((f) => ({ ...f, channel: e.target.value }))} options={["AI call", "SMS", "Email"]} />
            </div>
            <Field
              label="Message"
              name="message"
              as="textarea"
              rows={3}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Hi {{first_name}}, this is Meridian Dental. You're due for a hygiene visit — shall I find you a time this week?"
            />
            <button
              type="button"
              onClick={create}
              disabled={saving || !form.name.trim()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-evergreen-900 px-4 py-3 text-[12.5px] font-medium text-white disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Create campaign
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}