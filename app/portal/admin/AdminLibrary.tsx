"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import MemberLibrary from "../../../components/MemberLibrary";
import PortalNav from "../../../components/PortalNav";
import { renderPdfCover, readImageFile } from "../../../lib/pdfPreview";
import {
  MAX_PDF_BYTES,
  MAX_PREVIEW_BYTES,
  PDF_BUCKET,
  PREVIEW_BUCKET,
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_ACCENTS,
  RESOURCE_CATEGORY_LABELS,
  RESOURCE_SLOTS,
  asResourceRecord,
  isResourceCategory,
  isResourceStatus,
  pdfColumn,
  pdfStoragePath,
  previewColumn,
  previewPublicUrl,
  previewStoragePath,
  resourceHasLang,
  resourceHasVariant,
  resourcePdfPaths,
  resourcePreviewPaths,
  slugifyResource,
  titleFromSlug,
  type ResourceCategory,
  type ResourceRecord,
  type ResourceSlot,
  type ResourceStatus,
} from "../../../lib/resources";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { usePortalUser } from "../../../lib/usePortalUser";
import { useSiteLang } from "../../../lib/useSiteLang";
import { parsePdfFiles, parseZipPackage, slotFromFilename } from "../../../lib/zipPackage";
import styles from "./admin.module.css";

type TabId = "manage" | "preview";

type SlotState = {
  pdf: File | null;
  previewBlob: Blob | null;
  previewUrl: string;
  previewExt: "webp" | "png" | "jpg";
  status: "empty" | "ready" | "preview" | "error";
  message: string;
};

type FormState = {
  slug: string;
  category: ResourceCategory;
  title_en: string;
  title_es: string;
  description_en: string;
  description_es: string;
  grade_range: string;
  resource_type: string;
  status: ResourceStatus;
  sort_order: string;
};

const EMPTY_SLOTS: Record<ResourceSlot, SlotState> = {
  "en-color": emptySlot(),
  "en-bw": emptySlot(),
  "es-color": emptySlot(),
  "es-bw": emptySlot(),
};

const EMPTY_FORM: FormState = {
  slug: "",
  category: "prayers",
  title_en: "",
  title_es: "",
  description_en: "",
  description_es: "",
  grade_range: "",
  resource_type: "worksheet",
  status: "draft",
  sort_order: "0",
};

const SLOT_LABELS: Record<ResourceSlot, { en: string; es: string }> = {
  "en-color": { en: "English Color", es: "Inglés a color" },
  "en-bw": { en: "English B&W", es: "Inglés B/N" },
  "es-color": { en: "Español Color", es: "Español a color" },
  "es-bw": { en: "Español B&W", es: "Español B/N" },
};

