import { useState } from "react";
import { Check, Loader2, CalendarClock } from "lucide-react";
import { dataClient } from "@/lib/dataClient";
import Field from "@/components/site/Field";

function encodeFormData(data) {
  return new URLSearchParams(data).toString();
}

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  practice_name: "",
  locations: "1",
  practice_type: "",
  preferred_date: "",
  preferred_time: "",
  requirements: "",
};

const TIMES = ["09:00 – 11:00", "11:00 – 13:00", "14:00 – 16:00", "16:00 – 18:00"];

export default function DemoForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.practice_name.trim()) next.practice_name = "Tell us the practice name.";
    if (!form.practice_type) next.practice_type = "Choose a practice type.";
    if (!form.preferred_date) next.preferred_date = "Pick a preferred date.";
    if (!form.preferred_time) next.preferred_time = "Pick a preferred time window.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("saving");
    const payload = { ...form, locations: String(form.locations || "1") };
    try {
      if (dataClient.isConfigured) {
        await dataClient.entities.DemoRequest.create(payload);
      } else {
        // Submit via Netlify Forms when deployed on Netlify without a custom API backend.
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodeFormData({ "form-name": "demo-request", ...payload }),
        });
        if (!response.ok) throw new Error("Form submission failed");
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-[22px] border border-evergreen-200 bg-white p-8 text-center shadow-soft">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-evergreen-900 text-white">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-[22px] font-medium text-evergreen-950">Request received</h3>
        <p className="mx-auto mt-2 max-w-[380px] text-[13px] leading-relaxed text-evergreen-600">
          Thank you, {form.name.split(" ")[0] || "there"}. Your demo request for {form.practice_name} is saved with the
          preferred window of {form.preferred_date} ({form.preferred_time}).
        </p>
        <div className="mx-auto mt-5 flex max-w-[380px] items-start gap-2.5 rounded-[14px] bg-evergreen-50/70 px-4 py-3 text-left">
          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-evergreen-600" />
          <p className="text-[11.5px] leading-relaxed text-evergreen-600">
            This is a demo request, not a confirmed appointment. No calendar invite has been created — the team will
            confirm a slot by email.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setForm(EMPTY); setStatus("idle"); }}
          className="mt-5 rounded-full border border-evergreen-200 px-4 py-2.5 text-[12.5px] font-medium text-evergreen-900"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[22px] border border-evergreen-100 bg-white p-6 sm:p-7" noValidate>
      <p className="eyebrow">Your details</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" value={form.name} onChange={update} error={errors.name} required placeholder="Dr. Ananya Rao" />
        <Field label="Work email" name="email" type="email" value={form.email} onChange={update} error={errors.email} required placeholder="you@practice.in" />
        <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91 98450 00000" />
        <Field label="Practice name" name="practice_name" value={form.practice_name} onChange={update} error={errors.practice_name} required placeholder="Meridian Dental Group" />
        <Field label="Number of locations" name="locations" type="number" value={form.locations} onChange={update} />
        <Field
          label="Practice type"
          name="practice_type"
          as="select"
          value={form.practice_type}
          onChange={update}
          error={errors.practice_type}
          required
          options={["General dental", "Orthodontic", "Multi-location group", "Specialty clinic", "Other"]}
        />
        <Field
          label="Preferred date"
          name="preferred_date"
          type="date"
          value={form.preferred_date}
          onChange={update}
          error={errors.preferred_date}
          required
        />
        <Field
          label="Preferred time"
          name="preferred_time"
          as="select"
          value={form.preferred_time}
          onChange={update}
          error={errors.preferred_time}
          required
          options={TIMES}
        />
      </div>
      <div className="mt-4">
        <Field
          label="Additional requirements"
          name="requirements"
          as="textarea"
          value={form.requirements}
          onChange={update}
          rows={4}
          placeholder="Anything we should prepare — providers, appointment types, current phone setup."
        />
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-[12px] bg-red-50 px-4 py-3 text-[12px] text-red-600">
          Something went wrong saving your request. Please try again.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "saving"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-evergreen-900 px-5 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-evergreen-800 disabled:opacity-60"
      >
        {status === "saving" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {status === "saving" ? "Saving request" : "Request a demo"}
      </button>
      <p className="mt-3 text-[11px] text-evergreen-400">
        Requests are saved to this app's database. This form does not book a calendar slot.
      </p>
    </form>
  );
}