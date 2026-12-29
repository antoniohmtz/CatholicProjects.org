import type { SaintStoryFields } from "./saintStorySchema";

/* Optional per-saint upgrade fields, keyed by English slug.
   Leave a saint out, or leave a field out, until sourced copy is ready.
   The loader merges these onto the current saints.ts records. */
export const SAINT_STORY_EXTRAS: Record<string, SaintStoryFields> = {};
