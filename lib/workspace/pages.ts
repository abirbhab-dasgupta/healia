import "server-only";
import { dirname } from "node:path";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { limit, WorkspaceError } from "./problem";
import type { PageText } from "./integrity";

async function recognise(bytes: Buffer, page: number): Promise<PageText> {
  const { createWorker } = await import("tesseract.js");
  const resolve = createRequire(process.cwd() + "/package.json").resolve;
  const worker = await createWorker("eng", 1, {
    cachePath: tmpdir(),
    langPath: dirname(
      resolve("@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz"),
    ),
  });
  try {
    const result = await worker.recognize(bytes);
    if (result.data.text.length > 24000)
      throw new WorkspaceError(
        "This scan contains too much text. Split it into smaller pages.",
      );
    return {
      page,
      text: result.data.text,
      reliable: result.data.confidence >= 85,
    };
  } finally {
    await worker.terminate();
  }
}
export async function readPages(
  bytes: Buffer,
  mime: string,
): Promise<PageText[]> {
  if (mime !== "application/pdf") {
    const { loadImage } = await import("@napi-rs/canvas");
    const image = await loadImage(bytes);
    if (image.width * image.height > 16000000)
      throw new WorkspaceError("Choose an image smaller than 16 megapixels.");
    const page = await recognise(bytes, 1);
    if (!page.text.trim())
      throw new WorkspaceError(
        "No readable text was found. Try a clearer image.",
      );
    return [page];
  }
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const task = pdfjs.getDocument({
    data: new Uint8Array(bytes),
    useSystemFonts: true,
  });
  try {
    const pdf = await task.promise;
    const maxPages = limit("MAX_PDF_PAGES", 10, 30);
    if (pdf.numPages > maxPages)
      throw new WorkspaceError(
        "The PDF exceeds the " + maxPages + "-page limit.",
      );
    const pages: PageText[] = [];
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const content = await page.getTextContent();
      const text = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ")
        .trim();
      if (text.length > 24000)
        throw new WorkspaceError(
          "This page contains too much text. Split the document and retry.",
        );
      if (text.length >= 24) pages.push({ page: n, text, reliable: true });
      else {
        const { createCanvas } = await import("@napi-rs/canvas");
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({
          scale: Math.min(2, 1800 / Math.max(base.width, base.height)),
        });
        const canvas = createCanvas(
          Math.ceil(viewport.width),
          Math.ceil(viewport.height),
        );
        await page.render({
          canvas: canvas as unknown as HTMLCanvasElement,
          viewport,
        }).promise;
        pages.push(await recognise(canvas.toBuffer("image/png"), n));
      }
      page.cleanup();
    }
    if (!pages.some((p) => p.text.trim()))
      throw new WorkspaceError(
        "No readable text was found. Try a clearer scan.",
      );
    return pages;
  } finally {
    await task.destroy();
  }
}
