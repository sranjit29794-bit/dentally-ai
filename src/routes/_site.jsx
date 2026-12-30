import { createFileRoute, Outlet } from "@tanstack/react-router";
import SiteLayout from "@/components/site/SiteLayout";

export const Route = createFileRoute("/_site")({
  component: SiteRoute,
});

function SiteRoute() {
  return (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  );
}