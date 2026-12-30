import { cn } from "@/lib/utils";

const base =
  "w-full rounded-[12px] border bg-white px-4 py-3 text-[13px] text-evergreen-950 outline-none transition placeholder:text-evergreen-300 focus:border-evergreen-400";

export default function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  as = "input",
  options = [],
  rows = 4,
  required,
  hint,
}) {
  const border = error ? "border-red-300" : "border-evergreen-200";
  return (
    <div className="w-full">
      <label htmlFor={name} className="mb-1.5 block text-[12px] font-medium text-evergreen-800">
        {label}
        {required ? <span className="ml-0.5 text-evergreen-400">*</span> : null}
      </label>
      {as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows}
          placeholder={placeholder}
          className={cn(base, border, "resize-none")}
        />
      ) : as === "select" ? (
        <select id={name} name={name} value={value} onChange={onChange} className={cn(base, border)}>
          <option value="">Select an option</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={cn(base, border)}
        />
      )}
      {error ? <p className="mt-1.5 text-[11px] text-red-500">{error}</p> : null}
      {!error && hint ? <p className="mt-1.5 text-[11px] text-evergreen-400">{hint}</p> : null}
    </div>
  );
}