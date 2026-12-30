import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowUpRight, Plus } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatusBadge, Loading, EmptyState } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { fmtDate, initialsOf } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/app/patients")({
  ssr: false,
  component: PatientsPage,
});

const FILTERS = ["All", "new", "active", "inactive"];

function PatientsPage() {
  const { items, loading, error } = useEntityList("Patient");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((p) => {
        const name = `${p.first_name || ""} ${p.last_name || ""}`.toLowerCase();
        const matchesQuery =
          !q || name.includes(q) || (p.phone || "").includes(q) || (p.email || "").toLowerCase().includes(q);
        return matchesQuery && (status === "All" || p.status === status);
      })
      .sort((a, b) => `${a.first_name}`.localeCompare(`${b.first_name}`));
  }, [items, query, status]);

  return (
    <>
      <AppTopbar title="Patients" subtitle={`${items.length} patient records · synthetic demo data`} />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-[320px]">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-evergreen-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, phone or email"
              className="w-full rounded-full border border-evergreen-200 bg-white py-2.5 pl-10 pr-4 text-[12px] outline-none placeholder:text-evergreen-400 focus:border-evergreen-400"
            />
          </div>
          <div className="flex rounded-full bg-evergreen-50 p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatus(f)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-medium capitalize transition",
                  status === f ? "bg-white text-evergreen-950 shadow-soft" : "text-evergreen-600"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? <Loading label="Loading patients" /> : null}
        {error ? <EmptyState title="Could not load patients" body="This account does not have access to these records." /> : null}

        {!loading && !error ? (
          <Panel>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left">
                <thead>
                  <tr className="border-b border-evergreen-50 text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">
                    <th className="px-4 py-3 font-medium">Patient</th>
                    <th className="px-4 py-3 font-medium">Contact</th>
                    <th className="px-4 py-3 font-medium">Provider</th>
                    <th className="px-4 py-3 font-medium">Last visit</th>
                    <th className="px-4 py-3 font-medium">Next appointment</th>
                    <th className="px-4 py-3 font-medium">Insurance</th>
                    <th className="px-4 py-3 font-medium">Follow-up</th>
                    <th className="px-4 py-3 font-medium text-right">Profile</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-b border-evergreen-50 last:border-0 hover:bg-evergreen-50/40">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-50 text-[10px] font-medium text-evergreen-800">
                            {initialsOf(`${p.first_name} ${p.last_name}`)}
                          </span>
                          <div>
                            <p className="text-[11.5px] font-medium text-evergreen-950">{p.first_name} {p.last_name}</p>
                            <p className="text-[10px] text-evergreen-400 capitalize">{p.status}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[11px] text-evergreen-700">{p.phone}</p>
                        <p className="text-[10px] text-evergreen-400">{p.email}</p>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-600">{p.provider}</td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-500">{p.last_visit ? fmtDate(p.last_visit) : "—"}</td>
                      <td className="px-4 py-3 text-[11px] text-evergreen-600">{p.next_appointment ? fmtDate(p.next_appointment) : "—"}</td>
                      <td className="px-4 py-3"><StatusBadge status={p.insurance_status} /></td>
                      <td className="px-4 py-3"><StatusBadge status={p.follow_up_status} /></td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          to="/app/patients/$patientId"
                          params={{ patientId: p.id }}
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
                        No patients match that search.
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