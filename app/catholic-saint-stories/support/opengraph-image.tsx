import { renderOg, OG_SIZE, OG_TYPE } from "../_lib/og";

export const runtime = "nodejs";
export const alt = "Support Catholic Saint Stories. Keep the saints' stories free.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() { return renderOg("en"); }
