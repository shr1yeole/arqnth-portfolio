"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { CareerApplication, CareerApplicationStatus } from "@/types";
import {
  Search,
  Eye,
  Trash2,
  ExternalLink,
  Download,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface AdminCareerApplicationsClientProps {
  initialApplications: CareerApplication[];
  initialError?: string | null;
}

const STATUS_OPTIONS: CareerApplicationStatus[] = [
  "new",
  "reviewing",
  "shortlisted",
  "rejected",
  "hired",
];

const STATUS_BADGE: Record<CareerApplicationStatus, string> = {
  new: "bg-blue-50 text-blue-800 border-blue-200",
  reviewing: "bg-amber-50 text-amber-800 border-amber-200",
  shortlisted: "bg-emerald-50 text-emerald-800 border-emerald-200",
  rejected: "bg-red-50 text-red-800 border-red-200",
  hired: "bg-charcoal text-canvas border-charcoal",
};

export default function AdminCareerApplicationsClient({
  initialApplications,
  initialError = null,
}: AdminCareerApplicationsClientProps) {
  const router = useRouter();
  const [applications, setApplications] = useState<CareerApplication[]>(initialApplications);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | CareerApplicationStatus>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [selected, setSelected] = useState<CareerApplication | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<CareerApplicationStatus>("new");
  const [saving, setSaving] = useState(false);
  const [downloadingResume, setDownloadingResume] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(
    initialError ? { type: "error", text: initialError } : null
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = applications.filter((app) => {
      if (statusFilter !== "all" && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.applicant_name.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        (app.position ?? "").toLowerCase().includes(q)
      );
    });

    list.sort((a, b) => {
      const da = new Date(a.created_at).getTime();
      const db = new Date(b.created_at).getTime();
      return sortOrder === "newest" ? db - da : da - db;
    });

    return list;
  }, [applications, searchQuery, statusFilter, sortOrder]);

  const openDetails = (app: CareerApplication) => {
    setSelected(app);
    setStatusDraft(app.status);
    setNotesDraft(app.admin_notes ?? "");
  };

  const handleStatusChange = async (appId: string, nextStatus: CareerApplicationStatus) => {
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/career-applications/${appId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to update status." });
        return;
      }
      setApplications((prev) =>
        prev.map((item) => (item.id === appId ? data.application : item))
      );
      if (selected?.id === appId) {
        setSelected(data.application);
        setStatusDraft(data.application.status);
      }
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to update status." });
    }
  };

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/career-applications/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: statusDraft,
          admin_notes: notesDraft,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save changes." });
        return;
      }
      setApplications((prev) =>
        prev.map((item) => (item.id === selected.id ? data.application : item))
      );
      setSelected(null);
      setStatusMsg({ type: "success", text: "Application updated." });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadResume = async (appId: string) => {
    setDownloadingResume(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/career-applications/${appId}/resume`);
      const data = await res.json();
      if (!res.ok || !data.signedUrl) {
        setStatusMsg({ type: "error", text: data.error || "Resume unavailable." });
        return;
      }
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } catch {
      setStatusMsg({ type: "error", text: "Failed to download resume." });
    } finally {
      setDownloadingResume(false);
    }
  };

  const handleDelete = async (app: CareerApplication) => {
    if (!window.confirm(`Delete application from "${app.applicant_name}" permanently?`)) return;
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/career-applications/${app.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to delete application." });
        return;
      }
      setApplications((prev) => prev.filter((item) => item.id !== app.id));
      if (selected?.id === app.id) setSelected(null);
      setStatusMsg({ type: "success", text: `Deleted application from "${app.applicant_name}".` });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to delete application." });
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-6 border-b border-border-hairline">
        <div>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
            Confidential Applicant Dossiers
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
            Career Applications
          </h1>
        </div>
        <span className="font-label-caps text-xs text-muted uppercase tracking-wider">
          {applications.length} Total Submission{applications.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* Search, Filter, Sort */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search by applicant name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-canvas border border-border-hairline text-xs font-body outline-none focus:border-charcoal"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | CareerApplicationStatus)
            }
            className="px-3 py-2 bg-canvas border border-border-hairline text-xs font-label-caps uppercase tracking-wider text-charcoal outline-none cursor-pointer"
          >
            <option value="all">Status: All</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
            className="px-3 py-2 bg-canvas border border-border-hairline text-xs font-label-caps uppercase tracking-wider text-charcoal outline-none cursor-pointer"
          >
            <option value="newest">Date: Newest First</option>
            <option value="oldest">Date: Oldest First</option>
          </select>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`mb-6 p-3.5 border text-xs font-label-caps flex items-center gap-2 ${
            statusMsg.type === "error"
              ? "bg-red-50 border-red-200 text-red-800"
              : "bg-green-50 border-green-200 text-green-800"
          }`}
        >
          {statusMsg.type === "error" ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Applications Table */}
      <div className="bg-canvas border border-border-hairline overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-hairline font-label-caps text-[0.625rem] uppercase tracking-widest text-muted">
              <th className="p-4">Applicant Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Position</th>
              <th className="p-4">Submitted</th>
              <th className="p-4">Resume</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hairline text-sm font-body">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-muted text-sm">
                  No career applications found.
                </td>
              </tr>
            ) : (
              filtered.map((app) => (
                <tr key={app.id} className="hover:bg-surface-alt transition-colors">
                  <td className="p-4 font-headline text-base text-charcoal font-medium">
                    {app.applicant_name}
                  </td>
                  <td className="p-4 font-mono text-xs text-on-surface-variant">{app.email}</td>
                  <td className="p-4 font-mono text-xs text-muted">{app.phone || "—"}</td>
                  <td className="p-4 text-xs text-muted">{app.position || "General"}</td>
                  <td className="p-4 font-label-caps text-xs text-muted whitespace-nowrap">
                    {new Date(app.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-4 font-label-caps text-xs">
                    {app.resume_path ? (
                      <button
                        type="button"
                        disabled={downloadingResume}
                        onClick={() => handleDownloadResume(app.id)}
                        className="inline-flex items-center gap-1 text-charcoal hover:underline cursor-pointer"
                      >
                        <Download size={12} />
                        <span>PDF</span>
                      </button>
                    ) : (
                      <span className="text-muted">None</span>
                    )}
                  </td>
                  <td className="p-4">
                    <select
                      value={app.status}
                      onChange={(e) =>
                        handleStatusChange(app.id, e.target.value as CareerApplicationStatus)
                      }
                      className={`px-2 py-1 border text-[0.625rem] font-label-caps uppercase tracking-wider cursor-pointer outline-none ${
                        STATUS_BADGE[app.status]
                      }`}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st} className="bg-canvas text-charcoal">
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-3 text-muted">
                      <a
                        href={app.portfolio_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Portfolio"
                        className="hover:text-charcoal transition-colors"
                      >
                        <ExternalLink size={15} />
                      </a>
                      <button
                        type="button"
                        onClick={() => openDetails(app)}
                        title="View Details & Notes"
                        className="hover:text-charcoal transition-colors cursor-pointer"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(app)}
                        title="Delete Application"
                        className="hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Application Detail Modal */}
      {selected && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/50 flex items-start sm:items-center justify-center p-4 overflow-y-auto overscroll-contain"
        >
          <div
            data-lenis-prevent
            className="bg-canvas border border-border-hairline w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6 my-auto"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-4">
              <div>
                <h2 className="font-headline text-2xl text-charcoal">
                  {selected.applicant_name}
                </h2>
                <p className="font-mono text-xs text-muted mt-0.5">{selected.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-muted hover:text-charcoal cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between gap-4 border-b border-border-hairline pb-2">
                <span className="font-label-caps uppercase text-muted">Portfolio</span>
                <a
                  href={selected.portfolio_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-charcoal hover:underline inline-flex items-center gap-1 break-all"
                >
                  <span>{selected.portfolio_url}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              {selected.phone && (
                <div className="flex justify-between gap-4 border-b border-border-hairline pb-2">
                  <span className="font-label-caps uppercase text-muted">Phone</span>
                  <span className="font-mono text-charcoal">{selected.phone}</span>
                </div>
              )}
              {selected.position && (
                <div className="flex justify-between gap-4 border-b border-border-hairline pb-2">
                  <span className="font-label-caps uppercase text-muted">Position</span>
                  <span className="text-charcoal">{selected.position}</span>
                </div>
              )}
              {selected.resume_path && (
                <div className="flex justify-between items-center gap-4 border-b border-border-hairline pb-2">
                  <span className="font-label-caps uppercase text-muted">Resume</span>
                  <button
                    type="button"
                    disabled={downloadingResume}
                    onClick={() => handleDownloadResume(selected.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal text-canvas text-[0.625rem] font-label-caps uppercase tracking-wider cursor-pointer"
                  >
                    <Download size={12} />
                    <span>{downloadingResume ? "Preparing..." : "Download PDF"}</span>
                  </button>
                </div>
              )}
              {selected.cover_letter && (
                <div className="space-y-1 pt-1">
                  <span className="font-label-caps uppercase text-muted block">Cover Letter</span>
                  <p className="text-charcoal leading-relaxed bg-background p-3 border border-border-hairline">
                    {selected.cover_letter}
                  </p>
                </div>
              )}
            </div>

            <form onSubmit={handleSaveDetails} className="space-y-4 pt-2 border-t border-border-hairline">
              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Application Status
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value as CareerApplicationStatus)}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm uppercase"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={4}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Private studio review notes..."
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 border border-border-hairline text-xs font-label-caps uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-charcoal text-canvas text-xs font-label-caps uppercase tracking-wider cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
