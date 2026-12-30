import AppSidebar from "@/components/app/AppSidebar";

export default function AppShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white lg:flex-row">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col bg-evergreen-50/20">{children}</div>
    </div>
  );
}