"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";

export interface FlipbookProject {
  id: string;
  name: string;
  summary: string;
  details: readonly string[];
  imageUrl: string;
  imageAlt: string;
}

interface FlipbookGalleryProps {
  projects: FlipbookProject[];
}

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const FLIP_DURATION_MS = 650;

/**
 * Pure CSS 3D adaptation of FlipbookGallery.tsx from
 * https://github.com/Anish29801/3d_animations (commit 0800dc0).
 * No framer-motion dependency — uses GPU-accelerated CSS rotateY transitions.
 */
export function FlipbookGallery({ projects }: FlipbookGalleryProps) {
  const { openEnquiry } = useEnquiry();
  const count = projects.length;
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const isFlippingRef = useRef(false);
  const flipTimerRef = useRef<number | null>(null);
  const pageRef = useRef(0);

  const [page, setPage] = useState(0);
  const [flipState, setFlipState] = useState<{
    from: number;
    to: number;
    dir: 1 | -1;
    rotated: boolean;
  } | null>(null);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const isAuto = manualToggle !== null ? manualToggle : !prefersReducedMotion;

  const turnTo = useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      const wrapped = ((nextIndex % count) + count) % count;
      if (wrapped === pageRef.current || isFlippingRef.current) return;

      isFlippingRef.current = true;
      const from = pageRef.current;

      setFlipState({ from, to: wrapped, dir, rotated: false });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFlipState((prev) => (prev ? { ...prev, rotated: true } : null));
        });
      });

      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      flipTimerRef.current = window.setTimeout(() => {
        setPage(wrapped);
        pageRef.current = wrapped;
        setFlipState(null);
        isFlippingRef.current = false;
      }, FLIP_DURATION_MS);
    },
    [count]
  );

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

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

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isAuto) return;
    const interval = window.setInterval(() => {
      if (
        !isFlippingRef.current &&
        isVisibleRef.current &&
        isTabVisibleRef.current
      ) {
        turnTo(pageRef.current + 1, 1);
      }
    }, 3600);
    return () => window.clearInterval(interval);
  }, [isAuto, turnTo]);

  const currentProject = projects[page];
  const prevProject = projects[(page - 1 + count) % count];
  const baseRightProject = flipState ? projects[flipState.to] : currentProject;
  const pageLabel = String(page + 1).padStart(2, "0");
  const totalLabel = String(count).padStart(2, "0");

  return (
    <div ref={containerRef} className="w-full">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">
          3D Project Flipbook · Turn pages to browse featured buildings &amp; developments
        </p>
        <button
          type="button"
          onClick={() => setManualToggle(!isAuto)}
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-bold tracking-wide text-foreground uppercase transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-text"
        >
          {isAuto ? (
            <Pause size={14} aria-hidden="true" />
          ) : (
            <Play size={14} aria-hidden="true" />
          )}
          <span>{isAuto ? "Pause flip" : "Auto-flip"}</span>
        </button>
      </div>

      {/* Desktop Open Two-Page 3D Spread */}
      <div
        className="relative hidden h-[520px] w-full items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-background-soft via-surface to-background-soft p-6 md:flex lg:h-[560px]"
        style={{ perspective: "2000px" }}
      >
        <div
          className="relative flex h-[430px] w-full max-w-[920px] rounded-2xl border border-border bg-surface shadow-2xl lg:h-[460px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Left Page — Editorial Overview */}
          <div className="relative flex h-full w-1/2 flex-col justify-between overflow-hidden rounded-l-2xl border-r border-border bg-surface p-7 lg:p-9">
            <div className="flex items-center justify-between text-xs font-bold tracking-wider text-muted uppercase">
              <span>Orange Industries</span>
              <span className="tabular-nums text-brand-text">
                {String((page - 1 + count) % count + 1).padStart(2, "0")} / {totalLabel}
              </span>
            </div>

            <div className="my-5 flex-1">
              <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border bg-background-soft lg:h-56">
                <Image
                  src={prevProject.imageUrl}
                  alt={prevProject.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 42vw, 400px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-foreground">
                {prevProject.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">
                {prevProject.summary}
              </p>
            </div>

            <div className="text-xs font-semibold text-muted">
              Previous project plate
            </div>
          </div>

          {/* Right Page — Current Project Showcase */}
          <div className="relative flex h-full w-1/2 flex-col justify-between overflow-hidden rounded-r-2xl bg-surface p-7 lg:p-9">
            <div className="flex items-center justify-between text-xs font-bold tracking-wider text-muted uppercase">
              <span>Featured Project</span>
              <span className="tabular-nums text-brand-text">
                {String((flipState ? flipState.to : page) + 1).padStart(2, "0")} / {totalLabel}
              </span>
            </div>

            <div className="my-5 flex-1">
              <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border bg-background-soft lg:h-56">
                <Image
                  src={baseRightProject.imageUrl}
                  alt={baseRightProject.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 42vw, 400px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-foreground">
                {baseRightProject.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">
                {baseRightProject.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openEnquiry(baseRightProject.name)}
              className="btn-brand w-full"
            >
              Enquire about project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Spine shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-black/15 via-black/5 to-black/15"
          />

          {/* Turning 3D Leaf */}
          {flipState && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-full w-1/2 origin-left rounded-r-2xl"
              style={{
                transformStyle: "preserve-3d",
                transition: `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                transform: flipState.rotated
                  ? flipState.dir === 1
                    ? "rotateY(-180deg)"
                    : "rotateY(0deg)"
                  : flipState.dir === 1
                    ? "rotateY(0deg)"
                    : "rotateY(-180deg)",
              }}
            >
              {/* Front of turning leaf */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-2xl border border-border bg-surface p-7 shadow-xl lg:p-9"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="flex items-center justify-between text-xs font-bold tracking-wider text-muted uppercase">
                  <span>Featured Project</span>
                  <span className="tabular-nums text-brand-text">
                    {String(flipState.from + 1).padStart(2, "0")} / {totalLabel}
                  </span>
                </div>
                <div className="relative my-5 h-48 w-full overflow-hidden rounded-xl border border-border bg-background-soft lg:h-56">
                  <Image
                    src={projects[flipState.from].imageUrl}
                    alt=""
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                </div>
                <p className="text-lg font-extrabold text-foreground">
                  {projects[flipState.from].name}
                </p>
              </div>

              {/* Back of turning leaf */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-l-2xl border border-border bg-surface p-7 shadow-xl lg:p-9"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="flex items-center justify-between text-xs font-bold tracking-wider text-muted uppercase">
                  <span>Orange Industries</span>
                  <span className="tabular-nums text-brand-text">
                    {String(flipState.to + 1).padStart(2, "0")} / {totalLabel}
                  </span>
                </div>
                <div className="relative my-5 h-48 w-full overflow-hidden rounded-xl border border-border bg-background-soft lg:h-56">
                  <Image
                    src={projects[flipState.to].imageUrl}
                    alt=""
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                </div>
                <p className="text-lg font-extrabold text-foreground">
                  {projects[flipState.to].name}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Single-Page 3D Card Flip */}
      <div
        className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-background-soft via-surface to-background-soft p-4 md:hidden"
        style={{ perspective: "1200px" }}
      >
        <div
          className="flex w-full max-w-[340px] flex-col rounded-2xl border border-border bg-surface p-5 shadow-xl"
          style={{
            transition: `transform ${Math.round(FLIP_DURATION_MS * 0.7)}ms ease, opacity 260ms ease`,
            transform: flipState?.rotated
              ? flipState.dir === 1
                ? "rotateY(-22deg) scale(0.96)"
                : "rotateY(22deg) scale(0.96)"
              : "rotateY(0deg) scale(1)",
            opacity: flipState?.rotated ? 0.6 : 1,
          }}
        >
          <div className="flex items-center justify-between text-xs font-bold tracking-wider text-muted uppercase">
            <span>Project</span>
            <span className="tabular-nums text-brand-text">
              {pageLabel} / {totalLabel}
            </span>
          </div>

          <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-background-soft">
            <Image
              src={currentProject.imageUrl}
              alt={currentProject.imageAlt}
              fill
              sizes="(max-width: 768px) 300px, 400px"
              className="object-cover"
            />
          </div>

          <h3 className="mt-4 text-lg font-extrabold text-foreground">
            {currentProject.name}
          </h3>
          <p className="mt-1.5 text-sm text-muted">{currentProject.summary}</p>

          <button
            type="button"
            onClick={() => openEnquiry(currentProject.name)}
            className="btn-brand mt-5 w-full"
          >
            Enquire
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => turnTo(page - 1, -1)}
          aria-label="Previous project page"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-text"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <div className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-bold text-foreground">
          <span className="tabular-nums text-brand-text">
            {pageLabel} / {totalLabel}
          </span>
          <span className="h-3.5 w-px bg-border" aria-hidden="true" />
          <span className="max-w-[180px] truncate sm:max-w-none">
            {currentProject.name}
          </span>
        </div>

        <button
          type="button"
          onClick={() => turnTo(page + 1, 1)}
          aria-label="Next project page"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-text"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {projects.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            onClick={() => {
              if (idx !== page) turnTo(idx, idx > page ? 1 : -1);
            }}
            aria-label={`Turn to project ${idx + 1}: ${project.name}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === page
                ? "w-7 bg-brand"
                : "w-2.5 bg-border-strong hover:bg-brand/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
