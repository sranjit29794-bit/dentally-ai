import { Lock } from "lucide-react";
import { useState } from "react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthConfigNotice, AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";
import { dataClient } from "@/lib/dataClient";

export function ResetPasswordPage() {
  const returnTo = safeReturnTo();
  const token = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("token") || "" : "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!dataClient.isConfigured) {
      setError("Authentication backend is not configured. Set VITE_API_URL to enable password resets.");
      return;
    }
    if (!token) {
      setError("Missing or invalid reset token.");
      return;
    }
    setBusy(true);
    try {
      await dataClient.auth.resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setError(err.message || "Could not reset password");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout icon={Lock} title="Choose a new password" subtitle="Enter and confirm your new password">
      {!dataClient.isConfigured && <AuthConfigNotice />}
      <AuthError>{error}</AuthError>
      {done ? (
        <div className="space-y-4 text-center">
          <p className="text-sm text-muted-foreground">Your password has been updated.</p>
          <AuthLink to="/login" returnTo={returnTo} className="block text-sm font-medium text-primary hover:underline">
            Sign in
          </AuthLink>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="reset-password">New password</Label>
            <Input
              id="reset-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12"
              minLength={8}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reset-confirm">Confirm password</Label>
            <Input
              id="reset-confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="h-12"
              minLength={8}
              required
            />
          </div>
          <SubmitButton busy={busy} busyLabel="Updating..." disabled={busy || !dataClient.isConfigured}>
            Update password
          </SubmitButton>
        </form>
      )}
    </AuthLayout>
  );
}
