import { ShieldCheck } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthConfigNotice, AuthLink } from "@/components/auth/parts";
import { safeReturnTo } from "@/lib/authReturnTo";

export function MfaPage() {
  const returnTo = safeReturnTo();
  return (
    <AuthLayout
      icon={ShieldCheck}
      title="Two-factor authentication"
      subtitle="Manage your account security settings"
    >
      <AuthConfigNotice />
      <p className="text-center text-sm text-muted-foreground">
        Multi-factor authentication will be available once an external auth provider is connected.
      </p>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        <AuthLink to="/login" returnTo={returnTo}>
          Back to sign in
        </AuthLink>
      </p>
    </AuthLayout>
  );
}
