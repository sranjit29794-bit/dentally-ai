import { useEffect, useState } from "react";
import { Play, RotateCcw, MessageSquare, PhoneCall, CalendarCheck, MailOpen, CircleSlash } from "lucide-react";
import { cn } from "@/lib/utils";

const SEED = [
  { name: "Aarav Sharma", phone: "+91 98450 21188", due: "Hygiene due 5 months", status: "Pending" },
  { name: "Diya Patel", phone: "+91 98201 44720", due: "Hygiene due 7 months", status: "Pending" },
  { name: "Ishaan Reddy", phone: "+91 99012 56304", due: "Hygiene due 4 months", status: "Pending" },
  { name: "Meera Nair", phone: "+91 90040 71925", due: "Hygiene due 9 months", status: "Pending" },
  { name: "Kabir Singh", phone: "+91 98110 63847", due: "Hygiene due 6 months", status: "Pending" },
  { name: "Riya Desai", phone: "+91 98675 90213", due: "Hygiene due 8 months", status: "Pending" },
  { name: "Aditya Menon", phone: "+91 99458 31076", due: "Hygiene due 5 months", status: "Pending" },
  { name: "Sneha Kulkarni", phone: "+91 90211 48659", due: "Hygiene due 10 months", status: "Pending" },
];

const STATUS_STYLE = {
  Pending: "bg-evergreen-50 text-evergreen-500",
  Contacted: "bg-sand-100 text-evergreen-700",
  Responded: "bg-evergreen-100 text-evergreen-800",
  Booked: "bg-evergreen-900 text-white",
  "No response": "bg-evergreen-50 text-evergreen-400",
};

function buildQueue(count) {
  const queue = [];
  for (let i = 0; i < count; i += 1) {
    queue.push({ i, status: "Contacted" });
    if (i % 2 === 0) queue.push({ i, status: "Responded" });
    if (i % 3 === 0) queue.push({ i, status: "Booked" });
    if (i === 5 || i === 7) queue.push({ i, status: "No response" });
  }
  return queue;
}

export default function OutboundSimulation() {
  const [recipients, setRecipients] = useState(SEED);
  const [queue, setQueue] = useState([]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setQueue((q) => {
        if (!q.length) return q;
        const [next, ...rest] = q;
        setRecipients((prev) => prev.map((r, i) => (i === next.i ? { ...r, status: next.status } : r)));
        if (!rest.length) setRunning(false);
        return rest;
      });
    }, 700);
    return () => clearInterval(timer);
  }, [running]);

  const start = () => {
    setRecipients(SEED);
    setQueue(buildQueue(SEED.length));
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setQueue([]);
    setRecipients(SEED);
  };

  const counts = recipients.reduce(
    (acc, r) => ({ ...acc, [r.status]: (acc[r.status] || 0) + 1 }),
    { Pending: 0, Contacted: 0, Responded: 0, Booked: 0, "No response": 0 }
  );

  return (
    <div className="overflow-hidden rounded-[24px] border border-evergreen-100 bg-white shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-evergreen-100 px-5 py-4 sm:px-6">
        <div>
          <p className="eyebrow">Campaign</p>
          <h3 className="mt-1 font-display text-[19px] font-medium text-evergreen-950">Overdue hygiene recall</h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium",
              running ? "bg-evergreen-900 text-white" : "bg-evergreen-50 text-evergreen-700"
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", running ? "bg-white" : "bg-evergreen-400")} />
            {running ? "Running" : counts.Pending === SEED.length ? "Draft" : "Complete"}
          </span>
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-1.5 rounded-full bg-evergreen-900 px-3.5 py-2 text-[12px] font-medium text-white transition hover:bg-evergreen-800"
          >
            <Play className="h-3 w-3" /> {counts.Pending === SEED.length ? "Launch simulation" : "Run again"}
          </button>
          {counts.Pending !== SEED.length ? (
            <button
              type="button"
              onClick={reset}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-evergreen-100 text-evergreen-600"
              aria-label="Reset campaign"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-evergreen-100 sm:grid-cols-5">
        {[
          { key: "Pending", icon: CircleSlash },
          { key: "Contacted", icon: PhoneCall },
          { key: "Responded", icon: MessageSquare },
          { key: "Booked", icon: CalendarCheck },
          { key: "No response", icon: MailOpen },
        ].map(({ key, icon: Icon }) => (
          <div key={key} className="bg-white px-4 py-3.5">
            <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-evergreen-500">
              <Icon className="h-3 w-3" /> {key}
            </p>
            <p className="mt-1.5 font-display text-[21px] font-medium leading-none text-evergreen-950">
              {counts[key] || 0}
            </p>
          </div>
        ))}
      </div>

      <div className="divide-y divide-evergreen-50">
        {recipients.map((r) => (
          <div key={r.phone} className="flex items-center justify-between gap-3 px-5 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-evergreen-950">{r.name}</p>
              <p className="truncate text-[11px] text-evergreen-500">
                {r.phone} · {r.due}
              </p>
            </div>
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition",
                STATUS_STYLE[r.status]
              )}
            >
              {r.status}
            </span>
          </div>
        ))}
      </div>

      <p className="border-t border-evergreen-100 bg-evergreen-50/50 px-5 py-3 text-[10.5px] text-evergreen-500 sm:px-6">
        Demonstration mode. No calls or messages are sent — statuses are simulated locally.
      </p>
    </div>
  );
}