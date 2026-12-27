import { NextResponse } from "next/server";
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

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const auth = await getSignedInAuth(request);
  if (!auth) {
    return NextResponse.json({ ok: false, error: "unsigned" }, { status: 401 });
  }

  const slug = decodeURIComponent(params.slug || "").trim();
  if (!slug) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  const url = new URL(request.url);
  const langParam = url.searchParams.get("lang") || "en";
  const variantParam = url.searchParams.get("variant") || "color";
  const lang: ResourceLang = isResourceLang(langParam) ? langParam : "en";
  const variant: ResourceVariant = isResourceVariant(variantParam) ? variantParam : "color";

  const reader = getSupabaseService() || auth.supabase;
  const { data, error } = await reader.from("resources").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  const resource = asResourceRecord(data as Record<string, unknown>);
  if (!resource) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  if (resource.status !== "published" && !auth.admin) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const path = resource[pdfColumn(makeSlot(lang, variant))];
  if (!path) {
    return NextResponse.json({ ok: false, error: "missing_file" }, { status: 404 });
  }

  const service = getSupabaseService();
  if (!service) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  const filename = `${resource.slug}-${lang}-${variant}.pdf`;
  const signed = await service.storage.from(PDF_BUCKET).createSignedUrl(path, 60, { download: filename });
  if (signed.error || !signed.data?.signedUrl) {
    const downloaded = await service.storage.from(PDF_BUCKET).download(path);
    if (downloaded.error || !downloaded.data) {
      return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
    }
    const email = normalizeEmail(auth.user.email);
    await logDownload({
      userId: auth.user.id,
      email: email && isValidEmail(email) ? email : auth.user.email || null,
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

  const email = normalizeEmail(auth.user.email);
  await logDownload({
    userId: auth.user.id,
    email: email && isValidEmail(email) ? email : auth.user.email || null,
    slug: resource.slug,
    title: resource.title_en,
    lang,
    variant,
  });

  return NextResponse.redirect(signed.data.signedUrl, 302);
}
