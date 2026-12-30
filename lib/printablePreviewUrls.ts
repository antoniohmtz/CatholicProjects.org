import { previewPublicUrl, type ResourceLang, type ResourceRecord } from "./resources";

function firstPreview(...paths: Array<string | null | undefined>) {
  for (const path of paths) {
    const url = previewPublicUrl(path);
    if (url) return url;
  }
  return "";
}

export function printablePreviewUrls(resource: ResourceRecord, lang: ResourceLang) {
  if (lang === "es") {
    return {
      color: firstPreview(
        resource.es_color_preview_path,
        resource.en_color_preview_path,
        resource.es_bw_preview_path,
        resource.en_bw_preview_path,
      ),
      bw: firstPreview(resource.es_bw_preview_path, resource.en_bw_preview_path),
    };
  }
  return {
    color: firstPreview(
      resource.en_color_preview_path,
      resource.es_color_preview_path,
      resource.en_bw_preview_path,
      resource.es_bw_preview_path,
    ),
    bw: firstPreview(resource.en_bw_preview_path, resource.es_bw_preview_path),
  };
}
