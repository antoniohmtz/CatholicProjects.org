import { PREVIEW_WIDTH } from "./resources";

let workerReady = false;

async function loadPdfJs() {
  const pdfjs = await import("pdfjs-dist");
  if (!workerReady) {
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    workerReady = true;
  }
  return pdfjs;
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

export async function renderPdfCover(file: Blob): Promise<{ blob: Blob; ext: "webp" | "png"; previewUrl: string }> {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const loading = pdfjs.getDocument({ data, disableFontFace: false, isEvalSupported: false });
  const pdf = await loading.promise;
  const page = await pdf.getPage(1);
  const base = page.getViewport({ scale: 1 });
  const scale = PREVIEW_WIDTH / Math.max(base.width, 1);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) {
    throw new Error("preview_canvas");
  }
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: context, viewport }).promise;
  await pdf.destroy();

  const webp = await canvasToBlob(canvas, "image/webp", 0.88);
  if (webp && webp.size > 0) {
    return { blob: webp, ext: "webp", previewUrl: URL.createObjectURL(webp) };
  }
  const png = await canvasToBlob(canvas, "image/png", 0.92);
  if (!png) throw new Error("preview_encode");
  return { blob: png, ext: "png", previewUrl: URL.createObjectURL(png) };
}

export async function readImageFile(file: File) {
  if (!/^image\/(png|jpeg|webp)$/i.test(file.type)) {
    throw new Error("preview_type");
  }
  return {
    blob: file,
    ext: (file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg") as "webp" | "png" | "jpg",
    previewUrl: URL.createObjectURL(file),
  };
}
