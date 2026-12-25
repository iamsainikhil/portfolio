"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize, Minimize, RotateCw, X, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

const MIN_SCALE = 0.5;
const MAX_SCALE = 5;
const ZOOM_STEP = 1.5;

type Offset = { x: number; y: number };

function clampScale(value: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
}

/**
 * Image that opens in a full-screen viewer on click. The viewer supports
 * button, scroll-wheel, pinch, and double-click zoom, drag-to-pan while
 * zoomed in, an optional browser fullscreen toggle, and Esc to close.
 */
export function ZoomableImage({
  src,
  alt,
  width = 1600,
  height = 900,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 672px",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Applied to the thumbnail button wrapper. */
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [stageSize, setStageSize] = useState<{ w: number; h: number } | null>(
    null,
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchDistanceRef = useRef<number | null>(null);
  const dragRef = useRef<{ id: number; x: number; y: number; ox: number; oy: number } | null>(
    null,
  );
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  const reset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setRotation(0);
  }, []);

  // Rotated images swap their width/height for fit and pan math.
  const sideways = rotation % 180 !== 0;
  const effWidth = sideways ? height : width;
  const effHeight = sideways ? width : height;

  const rotate = useCallback(() => {
    setRotation((current) => (current + 90) % 360);
    setOffset({ x: 0, y: 0 });
  }, []);

  const clampOffset = useCallback(
    (next: Offset, nextScale: number): Offset => {
      const stage = stageRef.current;
      if (!stage || nextScale <= 1) return { x: 0, y: 0 };
      // Displayed (contain-fit) size of the rotated image in the stage.
      const availW = Math.max(0, stage.clientWidth - 64);
      const availH = Math.max(0, stage.clientHeight - 64);
      const fit = Math.min(availW / effWidth, availH / effHeight);
      const shownW = effWidth * fit;
      const shownH = effHeight * fit;
      const maxX = Math.max(0, (shownW * nextScale - availW) / 2);
      const maxY = Math.max(0, (shownH * nextScale - availH) / 2);
      return {
        x: Math.min(maxX, Math.max(-maxX, next.x)),
        y: Math.min(maxY, Math.max(-maxY, next.y)),
      };
    },
    [effWidth, effHeight],
  );

  const applyScale = useCallback(
    (nextScale: number) => {
      const clamped = clampScale(nextScale);
      setScale(clamped);
      setOffset((current) =>
        clamped <= 1 ? { x: 0, y: 0 } : clampOffset(current, clamped),
      );
    },
    [clampOffset],
  );

  const close = useCallback(() => {
    setOpen(false);
    reset();
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    }
    triggerRef.current?.focus({ preventScroll: true });
  }, [reset]);

  // Scroll lock, keyboard shortcuts, fullscreen state, wheel zoom.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // In browser fullscreen, Esc exits fullscreen (browser default);
        // a second Esc then closes the viewer.
        if (!document.fullscreenElement) close();
      } else if (event.key === "+" || event.key === "=") {
        applyScale(scaleRef.current * ZOOM_STEP);
      } else if (event.key === "-" || event.key === "_") {
        applyScale(scaleRef.current / ZOOM_STEP);
      } else if (event.key === "0") {
        reset();
      }
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    const viewer = viewerRef.current;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      applyScale(scaleRef.current * Math.exp(-event.deltaY * 0.0015));
    };
    viewer?.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      viewer?.removeEventListener("wheel", onWheel);
    };
  }, [open, applyScale, close, reset]);

  // Track the stage size so the image box can be sized to the rotated
  // aspect ratio instead of rotating a full-stage rectangle.
  useEffect(() => {
    if (!open) return;
    const stage = stageRef.current;
    if (!stage) return;
    const update = () =>
      setStageSize({ w: stage.clientWidth, h: stage.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [open]);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await viewerRef.current?.requestFullscreen();
      }
    } catch {
      // Fullscreen is unavailable (e.g. iframe without permission); the
      // viewer already fills the screen without it.
    }
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    if (pointersRef.current.size === 2) {
      const [a, b] = [...pointersRef.current.values()];
      pinchDistanceRef.current = Math.hypot(a.x - b.x, a.y - b.y);
      dragRef.current = null;
    } else if (scaleRef.current > 1) {
      dragRef.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        ox: offsetRef.current.x,
        oy: offsetRef.current.y,
      };
    }
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size === 2 && pinchDistanceRef.current) {
      const [a, b] = [...pointersRef.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > 0) {
        applyScale(scaleRef.current * (distance / pinchDistanceRef.current));
      }
      pinchDistanceRef.current = distance;
      return;
    }

    const drag = dragRef.current;
    if (drag && drag.id === event.pointerId) {
      const next = {
        x: drag.ox + (event.clientX - drag.x),
        y: drag.oy + (event.clientY - drag.y),
      };
      setOffset(clampOffset(next, scaleRef.current));
    }
  }

  function endPointer(event: React.PointerEvent<HTMLDivElement>) {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) pinchDistanceRef.current = null;
    if (dragRef.current?.id === event.pointerId) dragRef.current = null;
  }

  // Displayed box for the (possibly rotated) image inside the padded stage.
  const boxFit = stageSize
    ? Math.min(
        Math.max(0, stageSize.w - 64) / effWidth,
        Math.max(0, stageSize.h - 64) / effHeight,
      )
    : 0;
  const boxWidth = stageSize ? effWidth * boxFit : undefined;
  const boxHeight = stageSize ? effHeight * boxFit : undefined;

  // Viewer chrome uses fixed dark colors in both modes: the ink token
  // flips to near-white in dark mode, which would wash out bone text.
  const controlClass =
    "flex size-10 items-center justify-center rounded-full bg-bone/15 text-bone ring-1 ring-bone/25 transition hover:bg-bone/25 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={alt ? `View larger image: ${alt}` : "View larger image"}
        data-cursor="Enlarge"
        className={cn(
          "group relative block w-full cursor-zoom-in overflow-hidden text-left",
          className,
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          draggable={false}
          className="h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-bone opacity-0 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ZoomIn className="size-3.5" />
          Enlarge
        </span>
      </button>

      {open
        ? createPortal(
            <div
              ref={viewerRef}
              data-image-viewer
              role="dialog"
              aria-modal="true"
              aria-label={alt ? `Image viewer: ${alt}` : "Image viewer"}
              className="fixed inset-0 z-[80] flex flex-col bg-[#161310]/95 text-bone"
            >
              <div className="flex items-center gap-2 px-4 py-3 sm:px-6">
                <p className="min-w-0 flex-1 truncate text-sm text-bone/80">
                  {alt || "Image"}
                </p>
                <button
                  type="button"
                  onClick={() => applyScale(scaleRef.current / ZOOM_STEP)}
                  disabled={scale <= MIN_SCALE}
                  aria-label="Zoom out"
                  className={controlClass}
                >
                  <ZoomOut className="size-5" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="w-14 text-center font-mono text-xs tabular-nums"
                >
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => applyScale(scaleRef.current * ZOOM_STEP)}
                  disabled={scale >= MAX_SCALE}
                  aria-label="Zoom in"
                  className={controlClass}
                >
                  <ZoomIn className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={rotate}
                  aria-label="Rotate image"
                  title="Rotate image"
                  className={controlClass}
                >
                  <RotateCw className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void toggleFullscreen()}
                  aria-label={isFullscreen ? "Exit full screen" : "View in full screen"}
                  className={controlClass}
                >
                  {isFullscreen ? (
                    <Minimize className="size-5" aria-hidden="true" />
                  ) : (
                    <Maximize className="size-5" aria-hidden="true" />
                  )}
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close image viewer"
                  className={controlClass}
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <div
                ref={stageRef}
                className="relative min-h-0 flex-1 touch-none select-none overflow-hidden"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endPointer}
                onPointerCancel={endPointer}
                onDoubleClick={() => {
                  if (scaleRef.current > 1) reset();
                  else applyScale(2.5);
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  onClick={close}
                />
                <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
                  <div
                    className="relative"
                    style={{
                      width: boxWidth ?? "100%",
                      height: boxHeight ?? "100%",
                      transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale}) rotate(${rotation}deg)`,
                    }}
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="100vw"
                      draggable={false}
                      priority
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <p className="px-4 pb-4 text-center text-xs text-bone/70">
                Scroll, pinch, or double-click to zoom. Drag to pan when
                zoomed in, and use the rotate button to turn the image.
                Press Esc to close.
              </p>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