const COPY = {
  en: {
    kicker: "Admin",
    title: "Admin Upload & Preview",
    lead: "Upload a zip package or the four PDF slots, generate cover previews in the browser, and keep drafts hidden until you publish.",
    manage: "Upload & Manage",
    preview: "Member Library Preview",
    drop: "Drop a .zip package or PDF files here",
    dropHint: "Example: the-hail-mary.zip with the-hail-mary-en-color.pdf, the-hail-mary-en-bw.pdf, the-hail-mary-es-color.pdf, and the-hail-mary-es-bw.pdf.",
    browse: "Choose files",
    slug: "Slug",
    category: "Category",
    titleEn: "Title (EN)",
    titleEs: "Title (ES)",
    descEn: "Description (EN)",
    descEs: "Description (ES)",
    grade: "Grade range",
    type: "Resource type",
    status: "Status",
    sort: "Sort order",
    save: "Save resource",
    saving: "Saving…",
    reset: "Clear form",
    empty: "Empty",
    ready: "PDF ready",
    previewReady: "Preview ready",
    generating: "Generating previews…",
    uploading: "Uploading PDFs…",
    savingRow: "Saving resource…",
    override: "Override cover",
    choosePdf: "Choose PDF",
    listTitle: "Uploaded resources",
    publish: "Publish",
    draft: "Set to Draft",
    edit: "Edit",
    remove: "Delete",
    confirmDelete: "Delete this resource and its stored files?",
    saved: "Resource saved as a draft until you publish it.",
    updated: "Resource updated.",
    deleted: "Resource deleted.",
    needPdf: "Add at least one PDF before saving.",
    needTitle: "Add an English title and slug.",
    tooBig: "Each PDF must be 25MB or smaller, and each preview 5MB or smaller.",
    failed: "Something went quiet on our side. Please try again.",
    loading: "Loading resources…",
    none: "No resources uploaded yet.",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale · A.M.D.G.",
    cancel: "Cancel",
    editTitle: "Edit resource",
  },
  es: {
    kicker: "Administración",
    title: "Carga y vista previa",
    lead: "Sube un paquete zip o las cuatro casillas de PDF, genera las portadas en el navegador y deja los borradores ocultos hasta publicarlos.",
    manage: "Cargar y administrar",
    preview: "Vista de la biblioteca",
    drop: "Suelta aquí un paquete .zip o archivos PDF",
    dropHint: "Ejemplo: the-hail-mary.zip con the-hail-mary-en-color.pdf, the-hail-mary-en-bw.pdf, the-hail-mary-es-color.pdf y the-hail-mary-es-bw.pdf.",
    browse: "Elegir archivos",
    slug: "Slug",
    category: "Categoría",
    titleEn: "Título (EN)",
    titleEs: "Título (ES)",
    descEn: "Descripción (EN)",
    descEs: "Descripción (ES)",
    grade: "Rango de grados",
    type: "Tipo de recurso",
    status: "Estado",
    sort: "Orden",
    save: "Guardar recurso",
    saving: "Guardando…",
    reset: "Limpiar formulario",
    empty: "Vacío",
    ready: "PDF listo",
    previewReady: "Vista lista",
    generating: "Generando vistas previas…",
    uploading: "Subiendo PDFs…",
    savingRow: "Guardando el recurso…",
    override: "Cambiar portada",
    choosePdf: "Elegir PDF",
    listTitle: "Recursos cargados",
    publish: "Publicar",
    draft: "Pasar a borrador",
    edit: "Editar",
    remove: "Eliminar",
    confirmDelete: "¿Eliminar este recurso y sus archivos guardados?",
    saved: "El recurso quedó guardado como borrador hasta que lo publiques.",
    updated: "Recurso actualizado.",
    deleted: "Recurso eliminado.",
    needPdf: "Agrega al menos un PDF antes de guardar.",
    needTitle: "Agrega un título en inglés y un slug.",
    tooBig: "Cada PDF debe pesar 25MB o menos, y cada vista previa 5MB o menos.",
    failed: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    loading: "Cargando recursos…",
    none: "Todavía no hay recursos cargados.",
    footer: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa · A.M.D.G.",
    cancel: "Cancelar",
    editTitle: "Editar recurso",
  },
} as const;

function emptySlot(): SlotState {
  return { pdf: null, previewBlob: null, previewUrl: "", previewExt: "webp", status: "empty", message: "" };
}

