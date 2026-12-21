import type { Metadata } from "next";
import Image from "next/image";
import {
  ClipboardCheck,
  Cog,
  Layers,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { EnquireButton } from "@/components/enquiry/EnquireButton";
import { industrialImages } from "@/content/images";
import { siteConfig, type ServiceItem } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Industrial equipment sourcing, custom fabrication coordination, maintenance support, facility planning, and delivery logistics from Orange Industries.",
  openGraph: {
    title: "Services | Orange Industries",
    description:
      "Industrial services and our straightforward four-step process at Orange Industries.",
    url: "/services",
  },
};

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

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-background-soft">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              Services
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Responsive support across every stage of your requirement.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              From early specification review to spare parts and scheduled
              delivery, our services keep industrial operations focused on work.
            </p>
            <div className="mt-7">
              <EnquireButton interest="Services & Consultation">
                Discuss a requirement
              </EnquireButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-surface">
              <Image
                src={industrialImages.automationRig.url}
                alt={industrialImages.automationRig.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => (
            <article
              id={service.id}
              key={service.id}
              className="flex scroll-mt-24 flex-col rounded-2xl border border-border bg-surface p-7 transition-shadow hover:shadow-lg"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft">
                <ServiceIcon icon={service.icon} />
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-foreground">
                {service.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Process timeline */}
      <section className="border-t border-border bg-background-soft py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              A straightforward process timeline
            </h2>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.processSteps.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-border bg-surface p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
