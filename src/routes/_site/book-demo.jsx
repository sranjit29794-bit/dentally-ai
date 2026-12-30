import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { Section } from "@/components/site/Bits";
import DemoForm from "@/components/forms/DemoForm";

export const Route = createFileRoute("/_site/book-demo")({
  head: () => ({
    meta: [
      { title: "Book a Demo — Cedarline" },
      { name: "description", content: "Request a walkthrough of the Cedarline AI front desk for your dental practice or group." },
    ],
  }),
  component: BookDemoPage,
});

function BookDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a demo"
        title="Twenty minutes, your practice, your calls."
        description="We will walk through the AI receptionist, an outbound recall campaign and the analytics your group would see — using your appointment types and locations."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <DemoForm />
          <div className="space-y-4">
            <div className="rounded-[20px] bg-evergreen-950 p-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-evergreen-400">What happens next</p>
              <div className="mt-4 space-y-4">
                {[
                  { t: "1 · We confirm a slot", b: "A 20-minute call by email within one business day." },
                  { t: "2 · You share context", b: "Call volume, providers, appointment types and current phone setup." },
                  { t: "3 · We build the walkthrough", b: "The demo is scripted around your practice, not a generic deck." },
                ].map((s) => (
                  <div key={s.t}>
                    <p className="text-[12.5px] font-medium text-white">{s.t}</p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-evergreen-300">{s.b}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[20px] border border-evergreen-100 bg-white p-6">
              <p className="text-[12px] font-medium text-evergreen-900">Built for</p>
              <ul className="mt-3 space-y-2">
                {["General dental clinics", "Orthodontic practices", "Multi-location dental groups"].map((i) => (
                  <li key={i} className="flex items-center gap-2 text-[12px] text-evergreen-600">
                    <Check className="h-3.5 w-3.5 text-evergreen-500" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}