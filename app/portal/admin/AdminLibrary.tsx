"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import MemberLibrary from "../../../components/MemberLibrary";
import PortalNav from "../../../components/PortalNav";
import ResourceCard from "../../../components/ResourceCard";
import { renderPdfPages, readImageFile } from "../../../lib/pdfPreview";
import {
  MAX_PDF_BYTES,
  MAX_PREVIEW_BYTES,
  PDF_BUCKET,
  PREVIEW_BUCKET,
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_ACCENTS,
  RESOURCE_CATEGORY_LABELS,
  RESOURCE_SLOTS,
  RESOURCE_TYPE_LABELS,
  RESOURCE_TYPES,
  asResourceRecord,
  isResourceCategory,
  isResourceType,
  pdfColumn,
  pdfStoragePath,
  extraPreviewStoragePath,
  parsePreviewFileName,
  previewColumn,
  resourcePreviewUrl,
  previewStoragePath,
  resourceHasLang,
  resourceHasVariant,
  resourcePdfPaths,
  resourcePreviewPaths,
  resourceTypeLabel,
  slugifyResource,
  titleFromResourceSlug,
  type ResourceCategory,
  type ResourceRecord,
  type ResourceSlot,
  type ResourceStatus,
} from "../../../lib/resources";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { usePortalUser } from "../../../lib/usePortalUser";
import { useSiteLang } from "../../../lib/useSiteLang";

function pingPublishedPrintable(slug: string, category: string) {
  void (async () => {
    try {
      const supabase = getSupabaseBrowser();
      const session = supabase ? (await supabase.auth.getSession()).data.session : null;
      await fetch("/api/portal/admin/indexnow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
        },
        body: JSON.stringify({ slug, category }),
      });
    } catch {
      // IndexNow must never block or fail an admin save.
    }
  })();
}
import BusyLabel from "../../../components/BusyLabel";
import {
  isCoverFilename,
  isDetailsFilename,
  isPdfFilename,
  isZipFilename,
  parseDroppedPackage,
  parseZipPackage,
  mimeFromFilename,
  prefixFromFilename,
  previewSourceForSlot,
  resourceTypeFromFilename,
  slotFromFilename,
  type ParsedPackage,
} from "../../../lib/zipPackage";
import styles from "./admin.module.css";

type TabId = "manage" | "preview";

type ExtraPreviewState = {
  page: number;
  blob: Blob | null;
  url: string;
  ext: "webp" | "png" | "jpg";
};

type SlotState = {
  pdf: File | null;
  previewBlob: Blob | null;
  previewUrl: string;
  previewExt: "webp" | "png" | "jpg";
  extraPages: ExtraPreviewState[];
  pageCount: number;
  status: "empty" | "ready" | "preview" | "error";
  message: string;
  coverOverride: boolean;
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
  "en-color": { en: "EN Color", es: "EN Color" },
  "en-bw": { en: "EN B&W", es: "EN B/N" },
  "es-color": { en: "ES Color", es: "ES Color" },
  "es-bw": { en: "ES B&W", es: "ES B/N" },
};

const FILE_ACCEPT =
  ".zip,.pdf,.png,.jpg,.jpeg,.webp,.json,application/zip,application/pdf,image/png,image/jpeg,image/webp,application/json";

