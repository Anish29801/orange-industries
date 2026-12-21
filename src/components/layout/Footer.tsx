"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { isTodo, siteConfig, type SocialPlatform } from "@/content/site";

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
}

export function Footer() {
  const { openEnquiry } = useEnquiry();
  const year = new Date().getFullYear();

  const { address, phone, email, hours } = siteConfig.contact;
  const visibleSocials = siteConfig.socials.filter((item) => !isTodo(item.url));
  const hasContactDetails =
    !isTodo(address) || !isTodo(phone) || !isTodo(email) || !isTodo(hours);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-fg)]">
      {/* 1. Call-to-action strip */}
      <div className="border-b border-[var(--footer-border)] bg-[var(--footer-surface)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#ff8b52] uppercase">
              Ready to talk?
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {siteConfig.home.ctaTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="btn-brand shrink-0"
          >
            Enquire now
          </button>
        </div>
      </div>

      {/* 2–7. Detailed footer grid */}
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* 2. Logo on white panel & description */}
        <div className="lg:col-span-4">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="logo-panel-always"
          >
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={1495}
              height={547}
              className="h-9 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--footer-muted)]">
            {siteConfig.shortDescription}
          </p>

          {/* 7. Social links (rendered only when real URLs are configured) */}
          {visibleSocials.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2.5" aria-label="Social links">
              {visibleSocials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--footer-border)] bg-[var(--footer-surface)] text-[var(--footer-fg)] transition-colors hover:border-[#fd5200] hover:bg-[#fd5200] hover:text-white"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* 3. Quick links */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold tracking-wide text-white uppercase">
            Quick links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--footer-muted)]">
            {siteConfig.navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Project categories */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold tracking-wide text-white uppercase">
            Projects
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--footer-muted)]">
            {siteConfig.projects.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/projects#${project.id}`}
                  className="transition-colors hover:text-white"
                >
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 5. Services */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold tracking-wide text-white uppercase">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--footer-muted)]">
            {siteConfig.services.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 6. Contact details (hide any TODO: link) */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold tracking-wide text-white uppercase">
            Contact
          </h3>
          {hasContactDetails ? (
            <ul className="mt-4 space-y-3 text-sm text-[var(--footer-muted)]">
              {!isTodo(address) && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8b52]" aria-hidden="true" />
                  <span>{address}</span>
                </li>
              )}
              {!isTodo(phone) && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#ff8b52]" aria-hidden="true" />
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                </li>
              )}
              {!isTodo(email) && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#ff8b52]" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all transition-colors hover:text-white"
                  >
                    {email}
                  </a>
                </li>
              )}
              {!isTodo(hours) && (
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8b52]" aria-hidden="true" />
                  <span>{hours}</span>
                </li>
              )}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-[var(--footer-muted)]">
              Direct contact details are being finalized. Please use our{" "}
              <Link
                href="/contact"
                className="font-semibold text-white underline underline-offset-4 hover:text-[#ff8b52]"
              >
                enquiry form
              </Link>{" "}
              to reach us.
            </p>
          )}
        </div>
      </div>

      {/* 8. Bottom bar */}
      <div className="border-t border-[var(--footer-border)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-sm text-[var(--footer-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. Owner: {siteConfig.owner}.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--footer-border)] bg-[var(--footer-surface)] px-3.5 py-2 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:border-[#fd5200] hover:bg-[#fd5200]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
