import { MAX_PREVIEW_PAGES, PREVIEW_WIDTH } from "./resources";

let workerReady = false;

export type RenderedPreview = { blob: Blob; ext: "webp" | "png"; previewUrl: string };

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

async function encodeCanvas(canvas: HTMLCanvasElement): Promise<RenderedPreview> {
  const webp = await canvasToBlob(canvas, "image/webp", 0.88);
  if (webp && webp.size > 0) {
    return { blob: webp, ext: "webp", previewUrl: URL.createObjectURL(webp) };
  }
  const png = await canvasToBlob(canvas, "image/png", 0.92);
  if (!png) throw new Error("preview_encode");
  return { blob: png, ext: "png", previewUrl: URL.createObjectURL(png) };
}

async function renderPdfPage(
  pdf: { getPage: (page: number) => Promise<{ getViewport: (opts: { scale: number }) => { width: number; height: number }; render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => { promise: Promise<void> } }> },
  pageNumber: number,
): Promise<RenderedPreview> {
  const page = await pdf.getPage(pageNumber);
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
  return encodeCanvas(canvas);
}

export async function renderPdfPages(
  file: Blob,
  options: { maxPages?: number } = {},
): Promise<{ pages: RenderedPreview[]; pageCount: number }> {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const loading = pdfjs.getDocument({ data, disableFontFace: false, isEvalSupported: false });
  const pdf = await loading.promise;
  const pageCount = pdf.numPages;
  const limit = Math.min(pageCount, options.maxPages ?? MAX_PREVIEW_PAGES);
  const pages: RenderedPreview[] = [];
  try {
    for (let pageNumber = 1; pageNumber <= limit; pageNumber += 1) {
      pages.push(await renderPdfPage(pdf, pageNumber));
    }
  } finally {
    await pdf.destroy();
  }
  if (!pages.length) throw new Error("preview_empty");
  return { pages, pageCount };
}

export async function renderPdfCover(file: Blob): Promise<RenderedPreview> {
  const rendered = await renderPdfPages(file, { maxPages: 1 });
  return rendered.pages[0];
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
