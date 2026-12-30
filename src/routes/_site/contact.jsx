import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { Section } from "@/components/site/Bits";
import ContactForm from "@/components/forms/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cedarline" },
      { name: "description", content: "Talk to the Cedarline team about your dental practice, group or integration requirements." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what your front desk struggles with."
        description="Whether it is the phone during treatment hours, a recall list nobody has time for, or a group rollout, we would like to hear the specifics."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "hello@cedarline.health", note: "Replies within one business day." },
              { icon: Phone, label: "Phone", value: "+91 80 4718 2200", note: "Mon–Fri, 9:00–18:00 IST." },
              { icon: MapPin, label: "Office", value: "Indiranagar, Bengaluru", note: "Visits by appointment." },
            ].map(({ icon: Icon, ...c }) => (
              <div key={c.label} className="rounded-[18px] border border-evergreen-100 bg-white p-5">
                <div className="flex items-center gap-2 text-evergreen-500">
                  <Icon className="h-3.5 w-3.5" />
                  <p className="text-[10.5px] uppercase tracking-[0.14em]">{c.label}</p>
                </div>
                <p className="mt-2 text-[13.5px] font-medium text-evergreen-950">{c.value}</p>
                <p className="mt-0.5 text-[11.5px] text-evergreen-500">{c.note}</p>
              </div>
            ))}
            <div className="rounded-[18px] border border-dashed border-evergreen-200 bg-evergreen-50/50 p-5">
              <p className="text-[12px] font-medium text-evergreen-900">Please do not send patient information</p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-evergreen-600">
                This form is for practice enquiries only. Cedarline is a prototype and does not yet process live
                patient records.
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}