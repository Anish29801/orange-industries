import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { EnquireButton } from "@/components/enquiry/EnquireButton";
import { industrialImages } from "@/content/images";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore industrial product categories from Orange Industries including machinery, fabrication, automation, material handling, precision tooling, and site safety.",
  openGraph: {
    title: "Products | Orange Industries",
    description:
      "Explore industrial product categories from Orange Industries and submit a direct enquiry for your specification.",
    url: "/products",
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-border bg-background-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
            Products
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Industrial product categories built for everyday reliability.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Browse our core focus areas below and select{" "}
            <strong className="font-semibold text-foreground">Enquire</strong> on
            any category to share specifications or request availability.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.products.map((product) => {
            const img = industrialImages[product.imageKey];
            return (
              <article
                id={product.id}
                key={product.id}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-background-soft">
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-extrabold text-foreground">
                    {product.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {product.summary}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 text-sm text-foreground/90">
                    {product.details.map((detail) => (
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
                    <EnquireButton interest={product.name} className="btn-brand w-full">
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
