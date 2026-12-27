import { createReadStream } from "fs";
import { access } from "fs/promises";
import path from "path";
import { Readable } from "stream";
import { NextResponse } from "next/server";
import {
  bundledPdfFilename,
  findBundledPrintable,
  isBundledPdfPath,
} from "../../../../../../lib/bundledPrintables";
import { isMissingRelation, isValidEmail, normalizeEmail } from "../../../../../../lib/parishForms";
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

  try {
    await access(absolute);
  } catch {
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

  const stream = createReadStream(absolute);
  const webStream = Readable.toWeb(stream) as unknown as ReadableStream;

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${resource.slug}-${lang}-${variant}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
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

  let resource: ResourceRecord | null = null;
  const reader = getSupabaseService() || auth.supabase;

  try {
    const { data, error } = await reader.from("resources").select("*").eq("slug", slug).maybeSingle();
    if (!error && data) {
      resource = asResourceRecord(data as Record<string, unknown>);
    }
  } catch {
    resource = null;
  }

  if (!resource) {
    resource = findBundledPrintable(slug);
  }

  if (!resource) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  if (resource.status !== "published" && !auth.admin) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const bundled = findBundledPrintable(slug);
  const storagePath = resource[pdfColumn(makeSlot(lang, variant))];
  if (!storagePath) {
    if (bundled) {
      return serveBundledPdf({
        resource: bundled,
        lang,
        variant,
        userId: auth.user.id,
        email: safeEmail,
      });
    }
    return NextResponse.json({ ok: false, error: "missing_file" }, { status: 404 });
  }

  const service = getSupabaseService();

  if (!isBundledPdfPath(storagePath) && service) {
    const filename = `${resource.slug}-${lang}-${variant}.pdf`;
    const signed = await service.storage.from(PDF_BUCKET).createSignedUrl(storagePath, 60, { download: filename });
    if (!signed.error && signed.data?.signedUrl) {
      await logDownload({
        userId: auth.user.id,
        email: safeEmail,
        slug: resource.slug,
        title: resource.title_en,
        lang,
        variant,
      });
      return NextResponse.redirect(signed.data.signedUrl, 302);
    }

    const downloaded = await service.storage.from(PDF_BUCKET).download(storagePath);
    if (!downloaded.error && downloaded.data) {
      await logDownload({
        userId: auth.user.id,
        email: safeEmail,
        slug: resource.slug,
        title: resource.title_en,
        lang,
        variant,
      });
      return new NextResponse(downloaded.data, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Cache-Control": "private, no-store",
        },
      });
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

  if (!service) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
}
