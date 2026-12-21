import type { Metadata } from "next";
import Image from "next/image";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { industrialImages } from "@/content/images";
import { isTodo, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send an enquiry to Orange Industries regarding industrial equipment, fabrication, or operational support.",
  openGraph: {
    title: "Contact | Orange Industries",
    description:
      "Get in touch with Orange Industries using our direct enquiry form.",
    url: "/contact",
  },
};

export default function ContactPage() {
  const { address, phone, email, hours, mapEmbedUrl } = siteConfig.contact;
  const hasAnyContact =
    !isTodo(address) || !isTodo(phone) || !isTodo(email) || !isTodo(hours);

  return (
    <>
      <section className="border-b border-border bg-background-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Send an enquiry to Orange Industries.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Tell us about your project, product interest, or operational
            requirement and our team will respond directly.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Enquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl font-extrabold text-foreground">
                Project & product enquiry
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Fields marked with <span className="text-brand-text">*</span> are
                required.
              </p>
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>

          {/* Contact details, image, and map area */}
          <div className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={industrialImages.logisticsAisle.url}
                alt={industrialImages.logisticsAisle.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            {!isTodo(siteConfig.googleFormUrl) && (
              <div className="rounded-2xl border border-brand/25 bg-brand-soft p-6">
                <h2 className="text-lg font-extrabold text-foreground">
                  Quick Google Form
                </h2>
                <p className="mt-1.5 text-sm text-foreground/90">
                  Prefer submitting via Google Forms? Open our enquiry form in a
                  new tab.
                </p>
                <a
                  href={siteConfig.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand mt-4 w-full sm:w-auto"
                >
                  Open Google Form
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-lg font-extrabold text-foreground">
                Direct contact details
              </h2>

              {hasAnyContact ? (
                <ul className="mt-4 space-y-3.5 text-sm text-muted">
                  {!isTodo(address) && (
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-text" aria-hidden="true" />
                      <span className="text-foreground">{address}</span>
                    </li>
                  )}
                  {!isTodo(phone) && (
                    <li className="flex items-center gap-3">
                      <Phone className="h-5 w-5 shrink-0 text-brand-text" aria-hidden="true" />
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className="font-semibold text-foreground hover:text-brand-text"
                      >
                        {phone}
                      </a>
                    </li>
                  )}
                  {!isTodo(email) && (
                    <li className="flex items-center gap-3">
                      <Mail className="h-5 w-5 shrink-0 text-brand-text" aria-hidden="true" />
                      <a
                        href={`mailto:${email}`}
                        className="break-all font-semibold text-foreground hover:text-brand-text"
                      >
                        {email}
                      </a>
                    </li>
                  )}
                  {!isTodo(hours) && (
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-text" aria-hidden="true" />
                      <span className="text-foreground">{hours}</span>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Published address, phone number, direct email, and business
                  hours are awaiting confirmation from {siteConfig.owner}. In the
                  meantime, please reach us using the enquiry form on this page.
                </p>
              )}
            </div>

            {/* Map area — shows neutral placeholder until address is confirmed. */}
            <div className="overflow-hidden rounded-2xl border border-border bg-background-soft">
              {!isTodo(mapEmbedUrl) ? (
                <iframe
                  title="Orange Industries location map"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
              ) : (
                <div className="flex h-48 flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-7 w-7 text-brand-text" aria-hidden="true" />
                  <p className="mt-2 text-sm font-bold text-foreground">
                    Location map pending
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-muted">
                    TODO: An interactive map will appear here once the confirmed
                    street address is added in site configuration.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
