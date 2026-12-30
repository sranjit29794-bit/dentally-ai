import { cn } from "@/lib/utils";

export function StatCard({ label, value, hint, delta, tone = "white" }) {
  return (
    <div
      className={cn(
        "rounded-[16px] border border-evergreen-100 px-4 py-4",
        tone === "dark" ? "bg-evergreen-950 text-white" : "bg-white"
      )}
    >
      <p
        className={cn(
          "text-[10px] uppercase tracking-[0.13em]",
          tone === "dark" ? "text-evergreen-400" : "text-evergreen-500"
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-display text-[24px] font-medium leading-none",
          tone === "dark" ? "text-white" : "text-evergreen-950"
        )}
      >
        {value}
      </p>
      <div className="mt-1.5 flex items-center gap-2">
        {delta ? (
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[9.5px] font-medium",
              tone === "dark" ? "bg-white/10 text-evergreen-200" : "bg-evergreen-50 text-evergreen-700"
            )}
          >
            {delta}
          </span>
        ) : null}
        {hint ? (
          <span className={cn("text-[10.5px]", tone === "dark" ? "text-evergreen-400" : "text-evergreen-400")}>
            {hint}
          </span>
        ) : null}
      </div>
    </div>
  );
}

const TONES = {
  green: "bg-evergreen-100 text-evergreen-800",
  dark: "bg-evergreen-900 text-white",
  yellow: "bg-sand-100 text-evergreen-700",
  red: "bg-red-50 text-red-600",
  gray: "bg-evergreen-50 text-evergreen-500",
  blue: "bg-evergreen-50 text-evergreen-700",
};

export function StatusBadge({ status, className }) {
  const key = String(status || "").toLowerCase();
  const tone =
    key.includes("book") || key.includes("confirm") || key.includes("complet") || key.includes("verif") || key.includes("activ")
      ? TONES.green
      : key.includes("escalat") || key.includes("pending") || key.includes("await") || key.includes("invit") || key.includes("no show")
        ? TONES.yellow
        : key.includes("miss") || key.includes("cancel") || key.includes("needs")
          ? TONES.red
          : TONES.gray;
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium capitalize", tone, className)}>
      {status}
    </span>
  );
}

export function Panel({ title, action, children, className }) {
  return (
    <div className={cn("min-w-0 rounded-[18px] border border-evergreen-100 bg-white", className)}>
      {title ? (
        <div className="flex items-center justify-between gap-3 border-b border-evergreen-50 px-4 py-3">
          <p className="text-[12px] font-medium text-evergreen-950">{title}</p>
          {action}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function EmptyState({ title, body, action }) {
  return (
    <div className="rounded-[16px] border border-dashed border-evergreen-200 px-6 py-12 text-center">
      <p className="text-[13px] font-medium text-evergreen-900">{title}</p>
      {body ? <p className="mx-auto mt-1 max-w-[340px] text-[11.5px] text-evergreen-500">{body}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Loading({ label = "Loading" }) {
  return (
    <div className="flex items-center gap-2 rounded-[16px] border border-evergreen-100 bg-white px-4 py-10 text-[11.5px] text-evergreen-500">
      <span className="h-3 w-3 animate-spin rounded-full border-2 border-evergreen-200 border-t-evergreen-700" />
      {label}…
    </div>
  );
}