"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Project } from "@/types";
import {
  Plus,
  Eye,
  Edit3,
  Trash2,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Search,
} from "lucide-react";

interface AdminProjectsClientProps {
  initialProjects: Project[];
  initialError?: string | null;
}

interface GalleryItemState {
  url: string;
  preview_url?: string;
  alt_text: string;
  title: string;
  caption: string;
  specimen_ref: string;
}

interface ProjectFormState {
  id?: string;
  title: string;
  slug: string;
  location: string;
  project_type: string;
  year: number;
  area: string;
  short_description: string;
  description: string;
  design_approach: string;
  cover_image: string;
  cover_preview_url?: string;
  sort_order: number;
  is_featured: boolean;
  is_published: boolean;
  principal_architect: string;
  lead_designer: string;
  structural_engineer: string;
  photography: string;
  concept_title: string;
  concept_text: string;
  gallery_images: GalleryItemState[];
}

const emptyForm = (nextOrder: number): ProjectFormState => ({
  title: "",
  slug: "",
  location: "",
  project_type: "",
  year: new Date().getFullYear(),
  area: "",
  short_description: "",
  description: "",
  design_approach: "",
  cover_image: "",
  cover_preview_url: "",
  sort_order: nextOrder,
  is_featured: false,
  is_published: false,
  principal_architect: "Nirupam Kadam",
  lead_designer: "ArqNTH Studio Team",
  structural_engineer: "",
  photography: "Studio ArqNTH",
  concept_title: "",
  concept_text: "",
  gallery_images: [],
});