function revokeSlots(slots: Record<ResourceSlot, SlotState>) {
  for (const slot of RESOURCE_SLOTS) {
    if (slots[slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(slots[slot].previewUrl);
  }
}

export default function AdminLibrary() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const { user } = usePortalUser();
  const [tab, setTab] = useState<TabId>("manage");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [slots, setSlots] = useState<Record<ResourceSlot, SlotState>>(EMPTY_SLOTS);
  const [resources, setResources] = useState<ResourceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<ResourceRecord | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const loadResources = useCallback(async () => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data, error: loadError } = await supabase
      .from("resources")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("title_en");
    if (loadError) {
      setError(t.failed);
      setLoading(false);
      return;
    }
    setResources(
      (data || [])
        .map((row) => asResourceRecord(row as Record<string, unknown>))
        .filter((row): row is ResourceRecord => Boolean(row)),
    );
    setLoading(false);
  }, [t.failed]);

  useEffect(() => {
    void loadResources();
  }, [loadResources]);

  useEffect(() => {
    return () => revokeSlots(slots);
    // Revoke object URLs only when leaving the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filledSlots = useMemo(() => RESOURCE_SLOTS.filter((slot) => slots[slot].pdf), [slots]);

  async function applyPdfs(files: { slot: ResourceSlot; file: File }[], slugHint: string, titleHint: string) {
    setError("");
    setNotice("");
    setProgress(t.generating);
    const next = { ...slots };
    for (const item of files) {
      if (item.file.size > MAX_PDF_BYTES) {
        setError(t.tooBig);
        setProgress("");
        return;
      }
      if (next[item.slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(next[item.slot].previewUrl);
      try {
        const preview = await renderPdfCover(item.file);
        next[item.slot] = {
          pdf: item.file,
          previewBlob: preview.blob,
          previewUrl: preview.previewUrl,
          previewExt: preview.ext,
          status: "preview",
          message: "",
        };
      } catch {
        next[item.slot] = {
          pdf: item.file,
          previewBlob: null,
          previewUrl: "",
          previewExt: "webp",
          status: "ready",
          message: "",
        };
      }
    }
    setSlots(next);
    setForm((current) => ({
      ...current,
      slug: current.slug || slugHint,
      title_en: current.title_en || titleHint,
    }));
    setProgress("");
  }

  async function handleIncoming(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    const zip = files.find((file) => /\.zip$/i.test(file.name) || file.type === "application/zip");
    if (zip) {
      const parsed = await parseZipPackage(zip);
      await applyPdfs(parsed.files, parsed.slug, parsed.titleEn);
      return;
    }
    const pdfs = files.filter((file) => /\.pdf$/i.test(file.name) || file.type === "application/pdf");
    const parsed = parsePdfFiles(pdfs);
    if (parsed.files.length) {
      await applyPdfs(parsed.files, parsed.slug, parsed.titleEn);
      return;
    }
    const first = pdfs[0];
    if (first) {
      const slot = slotFromFilename(first.name) || "en-color";
      const slug = slugifyResource(first.name.replace(/\.pdf$/i, "").replace(/-(en|es)-(color|bw)$/i, ""));
      await applyPdfs([{ slot, file: first }], slug, slug ? titleFromSlug(slug) : "");
    }
  }

  async function chooseSlotPdf(slot: ResourceSlot, file: File | undefined) {
    if (!file) return;
    const slug = form.slug || slugifyResource(file.name.replace(/\.pdf$/i, "").replace(/-(en|es)-(color|bw)$/i, ""));
    await applyPdfs([{ slot, file }], slug, slug ? titleFromSlug(slug) : "");
  }

  async function overrideCover(slot: ResourceSlot, file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_PREVIEW_BYTES) {
      setError(t.tooBig);
      return;
    }
    try {
      const preview = await readImageFile(file);
      setSlots((current) => {
        if (current[slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(current[slot].previewUrl);
        return {
          ...current,
          [slot]: {
            ...current[slot],
            previewBlob: preview.blob,
            previewUrl: preview.previewUrl,
            previewExt: preview.ext,
            status: current[slot].pdf ? "preview" : current[slot].status,
          },
        };
      });
    } catch {
      setError(t.failed);
    }
  }

  function resetForm() {
    revokeSlots(slots);
    setSlots({
      "en-color": emptySlot(),
      "en-bw": emptySlot(),
      "es-color": emptySlot(),
      "es-bw": emptySlot(),
    });
    setForm(EMPTY_FORM);
    setProgress("");
  }

  async function saveResource(event: FormEvent) {
    event.preventDefault();
    const supabase = getSupabaseBrowser();
    const slug = slugifyResource(form.slug);
    if (!supabase || !user) {
      setError(t.failed);
      return;
    }
    if (!slug || !form.title_en.trim()) {
      setError(t.needTitle);
      return;
    }
    if (!filledSlots.length && !editing) {
      setError(t.needPdf);
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      setProgress(t.generating);
      const prepared = { ...slots };
      for (const slot of filledSlots) {
        if (!prepared[slot].previewBlob && prepared[slot].pdf) {
          const preview = await renderPdfCover(prepared[slot].pdf as File);
          prepared[slot] = {
            ...prepared[slot],
            previewBlob: preview.blob,
            previewUrl: preview.previewUrl,
            previewExt: preview.ext,
            status: "preview",
          };
        }
        if (prepared[slot].previewBlob && prepared[slot].previewBlob!.size > MAX_PREVIEW_BYTES) {
          throw new Error("too_big");
        }
      }
      setSlots(prepared);

      setProgress(t.uploading);
      const paths: Record<string, string | null> = {};
      for (const slot of RESOURCE_SLOTS) {
        const pdf = prepared[slot].pdf;
        if (pdf) {
          const pdfPath = pdfStoragePath(slug, slot);
          const uploaded = await supabase.storage.from(PDF_BUCKET).upload(pdfPath, pdf, {
            upsert: true,
            contentType: "application/pdf",
          });
          if (uploaded.error) throw uploaded.error;
          paths[pdfColumn(slot)] = pdfPath;
        }
        if (prepared[slot].previewBlob) {
          const previewPath = previewStoragePath(slug, slot, prepared[slot].previewExt);
          const uploaded = await supabase.storage.from(PREVIEW_BUCKET).upload(previewPath, prepared[slot].previewBlob as Blob, {
            upsert: true,
            contentType:
              prepared[slot].previewExt === "png"
                ? "image/png"
                : prepared[slot].previewExt === "jpg"
                  ? "image/jpeg"
                  : "image/webp",
          });
          if (uploaded.error) throw uploaded.error;
          paths[previewColumn(slot)] = previewPath;
        }
      }

      setProgress(t.savingRow);
      const row = {
        slug,
        category: form.category,
        title_en: form.title_en.trim(),
        title_es: form.title_es.trim() || null,
        description_en: form.description_en.trim() || null,
        description_es: form.description_es.trim() || null,
        grade_range: form.grade_range.trim() || null,
        resource_type: form.resource_type.trim() || "worksheet",
        status: form.status,
        sort_order: Number.parseInt(form.sort_order, 10) || 0,
        created_by: user.id,
        ...paths,
      };
      const saved = await supabase.from("resources").upsert(row, { onConflict: "slug" });
      if (saved.error) throw saved.error;
      setNotice(form.status === "draft" ? t.saved : t.updated);
      resetForm();
      await loadResources();
    } catch (caught) {
      setError(caught instanceof Error && caught.message === "too_big" ? t.tooBig : t.failed);
    } finally {
      setBusy(false);
      setProgress("");
    }
  }

  async function setStatus(resource: ResourceRecord, status: ResourceStatus) {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    const { error: updateError } = await supabase.from("resources").update({ status }).eq("id", resource.id);
    if (updateError) {
      setError(t.failed);
      return;
    }
    await loadResources();
  }

  async function deleteResource(resource: ResourceRecord) {
    if (!window.confirm(t.confirmDelete)) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    const pdfs = resourcePdfPaths(resource);
    const previews = resourcePreviewPaths(resource);
    if (pdfs.length) await supabase.storage.from(PDF_BUCKET).remove(pdfs);
    if (previews.length) await supabase.storage.from(PREVIEW_BUCKET).remove(previews);
    const { error: deleteError } = await supabase.from("resources").delete().eq("id", resource.id);
    if (deleteError) {
      setError(t.failed);
      return;
    }
    setNotice(t.deleted);
    await loadResources();
  }

  async function saveEdit(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    const { error: updateError } = await supabase
      .from("resources")
      .update({
        category: editing.category,
        title_en: editing.title_en.trim(),
        title_es: editing.title_es?.trim() || null,
        description_en: editing.description_en?.trim() || null,
        description_es: editing.description_es?.trim() || null,
        grade_range: editing.grade_range?.trim() || null,
        resource_type: editing.resource_type.trim() || "worksheet",
        status: editing.status,
        sort_order: editing.sort_order || 0,
      })
      .eq("id", editing.id);
    if (updateError) {
      setError(t.failed);
      return;
    }
    setEditing(null);
    setNotice(t.updated);
    await loadResources();
  }

  return (
    <div className={styles.page}>
      <PortalNav />
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.kicker}>{t.kicker}</p>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </section>

        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "manage"}
            className={tab === "manage" ? styles.tabOn : styles.tab}
            onClick={() => setTab("manage")}
          >
            {t.manage}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preview"}
            className={tab === "preview" ? styles.tabOn : styles.tab}
            onClick={() => setTab("preview")}
          >
            {t.preview}
          </button>
        </div>

        {tab === "preview" ? (
          <MemberLibrary includeDrafts preview />
        ) : (
          <>
            <form className={styles.panel} onSubmit={saveResource}>
              <label
                className={`${styles.drop} ${dragOver ? styles.dropOn : ""}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragOver(false);
                  void handleIncoming(event.dataTransfer.files);
                }}
              >
                <strong>{t.drop}</strong>
                <span>{t.dropHint}</span>
                <input
                  type="file"
                  accept=".zip,application/zip,application/pdf,.pdf"
                  multiple
                  onChange={(event) => {
                    if (event.target.files) void handleIncoming(event.target.files);
                    event.target.value = "";
                  }}
                />
                <em>{t.browse}</em>
              </label>

              <div className={styles.grid}>
                <label>
                  {t.slug}
                  <input
                    value={form.slug}
                    onChange={(event) => setForm((current) => ({ ...current, slug: slugifyResource(event.target.value) }))}
                    required
                  />
                </label>
                <label>
                  {t.category}
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        category: isResourceCategory(event.target.value) ? event.target.value : "prayers",
                      }))
                    }
                  >
                    {RESOURCE_CATEGORIES.map((id) => (
                      <option key={id} value={id}>
                        {RESOURCE_CATEGORY_LABELS[id][lang]}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t.titleEn}
                  <input
                    value={form.title_en}
                    onChange={(event) => setForm((current) => ({ ...current, title_en: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  {t.titleEs}
                  <input
                    value={form.title_es}
                    onChange={(event) => setForm((current) => ({ ...current, title_es: event.target.value }))}
                  />
                </label>
                <label className={styles.wide}>
                  {t.descEn}
                  <textarea
                    value={form.description_en}
                    onChange={(event) => setForm((current) => ({ ...current, description_en: event.target.value }))}
                  />
                </label>
                <label className={styles.wide}>
                  {t.descEs}
                  <textarea
                    value={form.description_es}
                    onChange={(event) => setForm((current) => ({ ...current, description_es: event.target.value }))}
                  />
                </label>
                <label>
                  {t.grade}
                  <input
                    value={form.grade_range}
                    onChange={(event) => setForm((current) => ({ ...current, grade_range: event.target.value }))}
                  />
                </label>
                <label>
                  {t.type}
                  <input
                    value={form.resource_type}
                    onChange={(event) => setForm((current) => ({ ...current, resource_type: event.target.value }))}
                  />
                </label>
                <label>
                  {t.status}
                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        status: isResourceStatus(event.target.value) ? event.target.value : "draft",
                      }))
                    }
                  >
                    <option value="draft">draft</option>
                    <option value="published">published</option>
                    <option value="archived">archived</option>
                  </select>
                </label>
                <label>
                  {t.sort}
                  <input
                    value={form.sort_order}
                    onChange={(event) => setForm((current) => ({ ...current, sort_order: event.target.value }))}
                  />
                </label>
              </div>

              <div className={styles.slots}>
                {RESOURCE_SLOTS.map((slot) => (
                  <article key={slot} className={styles.slot}>
                    <div className={styles.slotHead}>
                      <h2>{SLOT_LABELS[slot][lang]}</h2>
                      <span className={slots[slot].status === "preview" ? styles.badgeOn : styles.badge}>
                        {slots[slot].status === "preview"
                          ? t.previewReady
                          : slots[slot].status === "ready"
                            ? t.ready
                            : t.empty}
                      </span>
                    </div>
                    <div className={styles.cover}>
                      {slots[slot].previewUrl ? <img src={slots[slot].previewUrl} alt="" /> : <span>{t.empty}</span>}
                    </div>
                    <label className={styles.fileBtn}>
                      {t.choosePdf}
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        onChange={(event) => {
                          void chooseSlotPdf(slot, event.target.files?.[0]);
                          event.target.value = "";
                        }}
                      />
                    </label>
                    <label className={styles.fileBtnGhost}>
                      {t.override}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(event) => {
                          void overrideCover(slot, event.target.files?.[0]);
                          event.target.value = "";
                        }}
                      />
                    </label>
                  </article>
                ))}
              </div>

              {progress ? <p className={styles.progress}>{progress}</p> : null}
              {notice ? <p className={styles.notice}>{notice}</p> : null}
              {error ? <p className={styles.error}>{error}</p> : null}

              <div className={styles.actions}>
                <button type="submit" className={styles.primary} disabled={busy}>
                  {busy ? t.saving : t.save}
                </button>
                <button type="button" className={styles.ghost} onClick={resetForm} disabled={busy}>
                  {t.reset}
                </button>
              </div>
            </form>

            <section className={styles.list}>
              <h2>{t.listTitle}</h2>
              {loading ? <p>{t.loading}</p> : null}
              {!loading && resources.length === 0 ? <p>{t.none}</p> : null}
              <div className={styles.rows}>
                {resources.map((resource) => (
                  <article key={resource.id} className={styles.row}>
                    <div className={styles.thumb}>
                      {previewPublicUrl(resource.en_color_preview_path || resource.en_bw_preview_path) ? (
                        <img
                          src={previewPublicUrl(resource.en_color_preview_path || resource.en_bw_preview_path)}
                          alt=""
                        />
                      ) : null}
                    </div>
                    <div className={styles.rowBody}>
                      <p className={styles.meta}>
                        <span style={{ color: RESOURCE_CATEGORY_ACCENTS[resource.category] }}>
                          {RESOURCE_CATEGORY_LABELS[resource.category][lang]}
                        </span>
                        <span>{resource.status}</span>
                      </p>
                      <h3>{resource.title_en}</h3>
                      <div className={styles.pills}>
                        {resourceHasLang(resource, "en") ? <span>EN</span> : null}
                        {resourceHasLang(resource, "es") ? <span>ES</span> : null}
                        {resourceHasVariant(resource, "en", "color") || resourceHasVariant(resource, "es", "color") ? (
                          <span>Color</span>
                        ) : null}
                        {resourceHasVariant(resource, "en", "bw") || resourceHasVariant(resource, "es", "bw") ? (
                          <span>B&W</span>
                        ) : null}
                      </div>
                    </div>
                    <div className={styles.rowActions}>
                      {resource.status === "published" ? (
                        <button type="button" onClick={() => void setStatus(resource, "draft")}>
                          {t.draft}
                        </button>
                      ) : (
                        <button type="button" onClick={() => void setStatus(resource, "published")}>
                          {t.publish}
                        </button>
                      )}
                      <button type="button" onClick={() => setEditing(resource)}>
                        {t.edit}
                      </button>
                      <button type="button" className={styles.danger} onClick={() => void deleteResource(resource)}>
                        {t.remove}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <footer className={styles.footer}>{t.footer}</footer>

      {editing ? (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="edit-title">
          <form className={styles.modalCard} onSubmit={saveEdit}>
            <h2 id="edit-title">{t.editTitle}</h2>
            <label>
              {t.titleEn}
              <input
                value={editing.title_en}
                onChange={(event) => setEditing({ ...editing, title_en: event.target.value })}
                required
              />
            </label>
            <label>
              {t.titleEs}
              <input
                value={editing.title_es || ""}
                onChange={(event) => setEditing({ ...editing, title_es: event.target.value })}
              />
            </label>
            <label>
              {t.category}
              <select
                value={editing.category}
                onChange={(event) =>
                  setEditing({
                    ...editing,
                    category: isResourceCategory(event.target.value) ? event.target.value : editing.category,
                  })
                }
              >
                {RESOURCE_CATEGORIES.map((id) => (
                  <option key={id} value={id}>
                    {RESOURCE_CATEGORY_LABELS[id][lang]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t.descEn}
              <textarea
                value={editing.description_en || ""}
                onChange={(event) => setEditing({ ...editing, description_en: event.target.value })}
              />
            </label>
            <label>
              {t.status}
              <select
                value={editing.status}
                onChange={(event) =>
                  setEditing({
                    ...editing,
                    status: isResourceStatus(event.target.value) ? event.target.value : editing.status,
                  })
                }
              >
                <option value="draft">draft</option>
                <option value="published">published</option>
                <option value="archived">archived</option>
              </select>
            </label>
            <div className={styles.actions}>
              <button type="submit" className={styles.primary}>
                {t.save}
              </button>
              <button type="button" className={styles.ghost} onClick={() => setEditing(null)}>
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
