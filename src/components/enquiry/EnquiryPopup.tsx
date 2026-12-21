"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, X } from "lucide-react";
import { isTodo, siteConfig } from "@/content/site";

interface EnquiryPopupProps {
  open: boolean;
  defaultInterest?: string;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export function EnquiryPopup({
  open,
  defaultInterest,
  onClose,
}: EnquiryPopupProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const hasGoogleForm = !isTodo(siteConfig.googleFormUrl);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-popup-title"
        aria-describedby="enquiry-popup-desc"
        className="relative w-full max-w-lg rounded-2xl border border-border bg-surface p-6 text-foreground shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand-text">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-text"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs font-bold tracking-wider text-brand-text uppercase">
            {siteConfig.name}
          </p>
          <h2
            id="enquiry-popup-title"
            className="mt-1.5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            {defaultInterest ? `Enquire: ${defaultInterest}` : "Send an enquiry"}
          </h2>
          <p id="enquiry-popup-desc" className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            {hasGoogleForm
              ? "Click below to open our quick Google Form and share your requirements directly with our team."
              : "Our Google Form link is being finalized and will be connected shortly. In the meantime, you can reach us through our Contact page."}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {hasGoogleForm ? (
            <a
              href={siteConfig.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="btn-brand flex-1"
            >
              Open Google Form
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/contact"
              onClick={onClose}
              className="btn-brand flex-1"
            >
              Go to Contact Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <button type="button" onClick={onClose} className="btn-secondary">
            Maybe later
          </button>
        </div>

        {!hasGoogleForm && (
          <p className="mt-4 rounded-lg border border-border bg-background-soft px-3.5 py-2.5 text-xs text-muted">
            <strong className="font-semibold text-foreground">TODO:</strong>{" "}
            Google Form URL pending in{" "}
            <code className="font-mono text-foreground">src/content/site.ts</code>.
          </p>
        )}
      </div>
    </div>
  );
}