const COPY = {
  en: {
    kicker: "Admin",
    title: "Admin Upload & Preview",
    lead: "Drop a zip package or PDF files. We’ll match the slots, fill in the details, and show the member card before you save.",
    manage: "Upload & Manage",
    preview: "Member Library Preview",
    drop: "Drop a .zip package or PDF files here",
    dropHint: "e.g. prayers_the-hail-mary_en_color.pdf, optional …-en-color-ref.pdf or …-en-color-wks.pdf, or a .zip package",
    browse: "Choose files",
    manual: "Or enter manually",
    addMore: "Drop more files to add or replace slots",
    slug: "Slug",
    category: "Category",
    titleEn: "Title (EN)",
    titleEs: "Title (ES)",
    descEn: "Description (EN)",
    descEs: "Description (ES)",
    grade: "Grade range",
    type: "Resource type",
    sort: "Sort order",
    saveDraft: "Save Draft",
    savePublish: "Save & Publish",
    saving: "Saving…",
    reset: "Clear",
    empty: "Empty",
    ready: "PDF ready",
    previewReady: "Preview ready",
    generating: "Generating previews…",
    regenerate: "Regenerate previews from PDFs",
    regenerating: "Regenerating previews from PDFs…",
    reading: "Reading files…",
    uploading: "Uploading PDFs…",
    savingRow: "Saving resource…",
    publishing: "Publishing…",
    drafting: "Saving…",
    deleting: "Deleting…",
    override: "Override cover",
    choosePdf: "Choose PDF",
    more: "More details (optional)",
    listTitle: "Uploaded resources",
    publish: "Publish",
    draft: "Set to Draft",
    edit: "Edit",
    remove: "Delete",
    confirmDelete: "Delete this resource and its stored files?",
    saved: "Resource saved as a draft until you publish it.",
    published: "Resource saved and published.",
    updated: "Resource updated.",
    deleted: "Resource deleted.",
    needPdf: "Add at least one PDF before saving.",
    needTitle: "Add an English title and slug.",
    tooBig: "Each PDF must be 25MB or smaller, and each preview 5MB or smaller.",
    failed: "Something went quiet on our side. Please try again.",
    loading: "Loading resources…",
    none: "No resources uploaded yet.",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale",
    unmatched: "Those files didn’t match a language and Color or B&W slot. Try names like prayers_the-hail-mary_en_color.pdf, or add -ref / -wks such as hail-mary-en-color-ref.pdf.",
    detailsLoaded: "Loaded details from details.json",
    metaLoaded: "Loaded details from meta.json",
    detailsUnreadable: "We couldn’t read details.json in this package. The files were still imported — please fill in the details yourself.",
    metaUnreadable: "We couldn’t read meta.json in this package. The files were still imported — please fill in the details yourself.",
  },
  es: {
    kicker: "Administración",
    title: "Carga y vista previa",
    lead: "Suelta un paquete zip o archivos PDF. Identificamos las casillas, completamos los datos y mostramos la tarjeta antes de guardar.",
    manage: "Cargar y administrar",
    preview: "Vista de la biblioteca",
    drop: "Suelta aquí un paquete .zip o archivos PDF",
    dropHint: "p. ej. prayers_the-hail-mary_en_color.pdf, opcional …-en-color-ref.pdf o …-en-color-wks.pdf, o un paquete .zip",
    browse: "Elegir archivos",
    manual: "O ingresar manualmente",
    addMore: "Suelta más archivos para agregar o reemplazar casillas",
    slug: "Slug",
    category: "Categoría",
    titleEn: "Título (EN)",
    titleEs: "Título (ES)",
    descEn: "Descripción (EN)",
    descEs: "Descripción (ES)",
    grade: "Rango de grados",
    type: "Tipo de recurso",
    sort: "Orden",
    saveDraft: "Guardar borrador",
    savePublish: "Guardar y publicar",
    saving: "Guardando…",
    reset: "Limpiar",
    empty: "Vacío",
    ready: "PDF listo",
    previewReady: "Vista lista",
    generating: "Generando vistas previas…",
    regenerate: "Regenerar vistas desde los PDFs",
    regenerating: "Regenerando vistas desde los PDFs…",
    reading: "Leyendo archivos…",
    uploading: "Subiendo PDFs…",
    savingRow: "Guardando el recurso…",
    publishing: "Publicando…",
    drafting: "Guardando…",
    deleting: "Eliminando…",
    override: "Cambiar portada",
    choosePdf: "Elegir PDF",
    more: "Más detalles (opcional)",
    listTitle: "Recursos cargados",
    publish: "Publicar",
    draft: "Pasar a borrador",
    edit: "Editar",
    remove: "Eliminar",
    confirmDelete: "¿Eliminar este recurso y sus archivos guardados?",
    saved: "El recurso quedó guardado como borrador hasta que lo publiques.",
    published: "El recurso quedó guardado y publicado.",
    updated: "Recurso actualizado.",
    deleted: "Recurso eliminado.",
    needPdf: "Agrega al menos un PDF antes de guardar.",
    needTitle: "Agrega un título en inglés y un slug.",
    tooBig: "Cada PDF debe pesar 25MB o menos, y cada vista previa 5MB o menos.",
    failed: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    loading: "Cargando recursos…",
    none: "Todavía no hay recursos cargados.",
    footer: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa",
    unmatched: "Esos archivos no coinciden con un idioma y Color o B/N. Prueba nombres como prayers_the-hail-mary_en_color.pdf, o agrega -ref / -wks como hail-mary-en-color-ref.pdf.",
    detailsLoaded: "Se cargaron los datos de details.json",
    metaLoaded: "Se cargaron los datos de meta.json",
    detailsUnreadable: "No pudimos leer details.json en este paquete. Los archivos sí se importaron; completa los datos tú mismo.",
    metaUnreadable: "No pudimos leer meta.json en este paquete. Los archivos sí se importaron; completa los datos tú mismo.",
  },
} as const;

function emptySlot(): SlotState {
  return {
    pdf: null,
    previewBlob: null,
    previewUrl: "",
    previewExt: "webp",
    extraPages: [],
    pageCount: 1,
    status: "empty",
    message: "",
    coverOverride: false,
  };
}

function blankSlots(): Record<ResourceSlot, SlotState> {
  return {
    "en-color": emptySlot(),
    "en-bw": emptySlot(),
    "es-color": emptySlot(),
    "es-bw": emptySlot(),
  };
}

