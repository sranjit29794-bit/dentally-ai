import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { dataClient } from "@/lib/dataClient";
import Field from "@/components/site/Field";

const EMPTY = { name: "", email: "", practice_name: "", phone: "", locations: "", message: "" };

function encodeFormData(data) {
  return new URLSearchParams(data).toString();
}

export default function ContactForm() {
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
    if (form.message.trim().length < 10) next.message = "Tell us a little more (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("saving");
    const payload = {
      ...form,
      locations: form.locations ? String(form.locations) : "",
    };
    try {
      if (dataClient.isConfigured) {
        await dataClient.entities.ContactMessage.create(payload);
      } else {
        // Submit via Netlify Forms when deployed on Netlify without a custom API backend.
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodeFormData({ "form-name": "contact", ...payload }),
        });
        if (!response.ok) throw new Error("Form submission failed");
      }
      setStatus("sent");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-[20px] border border-evergreen-200 bg-evergreen-50/60 p-8 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-evergreen-900 text-white">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-[19px] font-medium text-evergreen-950">Message received</h3>
        <p className="mx-auto mt-2 max-w-[320px] text-[12.5px] leading-relaxed text-evergreen-600">
          Your message is saved and a member of the team will follow up by email. Nothing has been sent to a patient.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-full border border-evergreen-200 bg-white px-4 py-2.5 text-[12.5px] font-medium text-evergreen-900"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[22px] border border-evergreen-100 bg-white p-6 sm:p-7" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" value={form.name} onChange={update} error={errors.name} required placeholder="Dr. Ananya Rao" />
        <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={errors.email} required placeholder="you@practice.in" />
        <Field label="Practice name" name="practice_name" value={form.practice_name} onChange={update} placeholder="Meridian Dental Group" />
        <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91 98450 00000" />
        <Field label="Number of locations" name="locations" type="number" value={form.locations} onChange={update} placeholder="1" />
      </div>
      <div className="mt-4">
        <Field
          label="Message"
          name="message"
          as="textarea"
          value={form.message}
          onChange={update}
          error={errors.message}
          required
          placeholder="Tell us about your practice and what you would like to fix first."
        />
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-[12px] bg-red-50 px-4 py-3 text-[12px] text-red-600">
          Something went wrong saving your message. Please try again.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "saving"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-evergreen-900 px-5 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-evergreen-800 disabled:opacity-60 sm:w-auto"
      >
        {status === "saving" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {status === "saving" ? "Sending" : "Send message"}
      </button>
      <p className="mt-3 text-[11px] text-evergreen-400">
        Demo submissions are stored in this app's database. Do not include real patient information.
      </p>
    </form>
  );
}