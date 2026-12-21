import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number must be 30 characters or fewer.")
    .regex(/^[+()\d\s-]+$/, "Phone number contains invalid characters."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  interestedIn: z
    .string()
    .trim()
    .max(120, "Selection must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least a short note about your enquiry.")
    .max(2000, "Message must be 2000 characters or fewer."),
  /** Honeypot field — real visitors leave this empty. */
  website: z.string().max(200).optional().or(z.literal("")),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export type EnquiryFieldErrors = Partial<
  Record<keyof EnquiryPayload, string[]>
>;

export interface EnquirySuccessData {
  id: string;
  message: string;
}

export interface EnquiryErrorResponse {
  error: string;
  fieldErrors?: EnquiryFieldErrors;
}
