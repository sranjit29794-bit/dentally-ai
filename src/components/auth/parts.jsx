import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { returnToSearch } from "@/lib/authReturnTo";

// Shared UI primitives for auth pages.

export function AuthError({ children }) {
  if (!children) return null;
  return (
    <div role="alert" className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
      {children}
    </div>
  );
}

export function SubmitButton({ busy, busyLabel, children, ...props }) {
  return (
    <Button type="submit" className="h-12 w-full font-medium" disabled={busy} {...props}>
      {busy ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
          {busyLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

export function AuthConfigNotice() {
  return (
    <div className="mb-5 rounded-xl border border-evergreen-200 bg-evergreen-50/70 p-3.5 text-xs leading-relaxed text-evergreen-700">
      <p className="font-medium text-evergreen-900">Backend authentication not connected</p>
      <p className="mt-1">
        Configure <code className="rounded bg-white px-1 py-0.5 text-[11px]">VITE_API_URL</code> (or an external auth
        provider such as Supabase Auth) to enable live sign-in.
      </p>
    </div>
  );
}

// A link between auth screens that carries the way back (?returnTo=) along.
export function AuthLink({ to, returnTo, className = "font-medium text-primary hover:underline", children }) {
  return (
    <Link to={to} search={returnToSearch(returnTo)} className={className}>
      {children}
    </Link>
  );
}
