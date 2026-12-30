import type { Saint } from "./saints";

const PREFIX = /^(?:st|sts|saint|saints|san|santa|santo|santos)\.?\s+/i;

export function foldSaintQuery(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function saintSearchNeedles(query: string) {
  const folded = foldSaintQuery(query).replace(PREFIX, "").trim();
  return folded ? folded.split(" ") : [];
}

export function saintSearchHaystack(saint: Saint) {
  return foldSaintQuery([
    saint.en.name,
    saint.es.name,
    saint.en.title,
    saint.es.title,
    ...(saint.aliases ?? []),
  ].join(" "));
}

export function saintMatchesHubQuery(haystack: string, query: string) {
  const needles = saintSearchNeedles(query);
  if (!needles.length) return true;
  return needles.every((needle) => haystack.includes(needle));
}