export default function AdminProjectsClient({
  initialProjects,
  initialError = null,
}: AdminProjectsClientProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<"sort_order" | "year" | "title">("sort_order");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(() => emptyForm(initialProjects.length + 1));
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(
    initialError ? { type: "error", text: initialError } : null
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? projects.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.location.toLowerCase().includes(q) ||
            p.project_type.toLowerCase().includes(q)
        )
      : [...projects];

    list.sort((a, b) => {
      if (sortField === "year") return b.year - a.year;
      if (sortField === "title") return a.title.localeCompare(b.title);
      return (a.sort_order ?? 0) - (b.sort_order ?? 0);
    });

    return list;
  }, [projects, searchQuery, sortField]);

  const openCreate = () => {
    setStatusMsg(null);
    setForm(emptyForm(projects.length + 1));
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setStatusMsg(null);
    setForm({
      id: p.id,
      title: p.title,
      slug: p.slug,
      location: p.location,
      project_type: p.project_type,
      year: p.year,
      area: p.area ?? "",
      short_description: p.short_description ?? "",
      description: p.description,
      design_approach: p.design_approach ?? "",
      cover_image: p.cover_image,
      cover_preview_url: p.cover_preview_url ?? p.cover_image,
      sort_order: p.sort_order,
      is_featured: Boolean(p.is_featured),
      is_published: p.is_published,
      principal_architect: p.credits?.principal_architect ?? "",
      lead_designer: p.credits?.lead_designer ?? "",
      structural_engineer: p.credits?.structural_engineer ?? "",
      photography: p.credits?.photography ?? "",
      concept_title: p.additional_content?.concept_title ?? "",
      concept_text: p.additional_content?.concept_text ?? "",
      gallery_images: (p.gallery_images ?? []).map((g) => ({
        url: g.url,
        preview_url: g.preview_url ?? g.url,
        alt_text: g.alt_text ?? "",
        title: g.title ?? "",
        caption: g.caption ?? "",
        specimen_ref: g.specimen_ref ?? "",
      })),
    });
    setModalOpen(true);
  };

  const uploadSingleFile = async (file: File, isPublished: boolean) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("bucket", "projects");
    fd.append("isPublished", String(isPublished));

    const res = await fetch("/api/admin/media", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Upload failed.");
    }
    return data as {
      url: string;
      previewUrl: string;
      isDraft: boolean;
    };
  };

  const handleCoverUpload = async (file: File) => {
    setUploadingCover(true);
    setStatusMsg(null);
    try {
      const uploaded = await uploadSingleFile(file, form.is_published);
      setForm((prev) => ({
        ...prev,
        cover_image: uploaded.url,
        cover_preview_url: uploaded.previewUrl,
      }));
      setStatusMsg({
        type: "success",
        text: uploaded.isDraft
          ? "Cover uploaded to private drafts bucket (will promote to public on publish)."
          : "Cover uploaded to public projects bucket.",
      });
    } catch (err: unknown) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Cover upload failed.",
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleGalleryUpload = async (files: FileList) => {
    setUploadingGallery(true);
    setStatusMsg(null);
    try {
      const added: GalleryItemState[] = [];
      for (const file of Array.from(files)) {
        const uploaded = await uploadSingleFile(file, form.is_published);
        added.push({
          url: uploaded.url,
          preview_url: uploaded.previewUrl,
          alt_text: "",
          title: "",
          caption: "",
          specimen_ref: "",
        });
      }
      setForm((prev) => ({
        ...prev,
        gallery_images: [...prev.gallery_images, ...added],
      }));
      setStatusMsg({
        type: "success",
        text: `Uploaded ${added.length} gallery image(s).`,
      });
    } catch (err: unknown) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Gallery upload failed.",
      });
    } finally {
      setUploadingGallery(false);
    }
  };

  const moveGalleryItem = (idx: number, direction: -1 | 1) => {
    const nextIdx = idx + direction;
    if (nextIdx < 0 || nextIdx >= form.gallery_images.length) return;
    setForm((prev) => {
      const copy = [...prev.gallery_images];
      const [item] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, item);
      return { ...prev, gallery_images: copy };
    });
  };

  const removeGalleryItem = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const isEdit = Boolean(form.id);
      const url = isEdit ? `/api/admin/projects/${form.id}` : "/api/admin/projects";
      const method = isEdit ? "PATCH" : "POST";

      const payload = {
        title: form.title,
        slug: form.slug,
        location: form.location,
        project_type: form.project_type,
        year: form.year,
        area: form.area,
        short_description: form.short_description,
        description: form.description,
        design_approach: form.design_approach,
        cover_image: form.cover_image,
        sort_order: form.sort_order,
        is_featured: form.is_featured,
        is_published: form.is_published,
        credits: {
          principal_architect: form.principal_architect || undefined,
          lead_designer: form.lead_designer || undefined,
          structural_engineer: form.structural_engineer || undefined,
          photography: form.photography || undefined,
        },
        additional_content: {
          concept_title: form.concept_title || undefined,
          concept_text: form.concept_text || undefined,
        },
        gallery_images: form.gallery_images.map((g, idx) => ({
          url: g.url,
          alt_text: g.alt_text,
          title: g.title,
          caption: g.caption,
          specimen_ref: g.specimen_ref,
          sort_order: idx,
        })),
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save project." });
        return;
      }

      const savedGallery = Array.isArray(data.project?.project_gallery_images)
        ? data.project.project_gallery_images.map((g: Record<string, unknown>) => ({
            id: g.id as string,
            url: String(g.image_url),
            alt_text: (g.alt_text as string) ?? undefined,
            title: (g.title as string) ?? undefined,
            caption: (g.caption as string) ?? undefined,
            specimen_ref: (g.specimen_ref as string) ?? undefined,
            sort_order: Number(g.sort_order ?? 0),
          }))
        : form.gallery_images;

      const updatedItem: Project = {
        ...data.project,
        cover_preview_url: data.project.cover_image.startsWith("drafts/")
          ? form.cover_preview_url
          : data.project.cover_image,
        gallery_images: savedGallery,
      };

      if (isEdit) {
        setProjects((prev) => prev.map((p) => (p.id === form.id ? updatedItem : p)));
      } else {
        setProjects((prev) => [...prev, updatedItem]);
      }

      setModalOpen(false);
      setStatusMsg({
        type: "success",
        text: isEdit ? "Project updated in Supabase." : "New monograph created in Supabase.",
      });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving project." });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (p: Project) => {
    setStatusMsg(null);
    try {
      const nextPublished = !p.is_published;
      const res = await fetch(`/api/admin/projects/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_published: nextPublished }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to update status." });
        return;
      }
      setProjects((prev) =>
        prev.map((item) =>
          item.id === p.id
            ? {
                ...item,
                is_published: nextPublished,
                cover_image: data.project?.cover_image ?? item.cover_image,
                cover_preview_url:
                  data.project?.cover_image && !String(data.project.cover_image).startsWith("drafts/")
                    ? data.project.cover_image
                    : item.cover_preview_url,
              }
            : item
        )
      );
      setStatusMsg({
        type: "success",
        text: nextPublished
          ? `Published "${p.title}" (draft images promoted to public bucket).`
          : `Unpublished "${p.title}".`,
      });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to toggle publish state." });
    }
  };

  const handleDelete = async (p: Project) => {
    if (!window.confirm(`Delete "${p.title}" and its gallery images permanently?`)) return;
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/projects/${p.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to delete project." });
        return;
      }
      setProjects((prev) => prev.filter((item) => item.id !== p.id));
      setStatusMsg({ type: "success", text: `Deleted "${p.title}".` });
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Failed to delete project." });
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-6 border-b border-border-hairline">
        <div>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
            Monograph Portfolio Curation
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
            Projects Management
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {projects.length < 10 && (
            <button
              type="button"
              disabled={importing}
              onClick={async () => {
                setImporting(true);
                setStatusMsg(null);
                try {
                  const res = await fetch("/api/admin/projects/import-seed", { method: "POST" });
                  const data = await res.json();
                  if (!res.ok) {
                    setStatusMsg({ type: "error", text: data.error || "Import failed." });
                    return;
                  }
                  const mapped: Project[] = (data.projects ?? []).map((row: Record<string, unknown>) => ({
                    id: String(row.id),
                    title: String(row.title),
                    slug: String(row.slug),
                    location: String(row.location),
                    project_type: String(row.project_type),
                    year: Number(row.year),
                    area: (row.area as string | null) ?? undefined,
                    short_description: (row.short_description as string | null) ?? undefined,
                    description: String(row.description),
                    design_approach: (row.design_approach as string | null) ?? undefined,
                    credits: (row.credits as Project["credits"]) ?? undefined,
                    cover_image: String(row.cover_image),
                    cover_preview_url: String(row.cover_image),
                    gallery_images: Array.isArray(row.project_gallery_images)
                      ? [...(row.project_gallery_images as Array<Record<string, unknown>>)]
                          .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
                          .map((g, idx) => ({
                            id: g.id as string | undefined,
                            url: String(g.image_url),
                            preview_url: String(g.image_url),
                            alt_text: (g.alt_text as string | null) ?? undefined,
                            title: (g.title as string | null) ?? undefined,
                            caption: (g.caption as string | null) ?? undefined,
                            specimen_ref: (g.specimen_ref as string | null) ?? undefined,
                            sort_order: Number(g.sort_order ?? idx),
                          }))
                      : [],
                    additional_content: (row.additional_content as Project["additional_content"]) ?? undefined,
                    sort_order: Number(row.sort_order ?? 0),
                    is_featured: Boolean(row.is_featured),
                    is_published: Boolean(row.is_published),
                  }));
                  setProjects(mapped);
                  setStatusMsg({
                    type: "success",
                    text: `Imported ${data.createdCount} project(s) and ${data.galleryInsertedCount} gallery plate(s) (${data.skippedCount} already existed).`,
                  });
                  router.refresh();
                } catch {
                  setStatusMsg({ type: "error", text: "Failed to import existing projects." });
                } finally {
                  setImporting(false);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal bg-canvas text-charcoal hover:bg-surface-alt transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer disabled:opacity-50"
            >
              <span>{importing ? "Importing..." : "Import 10 Public Projects"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer"
          >
            <Plus size={14} />
            <span>Add New Monograph</span>
          </button>
        </div>
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search by title, location, or typology..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-canvas border border-border-hairline text-xs font-body outline-none focus:border-charcoal"
          />
        </div>
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as "sort_order" | "year" | "title")}
          className="px-3 py-2 bg-canvas border border-border-hairline text-xs font-label-caps uppercase tracking-wider text-charcoal outline-none cursor-pointer"
        >
          <option value="sort_order">Sort: Display Order</option>
          <option value="year">Sort: Year (Newest)</option>
          <option value="title">Sort: Title (A–Z)</option>
        </select>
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

      {/* Projects Table */}
      <div className="bg-canvas border border-border-hairline overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-hairline font-label-caps text-[0.625rem] uppercase tracking-widest text-muted">
              <th className="p-4">Sort</th>
              <th className="p-4">Cover</th>
              <th className="p-4">Project Title</th>
              <th className="p-4">Typology</th>
              <th className="p-4">Location</th>
              <th className="p-4">Year</th>
              <th className="p-4">Plates</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hairline text-sm font-body">
            {filteredProjects.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-8 text-center text-muted font-body text-sm">
                  No projects match your view. Click &ldquo;Add New Monograph&rdquo; to create one.
                </td>
              </tr>
            ) : (
              filteredProjects.map((p) => {
                const thumbSrc = p.cover_preview_url || p.cover_image;
                return (
                  <tr key={p.id} className="hover:bg-surface-alt transition-colors">
                    <td className="p-4 font-label-caps text-muted text-xs">
                      {String(p.sort_order ?? 0).padStart(2, "0")}
                    </td>
                    <td className="p-4">
                      {thumbSrc && !thumbSrc.startsWith("drafts/") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumbSrc}
                          alt={p.title}
                          className="w-14 h-9 object-cover bg-neutral-100 border border-border-hairline"
                        />
                      ) : (
                        <div className="w-14 h-9 bg-neutral-100 border border-border-hairline flex items-center justify-center text-[9px] text-muted uppercase">
                          Draft
                        </div>
                      )}
                    </td>
                    <td className="p-4 font-headline text-base text-charcoal font-medium">
                      {p.title}
                    </td>
                    <td className="p-4 text-xs text-on-surface-variant font-light">
                      {p.project_type}
                    </td>
                    <td className="p-4 font-label-caps text-xs text-muted uppercase">
                      {p.location}
                    </td>
                    <td className="p-4 font-label-caps text-xs text-muted">
                      {p.year}
                    </td>
                    <td className="p-4 font-label-caps text-xs text-muted">
                      {p.gallery_images?.length || 0}
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(p)}
                        title="Toggle Published / Draft"
                        className={`px-2 py-0.5 border font-label-caps text-[0.625rem] uppercase tracking-wider cursor-pointer ${
                          p.is_published
                            ? "bg-green-50 text-green-800 border-green-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {p.is_published ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-3 text-muted">
                        {p.is_published && (
                          <Link
                            href={`/projects/${p.slug}`}
                            target="_blank"
                            title="View Public Page"
                            className="hover:text-charcoal transition-colors"
                          >
                            <Eye size={15} />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          title="Edit Project Details"
                          className="hover:text-charcoal transition-colors cursor-pointer"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          title="Delete Project"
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

      {/* Create / Edit Monograph Modal */}
      {modalOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/50 flex items-start sm:items-center justify-center p-4 overflow-y-auto overscroll-contain"
        >
          <div
            data-lenis-prevent
            className="bg-canvas border border-border-hairline w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6 my-auto"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-4">
              <h2 className="font-headline text-2xl text-charcoal">
                {form.id ? "Edit Monograph" : "New Monograph"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-muted hover:text-charcoal cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* Core Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Project Title *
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
                    URL Slug
                  </label>
                  <input
                    type="text"
                    placeholder="auto-generated-from-title"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Typology *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.project_type}
                    onChange={(e) => setForm({ ...form, project_type: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Year *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                      Area
                    </label>
                    <input
                      type="text"
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                    />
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
              </div>

              {/* Cover Image */}
              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Cover Image * ({form.is_published ? "Public bucket: projects" : "Private bucket: drafts"})
                </label>
                <div className="flex gap-2 items-center">
                  {form.cover_preview_url && !form.cover_preview_url.startsWith("drafts/") && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={form.cover_preview_url}
                      alt="Cover preview"
                      className="w-16 h-10 object-cover border border-border-hairline shrink-0"
                    />
                  )}
                  <input
                    type="text"
                    required
                    value={form.cover_image}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        cover_image: e.target.value,
                        cover_preview_url: e.target.value,
                      })
                    }
                    className="flex-1 px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-charcoal text-canvas text-xs font-label-caps uppercase tracking-wider cursor-pointer shrink-0">
                    <Upload size={13} />
                    <span>{uploadingCover ? "Uploading..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      disabled={uploadingCover}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleCoverUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Short Description
                </label>
                <input
                  type="text"
                  value={form.short_description}
                  onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Full Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              <div>
                <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                  Design Approach
                </label>
                <textarea
                  rows={2}
                  value={form.design_approach}
                  onChange={(e) => setForm({ ...form, design_approach: e.target.value })}
                  className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                />
              </div>

              {/* Credits & Additional Content */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border-hairline">
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Principal Architect
                  </label>
                  <input
                    type="text"
                    value={form.principal_architect}
                    onChange={(e) => setForm({ ...form, principal_architect: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Photography Credit
                  </label>
                  <input
                    type="text"
                    value={form.photography}
                    onChange={(e) => setForm({ ...form, photography: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Concept Title
                  </label>
                  <input
                    type="text"
                    value={form.concept_title}
                    onChange={(e) => setForm({ ...form, concept_title: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[0.625rem] uppercase tracking-wider text-muted mb-1">
                    Concept Summary
                  </label>
                  <input
                    type="text"
                    value={form.concept_text}
                    onChange={(e) => setForm({ ...form, concept_text: e.target.value })}
                    className="w-full px-3 py-2 border border-border-hairline bg-background text-sm"
                  />
                </div>
              </div>

              {/* Project Gallery Management */}
              <div className="pt-3 border-t border-border-hairline space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-[0.625rem] uppercase tracking-wider text-charcoal">
                    Gallery Plates ({form.gallery_images.length})
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal text-canvas text-[0.625rem] font-label-caps uppercase tracking-wider cursor-pointer">
                    <Upload size={12} />
                    <span>{uploadingGallery ? "Uploading..." : "Upload Gallery Images"}</span>
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      disabled={uploadingGallery}
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          handleGalleryUpload(e.target.files);
                        }
                      }}
                    />
                  </label>
                </div>

                {form.gallery_images.length === 0 ? (
                  <p className="text-xs text-muted">No gallery plates added yet.</p>
                ) : (
                  <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                    {form.gallery_images.map((g, idx) => (
                      <div
                        key={`${g.url}-${idx}`}
                        className="p-3 border border-border-hairline bg-background flex flex-col sm:flex-row gap-3 items-start"
                      >
                        {g.preview_url && !g.preview_url.startsWith("drafts/") && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={g.preview_url}
                            alt={g.alt_text || g.title || `Plate ${idx + 1}`}
                            className="w-20 h-14 object-cover border border-border-hairline shrink-0"
                          />
                        )}
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                          <input
                            type="text"
                            placeholder="Plate title"
                            value={g.title}
                            onChange={(e) => {
                              const val = e.target.value;
                              setForm((prev) => ({
                                ...prev,
                                gallery_images: prev.gallery_images.map((item, i) =>
                                  i === idx ? { ...item, title: val } : item
                                ),
                              }));
                            }}
                            className="px-2 py-1 border border-border-hairline bg-canvas text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Alt text"
                            value={g.alt_text}
                            onChange={(e) => {
                              const val = e.target.value;
                              setForm((prev) => ({
                                ...prev,
                                gallery_images: prev.gallery_images.map((item, i) =>
                                  i === idx ? { ...item, alt_text: val } : item
                                ),
                              }));
                            }}
                            className="px-2 py-1 border border-border-hairline bg-canvas text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Caption"
                            value={g.caption}
                            onChange={(e) => {
                              const val = e.target.value;
                              setForm((prev) => ({
                                ...prev,
                                gallery_images: prev.gallery_images.map((item, i) =>
                                  i === idx ? { ...item, caption: val } : item
                                ),
                              }));
                            }}
                            className="px-2 py-1 border border-border-hairline bg-canvas text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Specimen ref (e.g. REF: SC-01)"
                            value={g.specimen_ref}
                            onChange={(e) => {
                              const val = e.target.value;
                              setForm((prev) => ({
                                ...prev,
                                gallery_images: prev.gallery_images.map((item, i) =>
                                  i === idx ? { ...item, specimen_ref: val } : item
                                ),
                              }));
                            }}
                            className="px-2 py-1 border border-border-hairline bg-canvas text-xs"
                          />
                        </div>
                        <div className="flex sm:flex-col gap-1.5 text-muted">
                          <button
                            type="button"
                            onClick={() => moveGalleryItem(idx, -1)}
                            disabled={idx === 0}
                            title="Move Up"
                            className="hover:text-charcoal disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveGalleryItem(idx, 1)}
                            disabled={idx === form.gallery_images.length - 1}
                            title="Move Down"
                            className="hover:text-charcoal disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeGalleryItem(idx)}
                            title="Remove Plate"
                            className="hover:text-error cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Publish & Featured Toggles + Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border-hairline">
                <div className="flex items-center gap-5">
                  <label className="inline-flex items-center gap-2 text-xs font-label-caps uppercase tracking-wider text-charcoal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_published}
                      onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                    />
                    <span>Published</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs font-label-caps uppercase tracking-wider text-charcoal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                    />
                    <span>Featured</span>
                  </label>
                </div>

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
                    disabled={saving || uploadingCover || uploadingGallery}
                    className="px-5 py-2 bg-charcoal text-canvas text-xs font-label-caps uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Monograph"}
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
