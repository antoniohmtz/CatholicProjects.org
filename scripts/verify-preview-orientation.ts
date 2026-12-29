import { dimensionsFromImageBytes, readPreviewOrientation } from "../lib/previewOrientation";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const png = Uint8Array.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
  0x00, 0x00, 0x06, 0x40, 0x00, 0x00, 0x04, 0xb0,
]);
const pngSize = dimensionsFromImageBytes(png);
assert(pngSize?.width === 1600 && pngSize.height === 1200, "PNG header dimensions");

const webp = new Uint8Array(30);
webp.set([0x52, 0x49, 0x46, 0x46], 0);
webp.set([0x57, 0x45, 0x42, 0x50], 8);
webp.set([0x56, 0x50, 0x38, 0x58], 12);
webp[24] = 0x83;
webp[25] = 0x03;
webp[27] = 0x8c;
webp[28] = 0x04;
const webpSize = dimensionsFromImageBytes(webp);
assert(webpSize?.width === 900 && webpSize.height === 1165, "WebP VP8X dimensions");

assert(readPreviewOrientation({ naturalWidth: 1600, naturalHeight: 1200 }) === "landscape", "landscape");
assert(readPreviewOrientation({ naturalWidth: 900, naturalHeight: 1165 }) === "portrait", "portrait");
assert(readPreviewOrientation({ naturalWidth: 0, naturalHeight: 0 }) === "pending", "pending");

console.log("preview orientation checks passed");
