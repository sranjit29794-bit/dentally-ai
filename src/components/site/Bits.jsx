import { cn } from "@/lib/utils";

export function Section({ id, className, children, tone = "white" }) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 sm:py-24",
        tone === "sage" && "bg-evergreen-50/60",
        tone === "sand" && "bg-sand-50",
        className
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, description, align = "center", className }) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className={cn("display-lg mt-3", align === "center" && "mx-auto")}>{title}</h2>
      {description ? <p className="lede mt-4">{description}</p> : null}
    </div>
  );
}

export function DemoBadge({ children = "Sample data" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-sand-200 bg-sand-50 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-evergreen-600">
      <span className="h-1.5 w-1.5 rounded-full bg-evergreen-400" />
      {children}
    </span>
  );
}

export function Stat({ value, label, hint }) {
  return (
    <div>
      <p className="font-display text-[30px] font-medium leading-none tracking-[-0.02em] text-evergreen-950">
        {value}
      </p>
      <p className="mt-2 text-[12.5px] font-medium text-evergreen-800">{label}</p>
      {hint ? <p className="mt-1 text-[11.5px] text-evergreen-600/80">{hint}</p> : null}
    </div>
  );
}

export function Bullet({ children }) {
  return (
    <li className="flex gap-2.5 text-[14px] leading-relaxed text-evergreen-700/90">
      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-400" />
      <span>{children}</span>
    </li>
  );
}