"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NewsArticle } from "@/types";
import { Plus, Eye, Edit3, Trash2, Upload, X, CheckCircle2, AlertCircle } from "lucide-react";

interface AdminNewsClientProps {
  initialArticles: NewsArticle[];
}

interface NewsFormState {
  id?: string;
  title: string;
  slug: string;
  category: string;
  published_at: string;
  read_time: string;
  citation_ref: string;
  summary: string;
  content: string;
  cover_image: string;
  is_featured: boolean;
  is_published: boolean;
}

const emptyNewsForm = (): NewsFormState => ({
  title: "",
  slug: "",
  category: "Monograph",
  published_at: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
  read_time: "05 Min Read",
  citation_ref: "",
  summary: "",
  content: "",
  cover_image: "",
  is_featured: false,
  is_published: false,
});

export default function AdminNewsClient({ initialArticles }: AdminNewsClientProps) {
  const router = useRouter();
  const [articles, setArticles] = useState<NewsArticle[]>(initialArticles);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<NewsFormState>(emptyNewsForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const openCreate = () => {
    setStatusMsg(null);
    setForm(emptyNewsForm());
    setModalOpen(true);
  };

  const openEdit = (item: NewsArticle) => {
    setStatusMsg(null);
    setForm({
      id: item.id,
      title: item.title,
      slug: item.slug,
      category: item.category ?? "Monograph",
      published_at: item.published_at,
      read_time: item.read_time ?? "05 Min Read",
      citation_ref: item.citation_ref ?? "",
      summary: item.summary,
      content: item.content,
      cover_image: item.cover_image,
      is_featured: Boolean(item.is_featured),
      is_published: item.is_published,
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", "news");
      fd.append("isPublished", String(form.is_published));

      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Upload failed." });
        return;
      }
      setForm((prev) => ({ ...prev, cover_image: data.url }));
      setStatusMsg({
        type: "success",
        text: data.isDraft
          ? "Uploaded to private drafts bucket (unpublished)."
          : "Uploaded to public news bucket.",
      });
    } catch {
      setStatusMsg({ type: "error", text: "Image upload failed." });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const isEdit = Boolean(form.id);
      const url = isEdit ? `/api/admin/news/${form.id}` : "/api/admin/news";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          published_at_label: form.published_at,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save article." });
        return;
      }

      const mapped: NewsArticle = {
        ...data.article,
        published_at: data.article.published_at_label ?? form.published_at,
      };

      if (isEdit) {
        setArticles((prev) => prev.map((a) => (a.id === form.id ? mapped : a)));
      } else {
        setArticles((prev) => [mapped, ...prev]);
      }

      setModalOpen(false);
      setStatusMsg({
        type: "success",
        text: isEdit ? "Article updated in Supabase." : "New dispatch created in Supabase.",
      });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving article." });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: NewsArticle) => {
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/news/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_published: !item.is_published }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to update status." });
        return;
      }
      setArticles((prev) =>
        prev.map((a) => (a.id === item.id ? { ...a, is_published: !item.is_published } : a))
      );
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to toggle publish state." });
    }
  };

  const handleDelete = async (item: NewsArticle) => {
    if (!window.confirm(`Delete "${item.title}" permanently?`)) return;
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/news/${item.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to delete article." });
        return;
      }
      setArticles((prev) => prev.filter((a) => a.id !== item.id));
      setStatusMsg({ type: "success", text: `Deleted "${item.title}".` });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to delete article." });
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-border-hairline">
        <div>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
            Editorial Dispatches &amp; Essays
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
            News &amp; Monograph Management
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer"
        >
          <Plus size={14} />
          <span>New Dispatch</span>
        </button>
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

      {/* News Table */}
      <div className="bg-canvas border border-border-hairline overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-hairline font-label-caps text-[0.625rem] uppercase tracking-widest text-muted">
              <th className="p-4">Date</th>
              <th className="p-4">Article Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Citation Ref</th>
              <th className="p-4">Featured</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hairline text-sm font-body">
            {articles.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-muted font-body text-sm">
                  No articles found in database. Click &ldquo;New Dispatch&rdquo; to create one.
                </td>
              </tr>
            ) : (
              articles.map((item) => (
                <tr key={item.id} className="hover:bg-surface-alt transition-colors">
                  <td className="p-4 font-label-caps text-muted text-xs whitespace-nowrap">
                    {item.published_at}
                  </td>
                  <td className="p-4 font-headline text-base text-charcoal font-medium max-w-md">
                    {item.title}
                  </td>
                  <td className="p-4 text-xs text-on-surface-variant font-light whitespace-nowrap">
                    {item.category || "Monograph"}
                  </td>
                  <td className="p-4 font-label-caps text-xs text-muted whitespace-nowrap">
                    {item.citation_ref || "—"}
                  </td>
                  <td className="p-4">
                    {item.is_featured ? (
                      <span className="px-2 py-0.5 bg-charcoal text-canvas font-label-caps text-[0.625rem] uppercase tracking-wider">
                        Lead Dispatch
                      </span>
                    ) : (
                      <span className="font-label-caps text-muted text-xs">—</span>
                    )}
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(item)}
                      className={`px-2 py-0.5 border font-label-caps text-[0.625rem] uppercase tracking-wider cursor-pointer ${
                        item.is_published
                          ? "bg-green-50 text-green-800 border-green-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      {item.is_published ? "Live" : "Draft"}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-3 text-muted">
                      <Link
                        href={`/news/${item.slug}`}
                        target="_blank"
                        title="View Public Page"
                        className="hover:text-charcoal transition-colors"
                      >
                        <Eye size={15} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        title="Edit Article"
                        className="hover:text-charcoal transition-colors cursor-pointer"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        title="Delete Article"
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

      {modalOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/50 flex items-start sm:items-center justify-center p-4 overflow-y-auto overscroll-contain"
        >
          <div
            data-lenis-prevent
            className="bg-canvas border border-border-hairline w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6 my-auto"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-4">
              <h2 className="font-headline text-2xl text-charcoal">
                {form.id ? "Edit Dispatch" : "New Dispatch"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-muted hover:text-charcoal cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Slug
                  </label>
                  <input
                    type="text"
                    placeholder="auto-generated"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Published Date Label
                  </label>
                  <input
                    type="text"
                    value={form.published_at}
                    onChange={(e) => setForm({ ...form, published_at: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Cover Image * ({form.is_published ? "Public bucket: news" : "Private bucket: drafts"})
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={form.cover_image}
                    onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
                    className="flex-1 px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-charcoal text-canvas text-xs font-label-caps uppercase tracking-wider cursor-pointer shrink-0">
                    <Upload size={13} />
                    <span>{uploading ? "Uploading..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      disabled={uploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Content *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-label-caps uppercase tracking-wider text-charcoal cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_published}
                    onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                  />
                  <span>Published</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 border border-border-hairline text-xs font-label-caps uppercase tracking-wider cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="px-5 py-2 bg-charcoal text-canvas text-xs font-label-caps uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Dispatch"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
