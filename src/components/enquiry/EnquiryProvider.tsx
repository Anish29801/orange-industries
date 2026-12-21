"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { EnquiryPopup } from "@/components/enquiry/EnquiryPopup";

const POPUP_SESSION_KEY = "orange-industries-enquiry-popup-shown";

interface EnquiryContextValue {
  openEnquiry: (interest?: string) => void;
  closeEnquiry: () => void;
  setSuppressAutoOpen: (suppressed: boolean) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState<string>("");
  const [suppressAutoOpen, setSuppressAutoOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const openEnquiry = useCallback((defaultInterest?: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setInterest(defaultInterest ?? "");
    setOpen(true);
    try {
      window.sessionStorage.setItem(POPUP_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  const closeEnquiry = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (suppressAutoOpen || pathname === "/contact") {
      return;
    }

    try {
      if (window.sessionStorage.getItem(POPUP_SESSION_KEY) === "1") {
        return;
      }
    } catch {
      return;
    }

    timerRef.current = window.setTimeout(() => {
      try {
        if (window.sessionStorage.getItem(POPUP_SESSION_KEY) === "1") {
          return;
        }
        window.sessionStorage.setItem(POPUP_SESSION_KEY, "1");
      } catch {
        // Continue safely even if sessionStorage cannot be written.
      }
      setOpen(true);
    }, 1500);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [pathname, suppressAutoOpen]);

  return (
    <EnquiryContext.Provider
      value={{ openEnquiry, closeEnquiry, setSuppressAutoOpen }}
    >
      {children}
      <EnquiryPopup
        open={open}
        defaultInterest={interest}
        onClose={closeEnquiry}
      />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return ctx;
}

/** Prevents the automatic session enquiry popup on routes like the custom 404 page. */
export function SuppressAutoEnquiryPopup() {
  const { setSuppressAutoOpen } = useEnquiry();

  useEffect(() => {
    setSuppressAutoOpen(true);
    return () => setSuppressAutoOpen(false);
  }, [setSuppressAutoOpen]);

  return null;
}
