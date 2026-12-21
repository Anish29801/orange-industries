import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  enquirySchema,
  type EnquiryErrorResponse,
  type EnquirySuccessData,
} from "@/types/enquiry";
import { checkRateLimit, getClientIp } from "@/utils/rateLimit";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function errorJson(body: EnquiryErrorResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`enquiry:${ip}`, 5, 15 * 60 * 1000);

  if (!limit.allowed) {
    return errorJson(
      {
        error: `Too many enquiries submitted. Please wait ${limit.retryAfterSeconds} seconds and try again.`,
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return errorJson({ error: "Invalid request payload." }, 400);
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return errorJson(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      400
    );
  }

  const data = parsed.data;

  // Reject automated submissions that populate the hidden honeypot field.
  if (data.website && data.website.trim().length > 0) {
    return errorJson({ error: "Unable to process this enquiry." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();

  // Never report success if email delivery is not configured.
  if (!apiKey || !toEmail || !fromEmail) {
    return errorJson(
      {
        error:
          "Enquiry email delivery is not configured on this server yet. Please try again later.",
      },
      503
    );
  }

  const company = data.company || "Not provided";
  const interestedIn = data.interestedIn || "General Enquiry";

  const textBody = [
    `New website enquiry for Orange Industries`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Company: ${company}`,
    `Interested in: ${interestedIn}`,
    ``,
    `Message:`,
    data.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #17171A; line-height: 1.5; max-width: 600px;">
      <h2 style="color: #FD5200; margin: 0 0 16px;">New Orange Industries Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: bold; width: 140px;">Name:</td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${escapeHtml(company)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Interested in:</td><td>${escapeHtml(interestedIn)}</td></tr>
      </table>
      <div style="background: #FFF6F0; border-left: 4px solid #FD5200; padding: 12px 16px; border-radius: 4px;">
        <p style="margin: 0 0 6px; font-weight: bold;">Message:</p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    </div>
  `.trim();

  try {
    const resend = new Resend(apiKey);
    const { data: sent, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `Enquiry: ${interestedIn} — ${data.name}`,
      text: textBody,
      html: htmlBody,
    });

    if (error || !sent?.id) {
      return errorJson(
        {
          error:
            "We could not deliver your enquiry email right now. Please try again shortly.",
        },
        502
      );
    }

    const payload: { data: EnquirySuccessData } = {
      data: {
        id: sent.id,
        message: "Thank you — your enquiry has been sent to Orange Industries.",
      },
    };
    return NextResponse.json(payload, { status: 200 });
  } catch {
    return errorJson(
      {
        error:
          "An unexpected error occurred while sending your enquiry. Please try again.",
      },
      502
    );
  }
}
