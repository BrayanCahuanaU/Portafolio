"use client";

import { useEffect, useRef, useState } from "react";

type Pdfjs = typeof import("pdfjs-dist");

let pdfjsPromise: Promise<Pdfjs> | null = null;

function loadPdfjs() {
  pdfjsPromise ??= import("pdfjs-dist").then((module) => {
    module.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    return module;
  });

  return pdfjsPromise;
}

type CertificatePreviewProps = {
  src: string;
  label: string;
};

/**
 * Draws the first page of a PDF into a canvas when the card gets close to the
 * viewport, then swaps it for a JPEG so the page does not keep a full bitmap
 * per certificate in memory.
 */
export function CertificatePreview({ src, label }: CertificatePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    if (!canvas || !surface) return;

    let cancelled = false;
    let started = false;

    const render = async () => {
      if (started) return;
      started = true;

      try {
        const pdfjs = await loadPdfjs();
        const task = pdfjs.getDocument({ url: src });
        const document = await task.promise;
        if (cancelled) return;

        const page = await document.getPage(1);
        const base = page.getViewport({ scale: 1 });
        const cssWidth = Math.min(Math.max(surface.clientWidth, 320), 760);
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: (cssWidth * ratio) / base.width });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas no disponible");

        await page.render({ canvasContext: context, viewport, canvas }).promise;
        if (cancelled) return;

        setPreview(canvas.toDataURL("image/jpeg", 0.82));
        canvas.width = 0;
        canvas.height = 0;
        await task.destroy();
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(canvas);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [src]);

  if (preview) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- render de PDF ya optimizado a JPEG
      <img className="cert-card__media" src={preview} alt={label} decoding="async" />
    );
  }

  return (
    <span className="cert-card__placeholder">
      <canvas ref={canvasRef} className="cert-card__canvas" aria-hidden="true" />
      <span className="cert-card__loading mono" aria-hidden="true">
        {failed ? "PDF" : "…"}
      </span>
    </span>
  );
}
