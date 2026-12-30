import { resourcePreviewUrl, type ResourceLang, type ResourceRecord } from "./resources";

function firstPreview(resource: ResourceRecord, ...paths: Array<string | null | undefined>) {
  for (const path of paths) {
    const url = resourcePreviewUrl(resource, path);
    if (url) return url;
  }
  return "";
}

export function printablePreviewUrls(resource: ResourceRecord, lang: ResourceLang) {
  if (lang === "es") {
    return {
      color: firstPreview(
        resource,
        resource.es_color_preview_path,
        resource.en_color_preview_path,
        resource.es_bw_preview_path,
        resource.en_bw_preview_path,
      ),
      bw: firstPreview(resource, resource.es_bw_preview_path, resource.en_bw_preview_path),
    };
  }
  return {
    color: firstPreview(
      resource,
      resource.en_color_preview_path,
      resource.es_color_preview_path,
      resource.en_bw_preview_path,
      resource.es_bw_preview_path,
    ),
    bw: firstPreview(resource, resource.en_bw_preview_path, resource.es_bw_preview_path),
  };
}
