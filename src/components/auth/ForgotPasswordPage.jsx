import { Mail } from "lucide-react";
import { useState } from "react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthConfigNotice, AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";
import { dataClient } from "@/lib/dataClient";

export function ForgotPasswordPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!dataClient.isConfigured) {
      setError("Authentication backend is not configured. Set VITE_API_URL to enable password resets.");
      return;
    }
    setBusy(true);
    try {
      await dataClient.auth.requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(err.message || "Could not send reset email");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout icon={Mail} title="Reset your password" subtitle="Enter your email to receive a reset link">
      {!dataClient.isConfigured && <AuthConfigNotice />}
      <AuthError>{error}</AuthError>
      {sent ? (
        <div className="space-y-4 text-center">
          <p className="text-sm text-muted-foreground">
            If an account exists for <strong>{email}</strong>, we have sent a password reset link.
          </p>
          <AuthLink to="/login" returnTo={returnTo} className="block text-sm font-medium text-primary hover:underline">
            Back to sign in
          </AuthLink>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="forgot-email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="you@practice.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 pl-10"
                required
              />
            </div>
          </div>
          <SubmitButton busy={busy} busyLabel="Sending link..." disabled={busy || !dataClient.isConfigured}>
            Send reset link
          </SubmitButton>
          <p className="text-center text-sm text-muted-foreground">
            <AuthLink to="/login" returnTo={returnTo}>
              Back to sign in
            </AuthLink>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
