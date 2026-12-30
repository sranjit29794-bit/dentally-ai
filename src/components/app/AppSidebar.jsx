import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard, Bot, PhoneCall, Users, CalendarDays, Megaphone, BarChart3, Plug, UserCog, Settings, Menu, X, ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/AuthContext";

export const APP_NAV = [
  { label: "Overview", to: "/app", icon: LayoutDashboard },
  { label: "AI Receptionist", to: "/app/ai-receptionist", icon: Bot },
  { label: "Calls", to: "/app/calls", icon: PhoneCall },
  { label: "Patients", to: "/app/patients", icon: Users },
  { label: "Appointments", to: "/app/appointments", icon: CalendarDays },
  { label: "Outbound Campaigns", to: "/app/campaigns", icon: Megaphone },
  { label: "Analytics", to: "/app/analytics", icon: BarChart3 },
  { label: "Integrations", to: "/app/integrations", icon: Plug },
  { label: "Team", to: "/app/team", icon: UserCog },
  { label: "Settings", to: "/app/settings", icon: Settings },
];

function NavList({ onNavigate }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="space-y-0.5">
      {APP_NAV.map(({ label, to, icon: Icon }) => {
        const active = to === "/app" ? pathname === "/app" : pathname.startsWith(to);
        return (
          <Link
            key={to}
            to={to}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[12.5px] font-medium transition",
              active
                ? "bg-evergreen-900 text-white"
                : "text-evergreen-700 hover:bg-white hover:text-evergreen-950"
            )}
          >
            <Icon className={cn("h-4 w-4", active ? "text-white" : "text-evergreen-500")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AppSidebar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <>
      <div className="flex items-center justify-between border-b border-evergreen-100 bg-white px-4 py-3 lg:hidden">
        <Link to="/app" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-900">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-evergreen-100" />
          </span>
          <span className="font-display text-[15px] font-medium text-evergreen-950">Cedarline</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-evergreen-100"
          aria-label="Open dashboard menu"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      <aside className="hidden w-[236px] shrink-0 border-r border-evergreen-100 bg-evergreen-50/50 lg:flex lg:flex-col">
        <div className="px-5 py-5">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-900">
              <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-evergreen-100" />
            </span>
            <span className="font-display text-[15px] font-medium text-evergreen-950">Cedarline</span>
          </Link>
          <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-evergreen-500">Meridian Dental Group</p>
        </div>
        <div className="flex-1 overflow-y-auto px-3">
          <NavList />
        </div>
        <div className="border-t border-evergreen-100 px-3 py-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-[11.5px] text-evergreen-600 hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </Link>
          <div className="mt-2 flex items-center gap-2 rounded-[10px] bg-white px-3 py-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-900 text-[10px] font-medium text-white">
              {(user?.full_name || user?.email || "U").slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11.5px] font-medium text-evergreen-950">{user?.full_name || "Practice user"}</p>
              <p className="truncate text-[10px] text-evergreen-500">{user?.email}</p>
            </div>
          </div>
        </div>
      </aside>

      {open ? (
        <div className="fixed inset-0 z-[70] bg-white lg:hidden">
          <div className="flex items-center justify-between border-b border-evergreen-100 px-4 py-3">
            <span className="font-display text-[15px] font-medium text-evergreen-950">Cedarline</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-evergreen-100"
              aria-label="Close dashboard menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="h-[calc(100vh-57px)] overflow-y-auto bg-evergreen-50/50 px-3 py-4">
            <NavList onNavigate={() => setOpen(false)} />
            <Link
              to="/"
              className="mt-4 flex items-center gap-2 rounded-[10px] px-3 py-2 text-[11.5px] text-evergreen-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to website
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}