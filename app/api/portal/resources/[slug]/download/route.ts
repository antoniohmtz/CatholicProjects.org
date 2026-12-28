import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  bundledPdfFilename,
  findBundledPrintable,
  isBundledPdfPath,
} from "../../../../../../lib/bundledPrintables";
import { isMissingRelation, isValidEmail, normalizeEmail } from "../../../../../../lib/parishForms";
import { isPdfBytes, pdfAttachmentName, pdfDownloadCandidates } from "../../../../../../lib/pdfStorage";
import { getSignedInAuth } from "../../../../../../lib/portalServerAuth";
import {
  asResourceRecord,
  isResourceLang,
  isResourceVariant,
  makeSlot,
  pdfColumn,
  PDF_BUCKET,
  type ResourceLang,
  type ResourceRecord,
  type ResourceVariant,
} from "../../../../../../lib/resources";
import { getSupabaseService } from "../../../../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

function isMissingColumn(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = (error.message || "").toLowerCase();
  return (
    error.code === "PGRST204" ||
    error.code === "42703" ||
    (message.includes("column") && (message.includes("does not exist") || message.includes("schema cache")))
  );
}

async function logDownload({
  userId,
  email,
  slug,
  title,
  lang,
  variant,
}: {
  userId: string;
  email: string | null;
  slug: string;
  title: string;
  lang: ResourceLang;
  variant: ResourceVariant;
}) {
  const service = getSupabaseService();
  if (!service) return;

  const rich = {
    user_id: userId,
    email,
    resource_slug: slug,
    resource_title: title,
    action_type: "download",
    language: lang,
    variant,
  };

  const first = await service.from("printable_downloads").insert(rich);
  if (!first.error) return;
  if (isMissingRelation(first.error)) return;

  if (isMissingColumn(first.error)) {
    await service.from("printable_downloads").insert({
      user_id: userId,
      email,
      resource_slug: slug,
      resource_title: title,
      action_type: "download",
      language: lang,
    });
  }
}

function pdfResponse(bytes: Buffer, filename: string) {
  return new NextResponse(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

async function loadResourceRow(client: SupabaseClient, slug: string) {
  const { data, error } = await client.from("resources").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return null;
  return asResourceRecord(data as Record<string, unknown>);
}

async function loadDownloadResource(slug: string, userClient: SupabaseClient) {
  const service = getSupabaseService();
  if (service) {
    try {
      const fromService = await loadResourceRow(service, slug);
      if (fromService) return fromService;
    } catch {
      // Fall through to the signed-in member client.
    }
  }

  try {
    const fromUser = await loadResourceRow(userClient, slug);
    if (fromUser) return fromUser;
  } catch {
    // Bundled prayers can still be served without a database row.
  }

  return findBundledPrintable(slug);
}

async function downloadStoragePdf(client: SupabaseClient, storagePath: string) {
  const downloaded = await client.storage.from(PDF_BUCKET).download(storagePath);
  if (downloaded.error || !downloaded.data) return null;
  const bytes = Buffer.from(await downloaded.data.arrayBuffer());
  return isPdfBytes(bytes) ? bytes : null;
}

async function serveBundledPdf({
  resource,
  lang,
  variant,
  userId,
  email,
}: {
  resource: ResourceRecord;
  lang: ResourceLang;
  variant: ResourceVariant;
  userId: string;
  email: string | null;
}) {
  const filename = bundledPdfFilename(resource.slug, lang, variant);
  const absolute = path.join(process.cwd(), "content", "printables", "prayers", filename);

  let bytes: Buffer;
  try {
    bytes = await readFile(absolute);
  } catch {
    return NextResponse.json({ ok: false, error: "missing_file" }, { status: 404 });
  }

  if (!isPdfBytes(bytes)) {
    return NextResponse.json({ ok: false, error: "missing_file" }, { status: 404 });
  }

  await logDownload({
    userId,
    email,
    slug: resource.slug,
    title: resource.title_en,
    lang,
    variant,
  });

  return pdfResponse(bytes, pdfAttachmentName(resource.slug, lang, variant));
}

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const auth = await getSignedInAuth(request);
  if (!auth) {
    return NextResponse.json({ ok: false, error: "unsigned" }, { status: 401 });
  }

  const slug = decodeURIComponent(params.slug || "").trim();
  if (!slug || slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  const url = new URL(request.url);
  const langParam = url.searchParams.get("lang") || "en";
  const variantParam = url.searchParams.get("variant") || "color";
  const lang: ResourceLang = isResourceLang(langParam) ? langParam : "en";
  const variant: ResourceVariant = isResourceVariant(variantParam) ? variantParam : "color";
  const email = normalizeEmail(auth.user.email);
  const safeEmail = email && isValidEmail(email) ? email : auth.user.email || null;

  const resource = await loadDownloadResource(slug, auth.supabase);
  if (!resource) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  if (resource.status !== "published" && !auth.admin) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const bundled = findBundledPrintable(slug);
  const storedPath = resource[pdfColumn(makeSlot(lang, variant))];
  const filename = pdfAttachmentName(resource.slug, lang, variant);

  if (storedPath && !isBundledPdfPath(storedPath)) {
    const clients = [getSupabaseService(), auth.supabase].filter(
      (client): client is SupabaseClient => Boolean(client),
    );
    const candidates = pdfDownloadCandidates(resource, lang, variant, storedPath);

    for (const client of clients) {
      for (const storagePath of candidates) {
        try {
          const bytes = await downloadStoragePdf(client, storagePath);
          if (!bytes) continue;
          await logDownload({
            userId: auth.user.id,
            email: safeEmail,
            slug: resource.slug,
            title: resource.title_en,
            lang,
            variant,
          });
          return pdfResponse(bytes, filename);
        } catch {
          // Try the next path or client.
        }
      }
    }
  }

  if (bundled) {
    return serveBundledPdf({
      resource: bundled,
      lang,
      variant,
      userId: auth.user.id,
      email: safeEmail,
    });
  }

  if (!storedPath) {
    return NextResponse.json({ ok: false, error: "missing_file" }, { status: 404 });
  }

  return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
}
