"use client";

import { useId, useState, type FormEvent } from "react";
import axios from "axios";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/content/site";
import {
  enquirySchema,
  type EnquiryErrorResponse,
  type EnquiryFieldErrors,
  type EnquiryPayload,
  type EnquirySuccessData,
} from "@/types/enquiry";
import { axiosInstance } from "@/utils/axiosInstance";

interface EnquiryFormProps {
  defaultInterest?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm({
  defaultInterest = "",
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const idPrefix = useId();
  const [form, setForm] = useState<EnquiryPayload>({
    name: "",
    email: "",
    phone: "",
    company: "",
    interestedIn: defaultInterest || siteConfig.enquiryInterests[0],
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});

  function updateField<K extends keyof EnquiryPayload>(
    key: K,
    value: EnquiryPayload[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await axiosInstance.post<{ data: EnquirySuccessData }>(
        "/api/enquiry",
        parsed.data
      );
      const result = response.data?.data;
      if (!result?.id) {
        setStatus("error");
        setServerMessage(
          "Your enquiry could not be confirmed as sent. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(result.message);
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        interestedIn: defaultInterest || siteConfig.enquiryInterests[0],
        message: "",
        website: "",
      });
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      if (axios.isAxiosError<EnquiryErrorResponse>(err)) {
        const data = err.response?.data;
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerMessage(
          data?.error ||
            "We could not send your enquiry right now. Please try again later."
        );
      } else {
        setServerMessage(
          "A network error prevented your enquiry from being sent. Please try again."
        );
      }
    }
  }

  const inputBase =
    "w-full rounded-lg border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/80 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";
  const labelBase = "mb-1.5 block text-sm font-semibold text-foreground";
  const errorText = "mt-1 text-xs font-medium text-[var(--error-fg)]";

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-6 text-[var(--success-fg)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="text-base font-bold">Enquiry sent</h3>
            <p className="mt-1 text-sm">{serverMessage}</p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setServerMessage("");
              }}
              className="mt-4 text-sm font-bold underline underline-offset-4 hover:opacity-80"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-3.5" : "space-y-5"}>
      {/* Honeypot field — hidden from humans and assistive technologies. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website ?? ""}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelBase}>
            Name <span className="text-brand-text">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name?.length)}
            className={inputBase}
          />
          {fieldErrors.name?.[0] && (
            <p className={errorText}>{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelBase}>
            Email <span className="text-brand-text">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email?.length)}
            className={inputBase}
          />
          {fieldErrors.email?.[0] && (
            <p className={errorText}>{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelBase}>
            Phone <span className="text-brand-text">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone?.length)}
            className={inputBase}
          />
          {fieldErrors.phone?.[0] && (
            <p className={errorText}>{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-company`} className={labelBase}>
            Company
          </label>
          <input
            id={`${idPrefix}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name (optional)"
            value={form.company ?? ""}
            onChange={(e) => updateField("company", e.target.value)}
            aria-invalid={Boolean(fieldErrors.company?.length)}
            className={inputBase}
          />
          {fieldErrors.company?.[0] && (
            <p className={errorText}>{fieldErrors.company[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-interest`} className={labelBase}>
          Interested in
        </label>
        <select
          id={`${idPrefix}-interest`}
          name="interestedIn"
          value={form.interestedIn ?? ""}
          onChange={(e) => updateField("interestedIn", e.target.value)}
          className={inputBase}
        >
          {siteConfig.enquiryInterests.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelBase}>
          Message <span className="text-brand-text">*</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          rows={compact ? 3 : 5}
          placeholder="Tell us what equipment, fabrication, or support you need..."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message?.length)}
          className={inputBase}
        />
        {fieldErrors.message?.[0] && (
          <p className={errorText}>{fieldErrors.message[0]}</p>
        )}
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-2.5 rounded-lg border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-3 text-sm text-[var(--error-fg)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-brand w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending enquiry…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send enquiry
          </>
        )}
      </button>
    </form>
  );
}
