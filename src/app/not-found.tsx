import Image from "next/image";
import Link from "next/link";
import { SuppressAutoEnquiryPopup } from "@/components/enquiry/EnquiryProvider";
import { industrialImages } from "@/content/images";
import { siteConfig } from "@/content/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24 lg:px-8">
      <SuppressAutoEnquiryPopup />

      <div className="logo-panel mb-6">
        <Image
          src="/logo.png"
          alt={siteConfig.name}
          width={1495}
          height={547}
          className="h-10 w-auto sm:h-12"
        />
      </div>

      <p className="text-sm font-extrabold tracking-widest text-brand-text uppercase">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-lg text-base text-muted">
        The page you requested could not be located or may have moved. Head back
        to our main page or get in touch with our team directly.
      </p>

      <div className="relative mt-8 aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface">
        <Image
          src={industrialImages.grinding.url}
          alt={industrialImages.grinding.alt}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link href="/" className="btn-brand">
          Return home
        </Link>
        <Link href="/contact" className="btn-secondary">
          Contact us
        </Link>
      </div>
    </section>
  );
}
