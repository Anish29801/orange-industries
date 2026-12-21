"use client";

import type { ReactNode } from "react";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";

interface EnquireButtonProps {
  interest?: string;
  className?: string;
  children: ReactNode;
}

export function EnquireButton({
  interest,
  className = "btn-brand",
  children,
}: EnquireButtonProps) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      type="button"
      onClick={() => openEnquiry(interest)}
      className={className}
    >
      {children}
    </button>
  );
}
