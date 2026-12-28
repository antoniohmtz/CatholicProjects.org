import {
  RESOURCE_CATEGORY_LABELS,
  resourceTypeLabel,
  type ResourceRecord,
} from "./resources";

const APOSTROPHES = /[''`´’]/g;
const NON_SEARCH_CHARS = /[^a-z0-9]+/g;
const SAINT_ALIASES: Record<string, string> = {
  st: "saint",
  saint: "saint",
  sts: "saints",
  saints: "saints",
};

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(APOSTROPHES, "")
    .replace(NON_SEARCH_CHARS, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function expandSaintAliases(normalized: string): string {
  if (!normalized) return "";
  return normalized
    .split(" ")
    .map((token) => SAINT_ALIASES[token] || token)
    .join(" ");
}

export function searchTokens(query: string): string[] {
  const expanded = expandSaintAliases(normalizeSearchText(query));
  return expanded ? expanded.split(" ") : [];
}

export function resourceSearchHaystack(resource: ResourceRecord): string {
  const category = RESOURCE_CATEGORY_LABELS[resource.category];
  const fields = [
    resource.title_en,
    resource.title_es || "",
    resource.description_en || "",
    resource.description_es || "",
    category.en,
    category.es,
    resource.category,
    resourceTypeLabel(resource.resource_type, "en"),
    resourceTypeLabel(resource.resource_type, "es"),
    resource.resource_type || "",
    resource.grade_range || "",
    resource.slug,
  ];
  return expandSaintAliases(normalizeSearchText(fields.join(" ")));
}

export function resourceMatchesQuery(resource: ResourceRecord, query: string): boolean {
  const tokens = searchTokens(query);
  if (tokens.length === 0) return true;
  const haystack = resourceSearchHaystack(resource);
  return tokens.every((token) => haystack.includes(token));
}

export function filterLibraryResources(resources: ResourceRecord[], query: string): ResourceRecord[] {
  if (searchTokens(query).length === 0) return resources;
  return resources.filter((resource) => resourceMatchesQuery(resource, query));
}
