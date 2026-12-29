import type { SaintStoryFields } from "./saintStorySchema";
import { saintContentExtras } from "./saintContent";

/* Verified per-saint content, keyed by English slug.
   Text comes from the reviewed saints.json drop and is not rewritten here. */
export const SAINT_STORY_EXTRAS: Record<string, SaintStoryFields> = saintContentExtras();
