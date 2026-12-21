import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Cog, Layers, ShieldCheck, Truck, Wrench } from "lucide-react";
import { EnquireButton } from "@/components/enquiry/EnquireButton";
import { GlobeGallery } from "@/components/gallery/3d/GlobeGallery";
import { globeImages, industrialImages } from "@/content/images";
import { siteConfig, type ServiceItem } from "@/content/site";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-brand-text";
  switch (icon) {
    case "cog":
      return <Cog className={cls} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "truck":
      return <Truck className={cls} aria-hidden="true" />;
    case "clipboard":
      return <ClipboardCheck className={cls} aria-hidden="true" />;
  }
}

export default function HomePage() {
  const highlights = siteConfig.services.slice(0, 3);

  return (
    <>
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-border bg-background-soft">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center rounded-full border border-brand/25 bg-brand-soft px-3.5 py-1 text-xs font-bold tracking-wider text-brand-text uppercase">
              {siteConfig.home.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {siteConfig.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <EnquireButton>
                Enquire now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EnquireButton>
              <Link href="/products" className="btn-secondary">
                Explore products
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-border bg-surface sm:aspect-[4/3]"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <Image
                src={industrialImages.hero.url}
                alt={industrialImages.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company introduction */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={industrialImages.aboutWorkshop.url}
                alt={industrialImages.aboutWorkshop.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              {siteConfig.home.introEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {siteConfig.home.introTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.home.introBody}
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-base font-bold text-foreground underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand-text"
              >
                Learn more about us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Product Globe showcase (the sole 3D animation on the site) */}
      <section className="border-y border-border bg-background-soft py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              {siteConfig.home.globeEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {siteConfig.home.globeTitle}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              {siteConfig.home.globeSubtitle}
            </p>
          </div>

          <div className="mt-8">
            <GlobeGallery images={globeImages} />
          </div>
        </div>
      </section>

      {/* Service highlights */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              {siteConfig.home.servicesEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {siteConfig.home.servicesTitle}
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-foreground underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand-text"
          >
            View all services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((service) => (
            <article
              key={service.id}
              className="flex flex-col rounded-2xl border border-border bg-surface p-7 transition-shadow hover:shadow-lg"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft">
                <ServiceIcon icon={service.icon} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-background-soft p-8 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {siteConfig.home.ctaTitle}
            </h2>
            <p className="mt-2.5 text-base text-muted">
              {siteConfig.home.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <EnquireButton>Enquire now</EnquireButton>
            <Link href="/contact" className="btn-secondary">
              Contact page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
