import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Gauge, Handshake, ShieldCheck, Target } from "lucide-react";
import { EnquireButton } from "@/components/enquiry/EnquireButton";
import { industrialImages } from "@/content/images";
import { isTodo, siteConfig, type ValueItem } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Orange Industries, our mission, core values, and a message from owner David Smith.",
  openGraph: {
    title: "About | Orange Industries",
    description:
      "Learn about Orange Industries, our mission, core values, and a message from owner David Smith.",
    url: "/about",
  },
};

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  const cls = "h-5 w-5 text-brand-text";
  switch (icon) {
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "target":
      return <Target className={cls} aria-hidden="true" />;
    case "handshake":
      return <Handshake className={cls} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={cls} aria-hidden="true" />;
  }
}

export default function AboutPage() {
  const storyParagraphs = siteConfig.about.storyParagraphs.filter(
    (paragraph) => !isTodo(paragraph)
  );

  return (
    <>
      {/* Page header */}
      <section className="border-b border-border bg-background-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
            {siteConfig.about.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {siteConfig.about.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.about.lead}
          </p>
        </div>
      </section>

      {/* Story & mission */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
              {siteConfig.about.storyTitle}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              {storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-brand/25 bg-brand-soft p-6">
              <h3 className="text-lg font-extrabold text-foreground">
                {siteConfig.about.missionTitle}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-foreground/90">
                {siteConfig.about.missionBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-surface">
              <Image
                src={industrialImages.structuralSteel.url}
                alt={industrialImages.structuralSteel.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="border-y border-border bg-background-soft py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              How we work
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Our values
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.about.values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft">
                  <ValueIcon icon={value.icon} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Message from David Smith */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-border bg-white">
              <Image
                src="/ceo-david-smith.png"
                alt="Portrait of David Smith, owner of Orange Industries"
                width={800}
                height={800}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              Leadership
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
              {siteConfig.about.ownerMessage.heading}
            </h2>
            <p className="mt-1 text-sm font-semibold text-muted">
              {siteConfig.about.ownerMessage.role}
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/90">
              {siteConfig.about.ownerMessage.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 text-base font-extrabold text-foreground">
              {siteConfig.about.ownerMessage.signature}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <EnquireButton>Start an enquiry</EnquireButton>
              <Link href="/products" className="btn-secondary">
                Browse products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
