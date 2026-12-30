import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Loader2, Mail } from "lucide-react";
import AppTopbar from "@/components/app/AppTopbar";
import { Panel, StatusBadge, Loading } from "@/components/app/Ui";
import { useEntityList } from "@/hooks/useEntityList";
import { dataClient } from "@/lib/dataClient";
import Field from "@/components/site/Field";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { initialsOf } from "@/lib/format";

export const Route = createFileRoute("/_authed/app/team")({
  ssr: false,
  component: TeamPage,
});

const ROLES = ["Owner", "Practice manager", "Front desk", "Dentist", "Orthodontist", "Hygienist", "Treatment coordinator"];
const PERMISSIONS = ["View calls", "Manage appointments", "Manage patients", "Run campaigns", "View analytics", "Manage settings"];
const EMPTY = { full_name: "", email: "", phone: "", job_role: "Front desk", permissions: ["View calls"] };

function TeamPage() {
  const { items, loading, reload } = useEntityList("TeamMember");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const togglePermission = (p) =>
    setForm((f) => ({
      ...f,
      permissions: f.permissions.includes(p) ? f.permissions.filter((x) => x !== p) : [...f.permissions, p],
    }));

  const add = async () => {
    if (!form.full_name.trim() || !form.email.trim()) return;
    setSaving(true);
    try {
      await dataClient.entities.TeamMember.create({
        ...form,
        initials: initialsOf(form.full_name),
        status: "invited",
        last_active: "Invitation pending",
      });
      await reload();
      setOpen(false);
      setForm(EMPTY);
    } finally {
      setSaving(false);
    }
  };

  const setRole = async (member, job_role) => {
    setUpdatingId(member.id);
    try {
      await dataClient.entities.TeamMember.update(member.id, { job_role });
      await reload();
    } finally {
      setUpdatingId(null);
    }
  };

  const setStatus = async (member, status) => {
    setUpdatingId(member.id);
    try {
      await dataClient.entities.TeamMember.update(member.id, { status });
      await reload();
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <>
      <AppTopbar title="Team" subtitle="Roles and permissions for this practice" />

      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-[11.5px] text-evergreen-500">{items.length} team members</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-evergreen-900 px-3.5 py-2 text-[11.5px] font-medium text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Add team member
          </button>
        </div>

        {loading ? <Loading label="Loading the team" /> : null}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((m) => (
            <Panel key={m.id}>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-evergreen-900 text-[11px] font-medium text-white">
                      {m.initials || initialsOf(m.full_name)}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-medium text-evergreen-950">{m.full_name}</p>
                      <p className="text-[10.5px] text-evergreen-500">{m.email}</p>
                    </div>
                  </div>
                  <StatusBadge status={m.status} />
                </div>

                <div className="mt-3 space-y-2">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">Role</p>
                    <select
                      value={m.job_role || "Front desk"}
                      onChange={(e) => setRole(m, e.target.value)}
                      disabled={updatingId === m.id}
                      className="mt-1 w-full rounded-[9px] border border-evergreen-200 bg-white px-2.5 py-2 text-[11px] text-evergreen-900 outline-none"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.12em] text-evergreen-500">Permissions</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {(m.permissions || []).map((p) => (
                        <span key={p} className="rounded-full bg-evergreen-50 px-2 py-0.5 text-[9.5px] text-evergreen-700">{p}</span>
                      ))}
                      {(m.permissions || []).length === 0 ? <span className="text-[10px] text-evergreen-400">None assigned</span> : null}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-evergreen-50 pt-2">
                    <span className="text-[10px] text-evergreen-400">{m.last_active || "—"}</span>
                    <button
                      type="button"
                      onClick={() => setStatus(m, m.status === "active" ? "inactive" : "active")}
                      disabled={updatingId === m.id}
                      className="text-[10px] font-medium text-evergreen-700 hover:underline disabled:opacity-50"
                    >
                      {m.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              </div>
            </Panel>
          ))}
          {!loading && items.length === 0 ? (
            <p className="col-span-full rounded-[14px] border border-dashed border-evergreen-200 px-6 py-12 text-center text-[11.5px] text-evergreen-500">
              No team members yet. Add the first one to assign roles.
            </p>
          ) : null}
        </div>

        <div className="rounded-[14px] border border-dashed border-evergreen-200 bg-evergreen-50/40 px-4 py-3 text-[11px] leading-relaxed text-evergreen-600">
          <span className="inline-flex items-center gap-1.5 font-medium text-evergreen-800"><Mail className="h-3.5 w-3.5" /> Note on access</span>
          <p className="mt-1">
            Adding a team member here records their role in this practice. Dashboard data is visible to the account that
            owns it and to app administrators — invite teammates from App Users and give them the admin role to share
            this workspace.
          </p>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[480px] rounded-[20px] border-evergreen-100">
          <DialogHeader>
            <DialogTitle className="font-display text-[19px] font-medium text-evergreen-950">Add team member</DialogTitle>
            <DialogDescription className="text-[11.5px] text-evergreen-500">
              Records their role and permissions in this practice.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-3">
            <Field label="Full name" name="full_name" value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} required />
            <Field label="Email" name="email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Phone" name="phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              <Field label="Role" name="job_role" as="select" value={form.job_role} onChange={(e) => setForm((f) => ({ ...f, job_role: e.target.value }))} options={ROLES} />
            </div>
            <div>
              <p className="mb-1.5 text-[12px] font-medium text-evergreen-800">Permissions</p>
              <div className="flex flex-wrap gap-1.5">
                {PERMISSIONS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePermission(p)}
                    className={
                      "rounded-full border px-2.5 py-1.5 text-[10.5px] font-medium transition " +
                      (form.permissions.includes(p)
                        ? "border-evergreen-900 bg-evergreen-900 text-white"
                        : "border-evergreen-200 bg-white text-evergreen-700")
                    }
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={add}
              disabled={saving || !form.full_name.trim() || !form.email.trim()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-evergreen-900 px-4 py-3 text-[12.5px] font-medium text-white disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Add team member
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}