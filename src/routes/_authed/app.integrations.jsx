import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Plug } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, Loading } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/app/integrations")({
  ssr: false,
  component: AppIntegrationsPage,
});

const STATUS_OPTIONS = ["connected", "available", "planned"];

function AppIntegrationsPage() {
  const { items, loading, reload } = useEntityList("Integration");
  const [savingId, setSavingId] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const visible = items.filter((i) => filter === "All" || i.category === filter);

  const setStatus = async (item, status) => {
    setSavingId(item.id);
    try {
      await dataClient.entities.Integration.update(item.id, { status });
      await reload();
    } finally {
      setSavingId(null);
    }
  };

  return (
    <>
      <AppTopbar title="Integrations" subtitle="Practice systems and channels" />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="rounded-[14px] border border-dashed border-evergreen-200 bg-evergreen-50/40 px-4 py-3 text-[11px] leading-relaxed text-evergreen-600">
          Demonstration environment. No third-party connection is live and no patient data leaves this app. Changing a
          status here updates your practice's configuration record only.
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-medium transition",
                filter === c ? "border-evergreen-900 bg-evergreen-900 text-white" : "border-evergreen-200 bg-white text-evergreen-700"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? <Loading label="Loading integrations" /> : null}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <Panel key={item.id}>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-evergreen-50 text-[11px] font-medium text-evergreen-800">
                    {item.initials || <Plug className="h-4 w-4" />}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[9.5px] font-medium capitalize",
                      item.status === "connected"
                        ? "bg-evergreen-900 text-white"
                        : item.status === "available"
                          ? "bg-evergreen-100 text-evergreen-800"
                          : "bg-evergreen-50 text-evergreen-500"
                    )}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-3 text-[12.5px] font-medium text-evergreen-950">{item.name}</p>
                <p className="text-[10px] uppercase tracking-[0.12em] text-evergreen-400">{item.category}</p>
                <p className="mt-2 text-[11px] leading-relaxed text-evergreen-600">{item.description}</p>

                <div className="mt-3 flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => setStatus(item, e.target.value)}
                    disabled={savingId === item.id}
                    className="flex-1 rounded-[9px] border border-evergreen-200 bg-white px-2.5 py-2 text-[10.5px] capitalize text-evergreen-800 outline-none"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {item.status === "connected" ? (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-50 text-evergreen-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  ) : null}
                </div>
              </div>
            </Panel>
          ))}
          {!loading && visible.length === 0 ? (
            <p className="col-span-full rounded-[14px] border border-dashed border-evergreen-200 px-6 py-12 text-center text-[11.5px] text-evergreen-500">
              No integrations in this category.
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}