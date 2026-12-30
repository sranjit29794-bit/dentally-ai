import { Bell, LogOut, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/AuthContext";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import { cn } from "@/lib/utils";

export default function AppTopbar({ title, subtitle }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { items, reload } = useEntityList("Notification", {});
  const unread = items.filter((n) => !n.read);

  const markAll = async () => {
    await Promise.all(unread.map((n) => dataClient.entities.Notification.update(n.id, { read: true })));
    reload();
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-evergreen-100 bg-white px-4 py-4 sm:px-6">
      <div>
        <h1 className="font-display text-[19px] font-medium tracking-[-0.01em] text-evergreen-950">{title}</h1>
        {subtitle ? <p className="mt-0.5 text-[11.5px] text-evergreen-500">{subtitle}</p> : null}
      </div>

      <div className="flex items-center gap-2">
        <Link
          to="/app/campaigns"
          className="hidden items-center gap-1.5 rounded-full bg-evergreen-900 px-3.5 py-2 text-[11.5px] font-medium text-white hover:bg-evergreen-800 sm:inline-flex"
        >
          <Plus className="h-3.5 w-3.5" /> New campaign
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-evergreen-100 text-evergreen-700 hover:bg-evergreen-50"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unread.length ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-evergreen-900 px-1 text-[9px] font-medium text-white">
                {unread.length}
              </span>
            ) : null}
          </button>

          {open ? (
            <div className="absolute right-0 top-11 z-40 w-[300px] rounded-[16px] border border-evergreen-100 bg-white p-2 shadow-lift">
              <div className="flex items-center justify-between px-2 py-1.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-evergreen-500">Notifications</p>
                {unread.length ? (
                  <button type="button" onClick={markAll} className="text-[10.5px] font-medium text-evergreen-700">
                    Mark all read
                  </button>
                ) : null}
              </div>
              <div className="max-h-[280px] overflow-y-auto">
                {items.length === 0 ? (
                  <p className="px-2 py-6 text-center text-[11.5px] text-evergreen-400">Nothing yet.</p>
                ) : (
                  items.slice(0, 6).map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "rounded-[10px] px-2.5 py-2.5",
                        n.read ? "opacity-60" : "bg-evergreen-50/60"
                      )}
                    >
                      <p className="text-[11.5px] font-medium text-evergreen-950">{n.title}</p>
                      <p className="mt-0.5 text-[10.5px] leading-relaxed text-evergreen-500">{n.body}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-evergreen-100 py-1 pl-1 pr-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-900 text-[10px] font-medium text-white">
            {(user?.full_name || user?.email || "U").slice(0, 2).toUpperCase()}
          </span>
          <span className="hidden max-w-[110px] truncate text-[11px] font-medium text-evergreen-800 sm:block">
            {user?.full_name || user?.email}
          </span>
          <button
            type="button"
            onClick={() => logout()}
            className="text-evergreen-400 hover:text-evergreen-800"
            aria-label="Sign out"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}