import { useState } from "react";
import { VscLinkExternal, VscScreenFull, VscZoomIn, VscZoomOut } from "react-icons/vsc";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

export default function DiagramViewer({ src, alt, labels }) {
  const [zoom, setZoom] = useState(1);
  const [failedSrc, setFailedSrc] = useState("");

  const changeZoom = (amount) => {
    setZoom((current) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current + amount)));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-vsc-border px-3 py-2">
        <button
          type="button"
          aria-label={labels.zoomIn}
          disabled={zoom >= MAX_ZOOM}
          onClick={() => changeZoom(ZOOM_STEP)}
          className="rounded-sm p-2 text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <VscZoomIn aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={labels.zoomOut}
          disabled={zoom <= MIN_ZOOM}
          onClick={() => changeZoom(-ZOOM_STEP)}
          className="rounded-sm p-2 text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <VscZoomOut aria-hidden="true" />
        </button>
        <span className="min-w-12 text-center text-xs text-vsc-text" aria-live="polite">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label={labels.zoomReset}
          onClick={() => setZoom(1)}
          className="rounded-sm p-2 text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent"
        >
          <VscScreenFull aria-hidden="true" />
        </button>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-sm px-2 py-2 text-xs text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent"
        >
          <VscLinkExternal aria-hidden="true" />
          {labels.openNewTab}
        </a>
      </div>

      <div className="max-h-[75dvh] overflow-auto bg-white p-2">
        {failedSrc === src ? (
          <p role="alert" className="text-sm text-red-700">
            {labels.diagramError} <span className="break-all">{src}</span>
          </p>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailedSrc(src)}
            className="block h-auto"
            style={{ width: `${zoom * 100}%`, maxWidth: "none" }}
          />
        )}
      </div>
    </div>
  );
}
