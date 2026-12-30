import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { StatusBadge, Panel, Loading, EmptyState } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { fmtDate, fmtDuration, fmtTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/app/calls")({
  ssr: false,
  component: CallsPage,
});

const STATUS_FILTERS = ["All", "booked", "resolved", "escalated", "missed"];
const SORTS = [
  { key: "newest", label: "Newest first" },
  { key: "oldest", label: "Oldest first" },
  { key: "longest", label: "Longest call" },
];

function CallsPage() {
  const { items, loading, error } = useEntityList("Call");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((c) => {
      const matchesQuery =
        !q ||
        (c.caller_name || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q) ||
        (c.intent || "").toLowerCase().includes(q);
      const matchesStatus = status === "All" || c.status === status;
      return matchesQuery && matchesStatus;
    });
    return list.sort((a, b) => {
      if (sort === "longest") return (b.duration_seconds || 0) - (a.duration_seconds || 0);
      const diff = new Date(b.started_at || 0) - new Date(a.started_at || 0);
      return sort === "oldest" ? -diff : diff;
    });
  }, [items, query, status, sort]);

  return (
    <>
      <AppTopbar title="Calls" subtitle={`${items.length} conversations recorded`} />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[320px]">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-evergreen-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search caller, phone or intent"
              className="w-full rounded-full border border-evergreen-200 bg-white py-2.5 pl-10 pr-4 text-[12px] outline-none placeholder:text-evergreen-400 focus:border-evergreen-400"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full bg-evergreen-50 p-1">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[11px] font-medium capitalize transition",
                    status === s ? "bg-white text-evergreen-950 shadow-soft" : "text-evergreen-600"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-evergreen-200 bg-white px-3 py-2 text-[11px] text-evergreen-800 outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? <Loading label="Loading calls" /> : null}
        {error ? (
          <EmptyState title="Could not load calls" body="Your account may not have access to this practice's records." />
        ) : null}

        {!loading && !error ? (
          <Panel>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left">
                <thead>
                  <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                    <th className="px-4 py-3 font-medium">Caller</th>
                    <th className="px-4 py-3 font-medium">Phone</th>
                    <th className="px-4 py-3 font-medium">Time</th>
                    <th className="px-4 py-3 font-medium">Duration</th>
                    <th className="px-4 py-3 font-medium">Intent</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Assigned</th>
                    <th className="px-4 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-b border-evergreen-50 last:border-0 hover:bg-evergreen-50/40">
                      <td className="px-4 py-3 text-[11.5px] font-medium text-evergreen-950">{c.caller_name}</td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-500">{c.phone}</td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-500">
                        {fmtDate(c.started_at)} · {fmtTime(c.started_at)}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-600">{fmtDuration(c.duration_seconds)}</td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-600">{c.intent}</td>
                      <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-600">{c.assigned_to || "AI"}</td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          to="/app/calls/$callId"
                          params={{ callId: c.id }}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-evergreen-800 hover:underline"
                        >
                          View <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-12 text-center text-[11.5px] text-evergreen-400">
                        No calls match those filters.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </Panel>
        ) : null}
      </div>
    </>
  );
}