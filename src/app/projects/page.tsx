import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { EnquireButton } from "@/components/enquiry/EnquireButton";
import {
  FlipbookGallery,
  type FlipbookProject,
} from "@/components/gallery/3d/FlipbookGallery";
import { industrialImages } from "@/content/images";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore featured projects and developments from Orange Industries in an interactive 3D flipbook showcase.",
  openGraph: {
    title: "Projects | Orange Industries",
    description:
      "Browse Orange Industries projects in our interactive 3D flipbook and send a direct enquiry.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  const flipbookProjects: FlipbookProject[] = siteConfig.projects.map(
    (project) => {
      const img = industrialImages[project.imageKey];
      return {
        id: project.id,
        name: project.name,
        summary: project.summary,
        details: project.details,
        imageUrl: img.url,
        imageAlt: img.alt,
      };
    }
  );

  return (
    <>
      <section className="border-b border-border bg-background-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
            Projects
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Featured projects &amp; architectural developments.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Flip through our interactive 3D project book below, or browse every
            category card and click{" "}
            <strong className="font-semibold text-foreground">Enquire</strong> to
            discuss your requirement.
          </p>
        </div>
      </section>

      {/* Interactive 3D Flipbook adapted from Anish29801/3d_animations */}
      <section
        aria-label="Interactive 3D project flipbook"
        className="border-b border-border bg-background py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <FlipbookGallery projects={flipbookProjects} />
        </div>
      </section>

      {/* Spacious 2-column project cards */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
            All Categories
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Explore every project focus area.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {siteConfig.projects.map((project) => {
            const img = industrialImages[project.imageKey];
            return (
              <article
                id={project.id}
                key={project.id}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-soft">
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 text-sm text-foreground/90">
                    {project.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-text"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <EnquireButton interest={project.name} className="btn-brand w-full">
                      Enquire
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </EnquireButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
