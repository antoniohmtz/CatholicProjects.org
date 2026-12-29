import { renderSaintHubOgImage, SAINT_OG_SIZE, SAINT_OG_TYPE } from "../_lib/saintOg";

export const runtime = "nodejs";
export const alt = "Historias de los Santos";
export const size = SAINT_OG_SIZE;
export const contentType = SAINT_OG_TYPE;

export default async function Image() {
  return renderSaintHubOgImage("es");
}
