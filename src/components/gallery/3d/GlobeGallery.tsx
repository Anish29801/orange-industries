"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Pause, Play } from "lucide-react";
import type { GalleryImage } from "@/types/gallery";

interface GlobeGalleryProps {
  images: GalleryImage[];
}

interface Dims {
  radius: number;
  cardW: number;
  cardH: number;
}

// Golden angle in radians — spacing constant for a Fibonacci sphere.
const GOLDEN_ANGLE = 2.399963229728653;

function getDims(viewportWidth: number): Dims {
  if (viewportWidth < 400) return { radius: 108, cardW: 68, cardH: 85 };
  if (viewportWidth < 520) return { radius: 126, cardW: 80, cardH: 100 };
  if (viewportWidth < 640) return { radius: 148, cardW: 92, cardH: 115 };
  if (viewportWidth < 768) return { radius: 180, cardW: 106, cardH: 132 };
  return { radius: 232, cardW: 128, cardH: 160 };
}

/**
 * Adapted from https://github.com/Anish29801/3d_animations (commit 0800dc0)
 * `src/components/gallery/3d/GlobeGallery.tsx`.
 * Uses CSS 3D transforms updated via refs so React never re-renders per frame.
 */
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function GlobeGallery({ images }: GlobeGalleryProps) {
  const router = useRouter();
  const count = images.length;
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleRef = useRef(20);
  const dragRef = useRef({ active: false, startX: 0, startAngle: 20, moved: false });
  const dimsRef = useRef<Dims>({ radius: 258, cardW: 136, cardH: 170 });
  const isVisibleRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const isAutoRef = useRef(true);

  const [manualPaused, setManualPaused] = useState(false);
  const isAuto = !prefersReducedMotion && !manualPaused;
  const [dims, setDims] = useState<Dims>({ radius: 258, cardW: 136, cardH: 170 });

  const applyTransforms = useCallback(() => {
    const currentDims = dimsRef.current;
    const rad = (angleRef.current * Math.PI) / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);

    for (let index = 0; index < count; index++) {
      const el = cardRefs.current[index];
      if (!el) continue;

      const yN = count === 1 ? 0 : 1 - (index / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - yN * yN));
      const theta = index * GOLDEN_ANGLE;
      const x0 = Math.cos(theta) * ring;
      const z0 = Math.sin(theta) * ring;

      const x = (x0 * cosA + z0 * sinA) * currentDims.radius;
      const z = (-x0 * sinA + z0 * cosA) * currentDims.radius;
      const y = yN * currentDims.radius * 0.72;

      const depthNorm = Math.min(
        1,
        Math.max(0, (z + currentDims.radius) / (currentDims.radius * 2))
      );
      const scale = 0.56 + depthNorm * 0.52;
      const opacity = 0.28 + depthNorm * 0.72;

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(depthNorm * 100));
    }
  }, [count]);

  useEffect(() => {
    isAutoRef.current = isAuto;
  }, [isAuto]);

  useEffect(() => {
    const updateDims = () => {
      const next = getDims(window.innerWidth);
      dimsRef.current = next;
      setDims(next);
      applyTransforms();
    };
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, [applyTransforms]);

  useEffect(() => {
    const onVisibility = () => {
      isTabVisibleRef.current = document.visibilityState === "visible";
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    applyTransforms();

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (
        isAutoRef.current &&
        isVisibleRef.current &&
        isTabVisibleRef.current &&
        !dragRef.current.active
      ) {
        angleRef.current = (angleRef.current + dt * 13) % 360;
        applyTransforms();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [applyTransforms]);

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setManualPaused((prev) => !prev)}
          disabled={prefersReducedMotion}
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-bold tracking-wide text-foreground uppercase transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-text disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isAuto ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>
            {prefersReducedMotion
              ? "Reduced motion"
              : isAuto
                ? "Pause rotation"
                : "Resume rotation"}
          </span>
        </button>
      </div>

      <div
        ref={containerRef}
        className="relative flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-background-soft via-surface to-background-soft select-none active:cursor-grabbing sm:h-[540px] lg:h-[600px]"
        style={{ perspective: "1300px", touchAction: "pan-y" }}
        onPointerDown={(event) => {
          dragRef.current = {
            active: true,
            startX: event.clientX,
            startAngle: angleRef.current,
            moved: false,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragRef.current.active) return;
          const dx = event.clientX - dragRef.current.startX;
          if (Math.abs(dx) > 5) dragRef.current.moved = true;
          angleRef.current = dragRef.current.startAngle + dx * 0.42;
          applyTransforms();
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
      >
        {/* Subtle brand orbital guides — decorative only. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="absolute h-[64%] w-[86%] max-w-[820px] rounded-[50%] border border-brand/20"
            style={{ transform: "rotate(-14deg)" }}
          />
          <div
            className="absolute h-[46%] w-[64%] max-w-[600px] rounded-[50%] border border-brand/15"
            style={{ transform: "rotate(12deg)" }}
          />
        </div>

        <div
          className="relative h-0 w-0"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(-10deg)" }}
        >
          {images.map((image, index) => (
            <button
              key={image.id}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                if (dragRef.current.moved) return;
                router.push("/products");
              }}
              style={{
                width: dims.cardW,
                height: dims.cardH,
                marginLeft: -dims.cardW / 2,
                marginTop: -dims.cardH / 2,
                boxShadow: "var(--shadow-globe)",
              }}
              aria-label={`View products — ${image.title}`}
              className="group absolute overflow-hidden rounded-2xl border border-border bg-surface p-1.5 will-change-transform transition-[border-color] hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-background-soft">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 110px, 136px"
                  draggable={false}
                  className="select-none object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
