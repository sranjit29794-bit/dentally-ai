import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section } from "@/components/site/Bits";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { INTEGRATIONS, INTEGRATION_CATEGORIES, STATUS_LABEL, STATUS_STYLE } from "@/lib/integrations-catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/integrations")({
  head: () => ({
    meta: [
      { title: "Integrations — Cedarline" },
      { name: "description", content: "The practice management, scheduling, communication and insurance systems Cedarline is built to work with." },
    ],
  }),
  component: IntegrationsPage,
});

function IntegrationsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTEGRATIONS.filter((i) => {
      const matchesCategory = category === "All" || i.category === category;
      const matchesQuery = !q || i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title="Works with the systems your practice already runs on."
        description="Cedarline is designed to sit between your phone line and your practice management system. Below is the current directory, including what is configurable today and what is still planned."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
      />

      <Section>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[360px]">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-evergreen-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search integrations"
              className="w-full rounded-full border border-evergreen-200 bg-white py-3 pl-11 pr-4 text-[13px] text-evergreen-900 outline-none transition placeholder:text-evergreen-400 focus:border-evergreen-400"
            />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {INTEGRATION_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-2 text-[11.5px] font-medium transition",
                  category === c
                    ? "border-evergreen-900 bg-evergreen-900 text-white"
                    : "border-evergreen-200 bg-white text-evergreen-700 hover:border-evergreen-300"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[11.5px] text-evergreen-500">
          {results.length} {results.length === 1 ? "integration" : "integrations"} · No live third-party connection is
          active in this prototype.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-[20px] border border-evergreen-100 bg-white p-5 transition hover:border-evergreen-200 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-evergreen-50 font-display text-[12px] font-medium text-evergreen-800">
                  {item.initials}
                </span>
                <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-medium", STATUS_STYLE[item.status])}>
                  {STATUS_LABEL[item.status]}
                </span>
              </div>
              <h3 className="mt-4 text-[14px] font-medium text-evergreen-950">{item.name}</h3>
              <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-evergreen-400">{item.category}</p>
              <p className="mt-2.5 flex-1 text-[12px] leading-relaxed text-evergreen-600">{item.description}</p>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="mt-4 inline-flex items-center gap-1.5 self-start text-[12px] font-medium text-evergreen-900 hover:gap-2.5"
              >
                Learn more <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="mt-6 rounded-[20px] border border-dashed border-evergreen-200 px-6 py-12 text-center">
            <p className="text-[13px] font-medium text-evergreen-900">No integrations match that search.</p>
            <p className="mt-1 text-[12px] text-evergreen-500">Try a different name or clear the category filter.</p>
          </div>
        ) : null}
      </Section>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-[480px] rounded-[20px] border-evergreen-100">
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-[19px] font-medium text-evergreen-950">
                  {selected.name}
                </DialogTitle>
                <DialogDescription className="text-[12px] text-evergreen-500">
                  {selected.category} · {STATUS_LABEL[selected.status]}
                </DialogDescription>
              </DialogHeader>
              <p className="mt-2 text-[13px] leading-relaxed text-evergreen-700">{selected.detail}</p>
              <div className="mt-4 rounded-[14px] bg-evergreen-50/70 p-4">
                <p className="text-[10.5px] uppercase tracking-[0.13em] text-evergreen-500">What it needs</p>
                <p className="mt-1.5 flex gap-2 text-[12px] text-evergreen-700">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evergreen-500" />
                  {selected.requirements}
                </p>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <CTABand
        title="Need a specific connection?"
        description="Tell us which practice management system you use and we will walk through what a connection would look like."
        label="Talk to us"
        to="/contact"
      />
    </>
  );
}