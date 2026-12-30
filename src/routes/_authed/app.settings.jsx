import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, Check } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, Loading } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import Field from "@/components/site/Field";

export const Route = createFileRoute("/_authed/app/settings")({
  ssr: false,
  component: SettingsPage,
});

const DEFAULTS = {
  name: "",
  group_name: "",
  email: "",
  phone: "",
  website: "",
  address: "",
  city: "",
  business_hours: "Mon–Sat 9:00–19:00",
  appointment_duration: 45,
  call_handling_notes: "",
  notification_email: "",
  status: "active",
};

function SettingsPage() {
  const { items, loading, reload } = useEntityList("Practice");
  const practice = items[0] || null;
  const [form, setForm] = useState(DEFAULTS);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (practice) setForm({ ...DEFAULTS, ...practice, appointment_duration: practice.appointment_duration || 45 });
  }, [practice]);

  const set = (e) => {
    setSaved(false);
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const save = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        appointment_duration: Number(form.appointment_duration) || 45,
      };
      if (practice) {
        await dataClient.entities.Practice.update(practice.id, payload);
      } else {
        await dataClient.entities.Practice.create(payload);
      }
      await reload();
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <AppTopbar title="Settings" />
        <div className="p-4 sm:p-6"><Loading label="Loading practice settings" /></div>
      </>
    );
  }

  return (
    <>
      <AppTopbar title="Settings" subtitle="Practice profile, hours, call handling and notifications" />

      <div className="space-y-4 p-4 sm:p-6">
        {!practice ? (
          <div className="rounded-[14px] border border-dashed border-evergreen-200 bg-white px-4 py-3 text-[11.5px] text-evergreen-600">
            No practice profile yet. Fill this in and save to create it for your account.
          </div>
        ) : null}

        <Panel title="Practice profile">
          <div className="grid gap-3 p-4 sm:grid-cols-2">
            <Field label="Practice name" name="name" value={form.name} onChange={set} placeholder="Meridian Dental Group" />
            <Field label="Group name" name="group_name" value={form.group_name} onChange={set} placeholder="Meridian Health" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={set} placeholder="hello@practice.in" />
            <Field label="Phone" name="phone" value={form.phone} onChange={set} placeholder="+91 80 0000 0000" />
            <Field label="Website" name="website" value={form.website} onChange={set} placeholder="https://" />
            <Field label="City" name="city" value={form.city} onChange={set} placeholder="Bengaluru" />
            <div className="sm:col-span-2">
              <Field label="Address" name="address" value={form.address} onChange={set} placeholder="Street, area, postal code" />
            </div>
          </div>
        </Panel>

        <Panel title="Hours & appointment rules">
          <div className="grid gap-3 p-4 sm:grid-cols-2">
            <Field label="Business hours" name="business_hours" value={form.business_hours} onChange={set} hint="Shown to the AI when offering appointment times." />
            <Field label="Default appointment length (minutes)" name="appointment_duration" type="number" value={form.appointment_duration} onChange={set} />
            <div className="sm:col-span-2">
              <Field
                label="Call handling preferences"
                name="call_handling_notes"
                as="textarea"
                rows={4}
                value={form.call_handling_notes}
                onChange={set}
                placeholder="How calls should be handled: transfer rules, phrasing, who takes emergencies."
              />
            </div>
          </div>
        </Panel>

        <Panel title="Notifications">
          <div className="grid gap-3 p-4 sm:grid-cols-2">
            <Field label="Notification email" name="notification_email" type="email" value={form.notification_email} onChange={set} placeholder="frontdesk@practice.in" />
            <Field
              label="AI answering"
              name="status"
              as="select"
              value={form.status}
              onChange={set}
              options={["active", "paused"]}
              hint="Paused stops the AI from answering new calls in this demo."
            />
          </div>
        </Panel>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={save}
            disabled={saving || !form.name.trim()}
            className="inline-flex items-center gap-2 rounded-full bg-evergreen-900 px-4 py-3 text-[12.5px] font-medium text-white disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Save settings
          </button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-evergreen-700">
              <Check className="h-3.5 w-3.5" /> Saved
            </span>
          ) : null}
        </div>
      </div>
    </>
  );
}