function revokeExtraPages(pages: ExtraPreviewState[]) {
  for (const page of pages) {
    if (page.url.startsWith("blob:")) URL.revokeObjectURL(page.url);
  }
}

function revokeSlots(slots: Record<ResourceSlot, SlotState>) {
  for (const slot of RESOURCE_SLOTS) {
    if (slots[slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(slots[slot].previewUrl);
    revokeExtraPages(slots[slot].extraPages);
  }
}

function extraPagesFromRendered(
  pages: Array<{ blob: Blob; ext: "webp" | "png"; previewUrl: string }>,
  startPage: number,
): ExtraPreviewState[] {
  return pages.slice(startPage - 1).map((page, index) => ({
    page: startPage + index,
    blob: page.blob,
    url: page.previewUrl,
    ext: page.ext,
  }));
}

function slotsFromResource(resource: ResourceRecord): Record<ResourceSlot, SlotState> {
  const next = blankSlots();
  for (const slot of RESOURCE_SLOTS) {
    const previewUrl = resourcePreviewUrl(resource, resource[previewColumn(slot)]);
    const hasPdf = Boolean(resource[pdfColumn(slot)]);
    if (!previewUrl && !hasPdf) continue;
    next[slot] = {
      pdf: null,
      previewBlob: null,
      previewUrl,
      previewExt: "webp",
      extraPages: [],
      pageCount: 1,
      status: previewUrl ? "preview" : "ready",
      message: "",
      coverOverride: false,
    };
  }
  return next;
}

function formFromResource(resource: ResourceRecord): FormState {
  return {
    slug: resource.slug,
    category: resource.category,
    title_en: resource.title_en,
    title_es: resource.title_es || "",
    description_en: resource.description_en || "",
    description_es: resource.description_es || "",
    grade_range: resource.grade_range || "",
    resource_type: resource.resource_type || "worksheet",
    status: resource.status,
    sort_order: String(resource.sort_order || 0),
  };
}

export default function AdminLibrary({ embedded = false }: { embedded?: boolean }) {
  const lang = useSiteLang();
  const t = COPY[lang];
  const { user } = usePortalUser();
  const [tab, setTab] = useState<TabId>("manage");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [slots, setSlots] = useState<Record<ResourceSlot, SlotState>>(EMPTY_SLOTS);
  const [resources, setResources] = useState<ResourceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [rowBusy, setRowBusy] = useState<{ id: string; action: "publish" | "draft" | "delete" } | null>(null);
  const [progress, setProgress] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<ResourceRecord | null>(null);
  const [reviewing, setReviewing] = useState(false);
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

  const slotFilled = useCallback(
    (slot: ResourceSlot) => Boolean(slots[slot].pdf || editing?.[pdfColumn(slot)]),
    [editing, slots],
  );

  const filledSlots = useMemo(() => RESOURCE_SLOTS.filter((slot) => slotFilled(slot)), [slotFilled]);

  const previewResource = useMemo<ResourceRecord>(() => {
    const record: ResourceRecord = {
      id: editing?.id || "draft-preview",
      slug: form.slug || "preview",
      category: form.category,
      title_en: form.title_en || "Untitled",
      title_es: form.title_es.trim() || null,
      description_en: form.description_en.trim() || null,
      description_es: form.description_es.trim() || null,
      grade_range: form.grade_range.trim() || null,
      resource_type: form.resource_type.trim() || "worksheet",
      en_color_pdf_path: null,
      en_bw_pdf_path: null,
      es_color_pdf_path: null,
      es_bw_pdf_path: null,
      en_color_preview_path: null,
      en_bw_preview_path: null,
      es_color_preview_path: null,
      es_bw_preview_path: null,
      status: form.status,
      sort_order: Number.parseInt(form.sort_order, 10) || 0,
      created_by: editing?.created_by || null,
      created_at: editing?.created_at || null,
      updated_at: editing?.updated_at || null,
    };
    for (const slot of RESOURCE_SLOTS) {
      if (slotFilled(slot)) record[pdfColumn(slot)] = slots[slot].pdf?.name || editing?.[pdfColumn(slot)] || "preview";
      record[previewColumn(slot)] = slots[slot].previewUrl || editing?.[previewColumn(slot)] || null;
    }
    return record;
  }, [editing, form, slotFilled, slots]);

  async function previewForSlot(pdf: File | null, cover: File | null) {
    let extraPages: ExtraPreviewState[] = [];
    let pageCount = 1;
    if (pdf) {
      try {
        const rendered = await renderPdfPages(pdf);
        pageCount = rendered.pageCount;
        extraPages = extraPagesFromRendered(rendered.pages, cover ? 1 : 2);
        if (!cover) {
          const first = rendered.pages[0];
          return {
            previewBlob: first.blob,
            previewUrl: first.previewUrl,
            previewExt: first.ext,
            extraPages,
            pageCount,
            status: "preview" as const,
            coverOverride: false,
          };
        }
      } catch {
        if (!cover) {
          return {
            previewBlob: null,
            previewUrl: "",
            previewExt: "webp" as const,
            extraPages: [],
            pageCount: 1,
            status: "ready" as const,
            coverOverride: false,
          };
        }
      }
    }
    if (cover) {
      if (cover.size > MAX_PREVIEW_BYTES) throw new Error("too_big");
      const typed = cover.type ? cover : new File([cover], cover.name, { type: mimeFromFilename(cover.name) });
      const preview = await readImageFile(typed);
      return {
        previewBlob: preview.blob,
        previewUrl: preview.previewUrl,
        previewExt: preview.ext,
        extraPages,
        pageCount,
        status: "preview" as const,
        coverOverride: true,
      };
    }
    return {
      previewBlob: null,
      previewUrl: "",
      previewExt: "webp" as const,
      extraPages: [],
      pageCount: 1,
      status: "empty" as const,
      coverOverride: false,
    };
  }

  async function applyPackage(parsed: ParsedPackage, replaceForm: boolean) {
    setError("");
    setNotice("");
    setProgress(t.generating);

    const next = replaceForm && !editing ? blankSlots() : { ...slots };
    if (replaceForm && !editing) revokeSlots(slots);

    const incoming = new Map(parsed.files.map((item) => [item.slot, item.file]));
    const slotsToRefresh = new Set<ResourceSlot>([
      ...parsed.files.map((item) => item.slot),
      ...RESOURCE_SLOTS.filter((slot) => {
        const hasPdf = incoming.has(slot) || Boolean(next[slot].pdf) || Boolean(editing?.[pdfColumn(slot)]);
        return previewSourceForSlot(slot, parsed.covers, hasPdf).kind !== "none";
      }),
    ]);

    for (const slot of Array.from(slotsToRefresh)) {
      const pdf = incoming.get(slot) || next[slot].pdf;
      if (pdf && pdf.size > MAX_PDF_BYTES) {
        setError(t.tooBig);
        setProgress("");
        return;
      }
      const hasPdf = Boolean(pdf || editing?.[pdfColumn(slot)]);
      const source = previewSourceForSlot(slot, parsed.covers, hasPdf);
      const cover = source.kind === "cover" ? source.cover : null;
      if (!pdf && !cover && !editing?.[pdfColumn(slot)]) continue;
      if (next[slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(next[slot].previewUrl);
      revokeExtraPages(next[slot].extraPages);
      try {
        const preview = await previewForSlot(pdf, cover?.file || null);
        const packagedExtras = parsed.extraPreviews.filter((item) => item.slot === slot);
        let extraPages = preview.extraPages;
        if (packagedExtras.length) {
          revokeExtraPages(extraPages);
          extraPages = [];
          for (const extra of packagedExtras) {
            const typed = extra.file.type
              ? extra.file
              : new File([extra.file], extra.file.name, { type: mimeFromFilename(extra.file.name) });
            const image = await readImageFile(typed);
            extraPages.push({ page: extra.page, blob: image.blob, url: image.previewUrl, ext: image.ext });
          }
        }
        next[slot] = {
          pdf: pdf || next[slot].pdf,
          previewBlob: preview.previewBlob,
          previewUrl: preview.previewUrl || next[slot].previewUrl,
          previewExt: preview.previewExt,
          extraPages,
          pageCount: Math.max(preview.pageCount, ...extraPages.map((item) => item.page), 1),
          status: preview.status === "empty" ? next[slot].status : preview.status,
          message: "",
          coverOverride: preview.coverOverride,
        };
      } catch (caught) {
        setError(caught instanceof Error && caught.message === "too_big" ? t.tooBig : t.failed);
        setProgress("");
        return;
      }
    }

    setSlots(next);
    setForm((current) => {
      const keepExistingSlug = Boolean(editing) || !replaceForm;
      const slug = keepExistingSlug ? current.slug || parsed.slug : parsed.slug || current.slug;
      if (parsed.detailsLoaded && parsed.details) {
        return {
          ...current,
          slug,
          title_en: parsed.details.titleEn
            || (replaceForm && !editing ? parsed.titleEn || current.title_en : current.title_en || parsed.titleEn),
          title_es: parsed.details.titleEs || current.title_es,
          description_en: parsed.details.descriptionEn || current.description_en,
          description_es: parsed.details.descriptionEs || current.description_es,
          grade_range: parsed.details.gradeRange || current.grade_range,
          category: parsed.details.category || parsed.category || current.category || "prayers",
          resource_type: parsed.details.resourceType || parsed.resourceType || current.resource_type,
        };
      }
      return {
        ...current,
        slug: replaceForm && !editing ? parsed.slug || current.slug : current.slug || parsed.slug,
        title_en: replaceForm && !editing ? parsed.titleEn || current.title_en : current.title_en || parsed.titleEn,
        category: parsed.category || current.category || "prayers",
        resource_type: parsed.resourceType || current.resource_type,
      };
    });
    setReviewing(true);
    setProgress("");
    if (parsed.detailsUnreadable) {
      setNotice(parsed.detailsFile === "meta.json" ? t.metaUnreadable : t.detailsUnreadable);
    } else if (parsed.detailsLoaded) {
      setNotice(parsed.detailsFile === "meta.json" ? t.metaLoaded : t.detailsLoaded);
    }
  }

  async function handleIncoming(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    const zip = files.find((file) => isZipFilename(file.name) || file.type === "application/zip");
    const replaceForm = !reviewing;
    setError("");
    setNotice("");
    setProgress(t.reading);
    if (zip) {
      try {
        const parsed = await parseZipPackage(zip);
        if (!parsed.files.length && !parsed.covers.length) {
          setError(t.unmatched);
          setProgress("");
          return;
        }
        await applyPackage(parsed, replaceForm);
      } catch {
        setError(t.failed);
        setProgress("");
      }
      return;
    }

    const usable = files.filter(
      (file) =>
        isPdfFilename(file.name) ||
        file.type === "application/pdf" ||
        isCoverFilename(file.name) ||
        file.type.startsWith("image/") ||
        isDetailsFilename(file.name),
    );
    const parsed = await parseDroppedPackage(usable);
    if (parsed.files.length || parsed.covers.length) {
      await applyPackage(parsed, replaceForm);
      return;
    }

    const firstPdf = usable.find((file) => isPdfFilename(file.name) || file.type === "application/pdf");
    if (firstPdf) {
      const slot = slotFromFilename(firstPdf.name) || "en-color";
      const slug = prefixFromFilename(firstPdf.name) || slugifyResource(firstPdf.name.replace(/\.pdf$/i, ""));
      await applyPackage(
        {
          ...parsed,
          slug: parsed.slug || slug,
          titleEn: parsed.titleEn || (slug ? titleFromResourceSlug(slug) : ""),
          category: parsed.category,
          resourceType: parsed.resourceType || resourceTypeFromFilename(firstPdf.name),
          files: [{ slot, file: firstPdf, sourceName: firstPdf.name }],
          covers: [],
          extraPreviews: [],
        },
        replaceForm,
      );
      return;
    }

    if (usable.length) setError(t.unmatched);
    setProgress("");
  }

  async function chooseSlotPdf(slot: ResourceSlot, file: File | undefined) {
    if (!file) return;
    const slug = form.slug || prefixFromFilename(file.name);
    await applyPackage(
      {
        slug,
        titleEn: slug ? titleFromResourceSlug(slug) : "",
        category: null,
        resourceType: resourceTypeFromFilename(file.name),
        files: [{ slot, file, sourceName: file.name }],
        covers: [],
        extraPreviews: [],
      },
      false,
    );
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
            status: current[slot].pdf || editing?.[pdfColumn(slot)] ? "preview" : current[slot].status,
            coverOverride: true,
          },
        };
      });
      setReviewing(true);
    } catch {
      setError(t.failed);
    }
  }

  function resetForm() {
    revokeSlots(slots);
    setSlots(blankSlots());
    setForm(EMPTY_FORM);
    setEditing(null);
    setReviewing(false);
    setProgress("");
  }

  function startManual() {
    setError("");
    setNotice("");
    setReviewing(true);
  }

  async function pdfFileForSlot(slot: ResourceSlot) {
    if (slots[slot].pdf) return slots[slot].pdf;
    const storedPath = editing?.[pdfColumn(slot)];
    if (!storedPath) return null;
    const supabase = getSupabaseBrowser();
    if (!supabase) return null;
    const downloaded = await supabase.storage.from(PDF_BUCKET).download(storedPath);
    if (downloaded.error || !downloaded.data) return null;
    return new File([downloaded.data], `${form.slug || "resource"}-${slot}.pdf`, { type: "application/pdf" });
  }

  async function regeneratePreviewsFromPdfs() {
    setError("");
    setNotice("");
    setProgress(t.regenerating);
    const next = { ...slots };
    try {
      let regenerated = 0;
      for (const slot of RESOURCE_SLOTS) {
        if (!slotFilled(slot)) continue;
        const pdf = await pdfFileForSlot(slot);
        if (!pdf) {
          setError(t.failed);
          setProgress("");
          return;
        }
        if (pdf.size > MAX_PDF_BYTES) {
          setError(t.tooBig);
          setProgress("");
          return;
        }
        const rendered = await renderPdfPages(pdf);
        if (next[slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(next[slot].previewUrl);
        revokeExtraPages(next[slot].extraPages);
        const first = rendered.pages[0];
        next[slot] = {
          ...next[slot],
          pdf: next[slot].pdf || pdf,
          previewBlob: first.blob,
          previewUrl: first.previewUrl,
          previewExt: first.ext,
          extraPages: extraPagesFromRendered(rendered.pages, 2),
          pageCount: rendered.pageCount,
          status: "preview",
          message: "",
          coverOverride: false,
        };
        regenerated += 1;
      }
      if (!regenerated) {
        setError(t.needPdf);
        setProgress("");
        return;
      }
      setSlots(next);
    } catch {
      setError(t.failed);
    } finally {
      setProgress("");
    }
  }

  async function loadStoredExtraPages(resource: ResourceRecord, next: Record<ResourceSlot, SlotState>) {
    const supabase = getSupabaseBrowser();
    if (!supabase) return next;
    const listed = await supabase.storage.from(PREVIEW_BUCKET).list(resource.slug, { limit: 100 });
    if (listed.error || !listed.data) return next;
    for (const file of listed.data) {
      const parsed = parsePreviewFileName(file.name);
      if (!parsed?.extra) continue;
      const ext = file.name.toLowerCase().endsWith(".png")
        ? "png"
        : file.name.toLowerCase().endsWith(".jpg") || file.name.toLowerCase().endsWith(".jpeg")
          ? "jpg"
          : "webp";
      const url = resourcePreviewUrl(resource, `${resource.slug}/${file.name}`);
      if (!url) continue;
      next[parsed.slot] = {
        ...next[parsed.slot],
        extraPages: [...next[parsed.slot].extraPages.filter((page) => page.page !== parsed.page), { page: parsed.page, blob: null, url, ext }],
        pageCount: Math.max(next[parsed.slot].pageCount, parsed.page),
      };
    }
    for (const slot of RESOURCE_SLOTS) {
      next[slot] = {
        ...next[slot],
        extraPages: [...next[slot].extraPages].sort((a, b) => a.page - b.page),
      };
    }
    return next;
  }

  function startEdit(resource: ResourceRecord) {
    revokeSlots(slots);
    setEditing(resource);
    setForm(formFromResource(resource));
    const next = slotsFromResource(resource);
    setSlots(next);
    setReviewing(true);
    setError("");
    setNotice("");
    setTab("manage");
    window.scrollTo({ top: 0, behavior: "smooth" });
    void loadStoredExtraPages(resource, { ...next }).then((loaded) => {
      setSlots(loaded);
    });
  }

  async function saveResource(status: ResourceStatus) {
    const supabase = getSupabaseBrowser();
    const slug = slugifyResource(form.slug) || slugifyResource(form.title_en);
    if (!supabase || !user) {
      setError(t.failed);
      return;
    }
    if (!slug || !form.title_en.trim()) {
      setError(t.needTitle);
      return;
    }
    if (!filledSlots.length) {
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
        const pdfFile = prepared[slot].pdf || (await pdfFileForSlot(slot));
        if (pdfFile) {
          const rendered = await renderPdfPages(pdfFile);
          const keepCover = prepared[slot].coverOverride && Boolean(prepared[slot].previewBlob || prepared[slot].previewUrl);
          if (!keepCover) {
            if (prepared[slot].previewUrl.startsWith("blob:")) URL.revokeObjectURL(prepared[slot].previewUrl);
            const first = rendered.pages[0];
            revokeExtraPages(prepared[slot].extraPages);
            prepared[slot] = {
              ...prepared[slot],
              pdf: prepared[slot].pdf || pdfFile,
              previewBlob: first.blob,
              previewUrl: first.previewUrl,
              previewExt: first.ext,
              extraPages: extraPagesFromRendered(rendered.pages, 2),
              pageCount: rendered.pageCount,
              status: "preview",
              coverOverride: false,
            };
          } else {
            revokeExtraPages(prepared[slot].extraPages.filter((page) => page.blob));
            prepared[slot] = {
              ...prepared[slot],
              pdf: prepared[slot].pdf || pdfFile,
              extraPages: extraPagesFromRendered(rendered.pages, 1),
              pageCount: rendered.pageCount,
            };
          }
        }
        if (prepared[slot].previewBlob && prepared[slot].previewBlob!.size > MAX_PREVIEW_BYTES) {
          throw new Error("too_big");
        }
        if (prepared[slot].extraPages.some((page) => page.blob && page.blob.size > MAX_PREVIEW_BYTES)) {
          throw new Error("too_big");
        }
      }
      setSlots(prepared);

      setProgress(t.uploading);
      const paths: Record<string, string | null> = {};
      if (editing) {
        for (const slot of RESOURCE_SLOTS) {
          paths[pdfColumn(slot)] = editing[pdfColumn(slot)];
          paths[previewColumn(slot)] = editing[previewColumn(slot)];
        }
      }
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
        const keepPages = new Set(prepared[slot].extraPages.map((page) => page.page));
        for (const extra of prepared[slot].extraPages) {
          if (!extra.blob) continue;
          const extraPath = extraPreviewStoragePath(slug, slot, extra.page, extra.ext);
          const uploaded = await supabase.storage.from(PREVIEW_BUCKET).upload(extraPath, extra.blob, {
            upsert: true,
            contentType: extra.ext === "png" ? "image/png" : extra.ext === "jpg" ? "image/jpeg" : "image/webp",
          });
          if (uploaded.error) throw uploaded.error;
        }
        const listed = await supabase.storage.from(PREVIEW_BUCKET).list(slug, { limit: 100 });
        const stale = (listed.data || [])
          .map((file) => file.name)
          .filter((name) => {
            const parsed = parsePreviewFileName(name);
            return Boolean(parsed?.extra && parsed.slot === slot && !keepPages.has(parsed.page));
          })
          .map((name) => `${slug}/${name}`);
        if (stale.length) await supabase.storage.from(PREVIEW_BUCKET).remove(stale);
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
        status,
        sort_order: Number.parseInt(form.sort_order, 10) || 0,
        created_by: editing?.created_by || user.id,
        ...paths,
      };
      const saved = editing
        ? await supabase.from("resources").update(row).eq("id", editing.id)
        : await supabase.from("resources").upsert(row, { onConflict: "slug" });
      if (saved.error) throw saved.error;
      if (status === "published") pingPublishedPrintable(slug, form.category);
      setNotice(editing ? t.updated : status === "published" ? t.published : t.saved);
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
    if (rowBusy) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    setRowBusy({ id: resource.id, action: status === "published" ? "publish" : "draft" });
    setError("");
    const { error: updateError } = await supabase.from("resources").update({ status }).eq("id", resource.id);
    if (updateError) {
      setError(t.failed);
      setRowBusy(null);
      return;
    }
    if (status === "published") pingPublishedPrintable(resource.slug, resource.category);
    await loadResources();
    setRowBusy(null);
  }

  async function deleteResource(resource: ResourceRecord) {
    if (rowBusy) return;
    if (!window.confirm(t.confirmDelete)) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    setRowBusy({ id: resource.id, action: "delete" });
    setError("");
    const pdfs = resourcePdfPaths(resource);
    const previews = resourcePreviewPaths(resource);
    const listed = await supabase.storage.from(PREVIEW_BUCKET).list(resource.slug, { limit: 100 });
    const extraPreviews = (listed.data || []).map((file) => `${resource.slug}/${file.name}`);
    if (pdfs.length) await supabase.storage.from(PDF_BUCKET).remove(pdfs);
    const previewPaths = Array.from(new Set([...previews, ...extraPreviews]));
    if (previewPaths.length) await supabase.storage.from(PREVIEW_BUCKET).remove(previewPaths);
    const { error: deleteError } = await supabase.from("resources").delete().eq("id", resource.id);
    if (deleteError) {
      setError(t.failed);
      setRowBusy(null);
      return;
    }
    if (editing?.id === resource.id) resetForm();
    setNotice(t.deleted);
    await loadResources();
    setRowBusy(null);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void saveResource("draft");
  }

  const dropZone = (compact: boolean) => (
    <label
      className={`${compact ? styles.dropCompact : styles.drop} ${dragOver ? styles.dropOn : ""}`}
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
      <strong>{compact ? t.addMore : t.drop}</strong>
      {compact ? null : <span>{t.dropHint}</span>}
      <input
        type="file"
        accept={FILE_ACCEPT}
        multiple
        onChange={(event) => {
          if (event.target.files) void handleIncoming(event.target.files);
          event.target.value = "";
        }}
      />
      <em>{t.browse}</em>
    </label>
  );

  const body = (
      <div className={embedded ? styles.embedded : styles.main}>
        {embedded ? null : (
        <section className={styles.hero}>
          <p className={styles.kicker}>{t.kicker}</p>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </section>
        )}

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
            <form className={styles.panel} onSubmit={onSubmit} aria-busy={busy || Boolean(progress)}>
              {reviewing ? dropZone(true) : dropZone(false)}

              {!reviewing ? (
                <p className={styles.manualWrap}>
                  <button type="button" className={styles.manual} onClick={startManual}>
                    {t.manual}
                  </button>
                </p>
              ) : (
                <div className={styles.review}>
                  <div className={styles.previewCol}>
                    <ResourceCard resource={previewResource} lang={lang} showDraftBadge />
                  </div>
                  <div className={styles.fields}>
                    <div className={styles.statusPills} aria-label={lang === "es" ? "Archivos" : "Matched files"}>
                      {RESOURCE_SLOTS.map((slot) => (
                        <span key={slot} className={slotFilled(slot) ? styles.pillOn : styles.pillOff}>
                          {SLOT_LABELS[slot][lang]}
                          {slotFilled(slot) ? " ✓" : ""}
                        </span>
                      ))}
                    </div>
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
                      />
                    </label>
                    <label>
                      {t.titleEs}
                      <input
                        value={form.title_es}
                        onChange={(event) => setForm((current) => ({ ...current, title_es: event.target.value }))}
                      />
                    </label>
                    <div className={styles.actions}>
                      <button type="button" className={styles.primary} disabled={busy} aria-busy={busy} onClick={() => void saveResource("draft")}>
                        {busy ? <BusyLabel label={t.saving} /> : t.saveDraft}
                      </button>
                      <button
                        type="button"
                        className={styles.secondary}
                        disabled={busy}
                        aria-busy={busy}
                        onClick={() => void saveResource("published")}
                      >
                        {busy ? <BusyLabel label={t.saving} /> : t.savePublish}
                      </button>
                      <button
                        type="button"
                        className={styles.secondary}
                        disabled={busy || Boolean(progress) || !filledSlots.length}
                        onClick={() => void regeneratePreviewsFromPdfs()}
                      >
                        {t.regenerate}
                      </button>
                      <button type="button" className={styles.ghost} onClick={resetForm} disabled={busy}>
                        {t.reset}
                      </button>
                    </div>

                    <details className={styles.more}>
                      <summary>{t.more}</summary>
                      <div className={styles.moreGrid}>
                        <label>
                          {t.slug}
                          <input
                            value={form.slug}
                            onChange={(event) => setForm((current) => ({ ...current, slug: slugifyResource(event.target.value) }))}
                          />
                        </label>
                        <label>
                          {t.grade}
                          <input
                            value={form.grade_range}
                            onChange={(event) => setForm((current) => ({ ...current, grade_range: event.target.value }))}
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
                          {t.type}
                          <select
                            value={form.resource_type || "worksheet"}
                            onChange={(event) => setForm((current) => ({ ...current, resource_type: event.target.value }))}
                          >
                            {RESOURCE_TYPES.map((id) => (
                              <option key={id} value={id}>
                                {RESOURCE_TYPE_LABELS[id][lang]}
                              </option>
                            ))}
                            {form.resource_type && !isResourceType(form.resource_type) ? (
                              <option value={form.resource_type}>{resourceTypeLabel(form.resource_type, lang)}</option>
                            ) : null}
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
                                  : slots[slot].status === "ready" || slotFilled(slot)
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
                                accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
                                onChange={(event) => {
                                  void overrideCover(slot, event.target.files?.[0]);
                                  event.target.value = "";
                                }}
                              />
                            </label>
                          </article>
                        ))}
                      </div>
                    </details>
                  </div>
                </div>
              )}

              {progress ? <p className={styles.progress}>{progress}</p> : null}
              {notice ? <p className={styles.notice}>{notice}</p> : null}
              {error ? <p className={styles.error}>{error}</p> : null}
            </form>

            <section className={styles.list}>
              <h2>{t.listTitle}</h2>
              {loading ? (
                <p role="status" aria-busy="true">
                  {t.loading}
                </p>
              ) : null}
              {!loading && resources.length === 0 ? <p>{t.none}</p> : null}
              <div className={styles.rows}>
                {resources.map((resource) => (
                  <article key={resource.id} className={styles.row}>
                    <div className={styles.thumb}>
                      {resourcePreviewUrl(resource, resource.en_color_preview_path || resource.en_bw_preview_path) ? (
                        <img
                          src={resourcePreviewUrl(resource, resource.en_color_preview_path || resource.en_bw_preview_path)}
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
                        <button
                          type="button"
                          disabled={Boolean(rowBusy)}
                          aria-busy={rowBusy?.id === resource.id && rowBusy.action === "draft"}
                          onClick={() => void setStatus(resource, "draft")}
                        >
                          {rowBusy?.id === resource.id && rowBusy.action === "draft" ? t.drafting : t.draft}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={Boolean(rowBusy)}
                          aria-busy={rowBusy?.id === resource.id && rowBusy.action === "publish"}
                          onClick={() => void setStatus(resource, "published")}
                        >
                          {rowBusy?.id === resource.id && rowBusy.action === "publish" ? t.publishing : t.publish}
                        </button>
                      )}
                      <button type="button" disabled={Boolean(rowBusy)} onClick={() => startEdit(resource)}>
                        {t.edit}
                      </button>
                      <button
                        type="button"
                        className={styles.danger}
                        disabled={Boolean(rowBusy)}
                        aria-busy={rowBusy?.id === resource.id && rowBusy.action === "delete"}
                        onClick={() => void deleteResource(resource)}
                      >
                        {rowBusy?.id === resource.id && rowBusy.action === "delete" ? t.deleting : t.remove}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
  );

  if (embedded) return body;

  return (
    <div className={styles.page}>
      <PortalNav />
      {body}
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}
