"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { StudioImageItem, StudioInfo } from "@/types";
import {
  Plus,
  Edit3,
  Trash2,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

interface AdminStudioClientProps {
  initialImages: StudioImageItem[];
  initialStudioInfo: StudioInfo;
  initialError?: string | null;
}

interface StudioFormState {
  id?: string;
  image_url: string;
  preview_url?: string;
  alt_text: string;
  band: 1 | 2;
  grid_class: string;
  sort_order: number;
  is_published: boolean;
}

const GRID_CLASS_PRESETS = [
  { label: "Top-Left Large (5×4)", value: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4" },
  { label: "Top-Mid Wide (4×3)", value: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3" },
  { label: "Top-Right Tall (3×3)", value: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3" },
  { label: "Bottom-Left Wide (5×2)", value: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2" },
  { label: "Bottom-Mid Square (3×3)", value: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3" },
  { label: "Bottom-Right Wide (4×3)", value: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3" },
];

const emptyStudioForm = (nextOrder: number): StudioFormState => ({
  image_url: "",
  preview_url: "",
  alt_text: "",
  band: 1,
  grid_class: GRID_CLASS_PRESETS[0].value,
  sort_order: nextOrder,
  is_published: false,
});

export default function AdminStudioClient({
  initialImages,
  initialStudioInfo,
  initialError = null,
}: AdminStudioClientProps) {
  const router = useRouter();
  const [images, setImages] = useState<StudioImageItem[]>(initialImages);
  const [heroForm, setHeroForm] = useState({
    eyebrow: initialStudioInfo.eyebrow ?? "About the Studio",
    headline: initialStudioInfo.headline,
    description: initialStudioInfo.description,
    hero_image_url: initialStudioInfo.hero_image_url,
    hero_preview_url: initialStudioInfo.hero_preview_url ?? initialStudioInfo.hero_image_url,
  });
  const [savingHero, setSavingHero] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [bandFilter, setBandFilter] = useState<"all" | 1 | 2>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<StudioFormState>(() => emptyStudioForm(initialImages.length + 1));
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(
    initialError ? { type: "error", text: initialError } : null
  );

  const displayedImages = useMemo(() => {
    const list =
      bandFilter === "all" ? [...images] : images.filter((img) => img.band === bandFilter);
    return list.sort((a, b) =>
      a.band !== b.band ? a.band - b.band : a.sort_order - b.sort_order
    );
  }, [images, bandFilter]);

  const openCreate = () => {
    setStatusMsg(null);
    setForm(emptyStudioForm(images.length + 1));
    setModalOpen(true);
  };

  const openEdit = (img: StudioImageItem) => {
    setStatusMsg(null);
    setForm({
      id: img.id,
      image_url: img.image_url,
      preview_url: img.preview_url ?? img.image_url,
      alt_text: img.alt_text,
      band: img.band,
      grid_class: img.grid_class ?? "",
      sort_order: img.sort_order,
      is_published: img.is_published,
    });
    setModalOpen(true);
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", "studio");
      fd.append("isPublished", String(form.is_published));

      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Upload failed." });
        return;
      }

      setForm((prev) => ({
        ...prev,
        image_url: data.url,
        preview_url: data.previewUrl,
      }));
      setStatusMsg({
        type: "success",
        text: data.isDraft
          ? "Uploaded to private drafts bucket (promotes to studio bucket on publish)."
          : "Uploaded to public studio bucket.",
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
      const url = isEdit ? `/api/admin/studio/${form.id}` : "/api/admin/studio";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image_url: form.image_url,
          alt_text: form.alt_text,
          band: form.band,
          grid_class: form.grid_class,
          sort_order: form.sort_order,
          is_published: form.is_published,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save studio image." });
        return;
      }

      if (isEdit) {
        setImages((prev) => prev.map((img) => (img.id === form.id ? data.image : img)));
      } else {
        setImages((prev) => [...prev, data.image]);
      }

      setModalOpen(false);
      setStatusMsg({
        type: "success",
        text: isEdit ? "Studio image updated." : "Studio image added.",
      });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving studio image." });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (img: StudioImageItem) => {
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/studio/${img.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_published: !img.is_published }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to update status." });
        return;
      }
      setImages((prev) => prev.map((item) => (item.id === img.id ? data.image : item)));
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to toggle publish state." });
    }
  };

  const handleReorder = async (img: StudioImageItem, delta: -1 | 1) => {
    const nextOrder = Math.max(1, img.sort_order + delta);
    try {
      const res = await fetch(`/api/admin/studio/${img.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sort_order: nextOrder }),
      });
      const data = await res.json();
      if (res.ok && data.image) {
        setImages((prev) => prev.map((item) => (item.id === img.id ? data.image : item)));
        router.refresh();
      }
    } catch {
      // Ignore transient reorder failure
    }
  };

  const handleDelete = async (img: StudioImageItem) => {
    if (!window.confirm(`Delete studio image "${img.alt_text}"?`)) return;
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/studio/${img.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to delete studio image." });
        return;
      }
      setImages((prev) => prev.filter((item) => item.id !== img.id));
      setStatusMsg({ type: "success", text: "Studio image deleted." });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to delete studio image." });
    }
  };

  const handleImportExisting = async () => {
    setImporting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/studio/import-seed", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Import failed." });
        return;
      }
      setImages(data.images ?? []);
      setStatusMsg({
        type: "success",
        text: `Imported ${data.createdCount} studio image(s) (${data.skippedCount} already existed).`,
      });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to import existing studio images." });
    } finally {
      setImporting(false);
    }
  };

  const handleHeroUpload = async (file: File) => {
    setUploadingHero(true);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", "studio");
      fd.append("isPublished", "true");

      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Hero upload failed." });
        return;
      }
      setHeroForm((prev) => ({
        ...prev,
        hero_image_url: data.url,
        hero_preview_url: data.previewUrl,
      }));
      setStatusMsg({
        type: "success",
        text: "Primary Studio image uploaded. Click 'Save Studio Hero & Text' to apply.",
      });
    } catch {
      setStatusMsg({ type: "error", text: "Primary image upload failed." });
    } finally {
      setUploadingHero(false);
    }
  };

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingHero(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/studio/info", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eyebrow: heroForm.eyebrow,
          headline: heroForm.headline,
          description: heroForm.description,
          hero_image_url: heroForm.hero_image_url,
          is_published: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save Studio hero & text." });
        return;
      }
      setHeroForm({
        eyebrow: data.studioInfo.eyebrow ?? "",
        headline: data.studioInfo.headline,
        description: data.studioInfo.description,
        hero_image_url: data.studioInfo.hero_image_url,
        hero_preview_url: data.studioInfo.hero_preview_url ?? data.studioInfo.hero_image_url,
      });
      setStatusMsg({
        type: "success",
        text: "Studio primary image and page text updated.",
      });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving Studio hero & text." });
    } finally {
      setSavingHero(false);
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-6 border-b border-border-hairline">
        <div>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
            Asymmetrical Grid Photography
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
            Studio Images Management
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {images.length < 12 && (
            <button
              type="button"
              disabled={importing}
              onClick={handleImportExisting}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal bg-canvas text-charcoal hover:bg-surface-alt transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer disabled:opacity-50"
            >
              <span>{importing ? "Importing..." : "Import 12 Studio Images"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer"
          >
            <Plus size={14} />
            <span>Upload Studio Image</span>
          </button>
        </div>
      </div>

      {/* Primary Hero Image & Studio Text Editor */}
      <form
        onSubmit={handleSaveHero}
        className="mb-8 p-6 bg-canvas border border-border-hairline space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-[0.625rem] uppercase tracking-[0.2em] text-muted block">
              Main Studio Page Header
            </span>
            <h2 className="font-headline text-xl text-charcoal">
              Primary Hero Image &amp; Studio Text
            </h2>
          </div>
          <button
            type="submit"
            disabled={savingHero || uploadingHero}
            className="px-4 py-2 bg-charcoal text-canvas hover:bg-graphite text-xs font-label-caps uppercase tracking-wider cursor-pointer disabled:opacity-50 self-start sm:self-auto"
          >
            {savingHero ? "Saving..." : "Save Studio Hero & Text"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted">
              Primary Image (16:9 / 1920×1080)
            </label>
            {heroForm.hero_preview_url && !heroForm.hero_preview_url.startsWith("drafts/") && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={heroForm.hero_preview_url}
                alt={heroForm.headline}
                className="w-full aspect-[16/9] object-cover border border-border-hairline bg-neutral-100"
              />
            )}
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={heroForm.hero_image_url}
                onChange={(e) =>
                  setHeroForm({
                    ...heroForm,
                    hero_image_url: e.target.value,
                    hero_preview_url: e.target.value,
                  })
                }
                className="flex-1 px-3 py-2 border border-border-hairline bg-background text-xs"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-charcoal text-canvas text-xs font-label-caps uppercase tracking-wider cursor-pointer shrink-0">
                <Upload size={13} />
                <span>{uploadingHero ? "Uploading..." : "Replace"}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="hidden"
                  disabled={uploadingHero}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleHeroUpload(file);
                  }}
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                Eyebrow Label
              </label>
              <input
                type="text"
                value={heroForm.eyebrow}
                onChange={(e) => setHeroForm({ ...heroForm, eyebrow: e.target.value })}
                placeholder="About the Studio"
                className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
              />
            </div>

            <div>
              <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                Headline *
              </label>
              <input
                type="text"
                required
                value={heroForm.headline}
                onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
                className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
              />
            </div>

            <div>
              <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                Studio Description *
              </label>
              <textarea
                required
                rows={4}
                value={heroForm.description}
                onChange={(e) => setHeroForm({ ...heroForm, description: e.target.value })}
                className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
              />
            </div>
          </div>
        </div>
      </form>

      {/* Band Filter */}
      <div className="flex items-center gap-2 mb-6">
        {([
          { key: "all", label: `All (${images.length})` },
          { key: 1, label: "Band 1" },
          { key: 2, label: "Band 2" },
        ] as const).map((tab) => (
          <button
            key={String(tab.key)}
            type="button"
            onClick={() => setBandFilter(tab.key)}
            className={`px-3 py-1.5 border text-xs font-label-caps uppercase tracking-wider cursor-pointer ${
              bandFilter === tab.key
                ? "bg-charcoal text-canvas border-charcoal"
                : "bg-canvas text-muted border-border-hairline hover:text-charcoal"
            }`}
          >
            {tab.label}
          </button>
        ))}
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

      {/* Studio Images Table */}
      <div className="bg-canvas border border-border-hairline overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-hairline font-label-caps text-[0.625rem] uppercase tracking-widest text-muted">
              <th className="p-4">Order</th>
              <th className="p-4">Preview</th>
              <th className="p-4">Alt Text</th>
              <th className="p-4">Band</th>
              <th className="p-4">Grid Class</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hairline text-sm font-body">
            {displayedImages.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-muted text-sm">
                  No studio images in Supabase yet. Click &ldquo;Import 12 Studio Images&rdquo; or &ldquo;Upload Studio Image&rdquo;.
                </td>
              </tr>
            ) : (
              displayedImages.map((img) => {
                const thumb = img.preview_url || img.image_url;
                return (
                  <tr key={img.id} className="hover:bg-surface-alt transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 font-label-caps text-xs text-muted">
                        <span>{String(img.sort_order).padStart(2, "0")}</span>
                        <button
                          type="button"
                          onClick={() => handleReorder(img, -1)}
                          title="Move Earlier"
                          className="hover:text-charcoal cursor-pointer"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReorder(img, 1)}
                          title="Move Later"
                          className="hover:text-charcoal cursor-pointer"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      {thumb && !thumb.startsWith("drafts/") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumb}
                          alt={img.alt_text}
                          className="w-16 h-11 object-cover bg-neutral-100 border border-border-hairline"
                        />
                      ) : (
                        <div className="w-16 h-11 bg-neutral-100 border border-border-hairline flex items-center justify-center text-[9px] text-muted uppercase">
                          Draft
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-xs text-charcoal max-w-xs">{img.alt_text}</td>
                    <td className="p-4 font-label-caps text-xs text-muted">Band {img.band}</td>
                    <td className="p-4 font-mono text-[11px] text-muted max-w-xs truncate">
                      {img.grid_class || "—"}
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(img)}
                        className={`px-2 py-0.5 border font-label-caps text-[0.625rem] uppercase tracking-wider cursor-pointer ${
                          img.is_published
                            ? "bg-green-50 text-green-800 border-green-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {img.is_published ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-3 text-muted">
                        <button
                          type="button"
                          onClick={() => openEdit(img)}
                          title="Edit / Replace Image"
                          className="hover:text-charcoal transition-colors cursor-pointer"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(img)}
                          title="Delete Studio Image"
                          className="hover:text-error transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Studio Image Modal */}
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
                {form.id ? "Edit Studio Image" : "New Studio Image"}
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
              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Image URL or Upload * ({form.is_published ? "Public bucket: studio" : "Private bucket: drafts"})
                </label>
                <div className="flex gap-2 items-center">
                  {form.preview_url && !form.preview_url.startsWith("drafts/") && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={form.preview_url}
                      alt="Studio preview"
                      className="w-16 h-11 object-cover border border-border-hairline shrink-0"
                    />
                  )}
                  <input
                    type="text"
                    required
                    value={form.image_url}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        image_url: e.target.value,
                        preview_url: e.target.value,
                      })
                    }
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
                        if (file) handleUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Alt Text *
                </label>
                <input
                  type="text"
                  required
                  value={form.alt_text}
                  onChange={(e) => setForm({ ...form, alt_text: e.target.value })}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Band
                  </label>
                  <select
                    value={form.band}
                    onChange={(e) =>
                      setForm({ ...form, band: Number(e.target.value) === 2 ? 2 : 1 })
                    }
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  >
                    <option value={1}>Band 1</option>
                    <option value={2}>Band 2</option>
                  </select>
                </div>

                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={form.sort_order}
                    onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Asymmetrical Grid Class
                </label>
                <select
                  value={
                    GRID_CLASS_PRESETS.some((p) => p.value === form.grid_class)
                      ? form.grid_class
                      : ""
                  }
                  onChange={(e) => {
                    if (e.target.value) setForm({ ...form, grid_class: e.target.value });
                  }}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-xs mb-2"
                >
                  <option value="">Custom Grid Class</option>
                  {GRID_CLASS_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={form.grid_class}
                  onChange={(e) => setForm({ ...form, grid_class: e.target.value })}
                  placeholder="md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4"
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-xs font-mono"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border-hairline">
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
                    {saving ? "Saving..." : "Save Studio Image"}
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
