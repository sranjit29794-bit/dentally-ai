import { createFileRoute } from "@tanstack/react-router";
import { Building2, GitBranch, BarChart3, Users, FileSpreadsheet, PhoneCall } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { CLINIC_CORRIDOR } from "@/lib/clinic-images";
import CTABand from "@/components/site/CTABand";
import { Section, SectionHead } from "@/components/site/Bits";
import { AreaTrend } from "@/components/site/Charts";

export const Route = createFileRoute("/_site/solutions/multi-location")({
  head: () => ({
    meta: [
      { title: "For multi-location dental groups — Cedarline" },
      { name: "description", content: "Centralised call management, location-based routing, shared analytics and group reporting for multi-location dental practices." },
    ],
  }),
  component: MultiLocationPage,
});

const PILLARS = [
  { icon: PhoneCall, title: "Centralised call management", body: "One number, one set of rules, every location answered the same way." },
  { icon: Building2, title: "Location-aware", body: "Providers, hours, services and appointment types stay specific to each clinic." },
  { icon: GitBranch, title: "Location-based routing", body: "Callers are matched to the nearest clinic with availability, or to the right coordinator." },
  { icon: BarChart3, title: "Shared analytics", body: "Compare conversion, answer rate and follow-up completion across the group." },
  { icon: Users, title: "Staff management", body: "Roles per location, escalation contacts and permissions controlled centrally." },
  { icon: FileSpreadsheet, title: "Centralised reporting", body: "A group-level view for leadership, with clinic-level detail underneath." },
];

function MultiLocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · Multi-location"
        title="One front desk standard across every clinic."
        description="For group operators, the hard part is not answering a call — it is answering it the same way in Bengaluru, Mumbai and Hyderabad while each clinic keeps its own providers and hours."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "See AI Analytics", to: "/platform/analytics" }}
        image={CLINIC_CORRIDOR}
        imageAlt="Bright clinic corridor with oak panelling and floor-to-ceiling windows"
      />

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-[20px] border border-evergreen-100 bg-white p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-evergreen-900 text-white">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-[13.5px] font-medium text-evergreen-950">{title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-evergreen-600">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sage">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <p className="eyebrow">Group view</p>
            <h2 className="display-lg mt-3">A single view for leadership, detail for each clinic.</h2>
            <p className="lede mt-4">
              Group executives see calls answered, appointments booked and conversion by location. Clinic managers see
              their own queue, schedule and escalations.
            </p>
            <div className="mt-6 space-y-2.5">
              {[
                "Compare answer rate and conversion across locations",
                "Drill into any clinic without a separate report",
                "Assign escalation contacts per site",
                "Export a monthly summary for the board pack",
              ].map((i) => (
                <p key={i} className="flex gap-2.5 text-[12.5px] text-evergreen-700">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-400" />
                  {i}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-evergreen-100 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-evergreen-500">Group call volume</p>
                <p className="mt-1 font-display text-[24px] font-medium text-evergreen-950">5,214</p>
              </div>
              <span className="rounded-full bg-evergreen-50 px-2.5 py-1 text-[10.5px] font-medium text-evergreen-700">
                3 locations
              </span>
            </div>
            <div className="mt-4">
              <AreaTrend
                data={[
                  { label: "Sep", value: 1620 },
                  { label: "Oct", value: 1712 },
                  { label: "Nov", value: 1882 },
                ]}
                height={170}
              />
            </div>
            <div className="mt-4 space-y-2 border-t border-evergreen-50 pt-4">
              {[
                { city: "Indiranagar, Bengaluru", calls: "2,146", conv: "34%" },
                { city: "Bandra, Mumbai", calls: "1,884", conv: "31%" },
                { city: "Jubilee Hills, Hyderabad", calls: "1,184", conv: "36%" },
              ].map((l) => (
                <div key={l.city} className="flex items-center justify-between text-[12px]">
                  <span className="text-evergreen-700">{l.city}</span>
                  <span className="text-evergreen-500">
                    {l.calls} calls · <span className="font-medium text-evergreen-900">{l.conv}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[10.5px] text-evergreen-400">Illustrative demo figures.</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Rollout"
          title="Start with one clinic, standardise the rest."
          description="Most groups begin with the busiest location, prove the call quality, then extend the same configuration."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { t: "Pilot", b: "One location, inbound only, reviewed daily by the practice manager." },
            { t: "Standardise", b: "Shared scripts, escalation rules and reporting conventions across sites." },
            { t: "Expand", b: "Add outbound campaigns and additional locations once quality is signed off." },
          ].map((s) => (
            <div key={s.t} className="rounded-[20px] border border-evergreen-100 bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-evergreen-500">{s.t}</p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-evergreen-600">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTABand title="Model it across your group." description="Bring your locations and call volumes; we will show the group view with your structure." />
    </>
  );
}