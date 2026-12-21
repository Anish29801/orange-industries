"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Quote, RefreshCw, Star } from "lucide-react";

interface RandomUserApiResult {
  gender: "male" | "female";
  name: {
    first: string;
    last: string;
  };
  location: {
    city: string;
    country: string;
  };
  picture: {
    large: string;
  };
}

interface RandomUserApiResponse {
  results?: RandomUserApiResult[];
}

interface TestimonialEntry {
  id: string;
  name: string;
  gender: "male" | "female";
  location: string;
  avatarUrl: string | null;
  role: string;
  quote: string;
}

const SAMPLE_QUOTES = [
  {
    role: "Operations Lead",
    quote:
      "Clear communication from the very first enquiry. Our requirements were reviewed carefully and the proposed timeline stayed realistic throughout.",
  },
  {
    role: "Facilities Coordinator",
    quote:
      "Dependable follow-through and straightforward answers at every step. Working directly with the team kept coordination simple for our staff.",
  },
  {
    role: "Project Manager",
    quote:
      "Practical recommendations without unnecessary complexity. Everything arrived well organized and matched what we discussed upfront.",
  },
] as const;

const FALLBACK_PROFILES: TestimonialEntry[] = [
  {
    id: "fallback-1",
    name: "Hannah Carter",
    gender: "female",
    location: "Austin, United States",
    avatarUrl: null,
    role: SAMPLE_QUOTES[0].role,
    quote: SAMPLE_QUOTES[0].quote,
  },
  {
    id: "fallback-2",
    name: "Daniel Brooks",
    gender: "male",
    location: "Toronto, Canada",
    avatarUrl: null,
    role: SAMPLE_QUOTES[1].role,
    quote: SAMPLE_QUOTES[1].quote,
  },
  {
    id: "fallback-3",
    name: "Priya Nair",
    gender: "female",
    location: "Melbourne, Australia",
    avatarUrl: null,
    role: SAMPLE_QUOTES[2].role,
    quote: SAMPLE_QUOTES[2].quote,
  },
];

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

async function fetchRandomTestimonials(
  signal?: AbortSignal
): Promise<TestimonialEntry[]> {
  const res = await fetch(
    "https://randomuser.me/api/?results=3&nat=us,gb,au,ca&inc=name,gender,picture,location",
    { signal, cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = (await res.json()) as RandomUserApiResponse;
  const people = data.results;
  if (!Array.isArray(people) || people.length < 3) {
    throw new Error("Insufficient results from randomuser.me");
  }

  return people.slice(0, 3).map((person, index) => {
    const fullName = `${person.name.first} ${person.name.last}`.trim();
    const template = SAMPLE_QUOTES[index] ?? SAMPLE_QUOTES[0];
    return {
      id: `${person.gender}-${fullName}-${index}`,
      name: fullName,
      gender: person.gender,
      location: `${person.location.city}, ${person.location.country}`,
      avatarUrl: person.picture?.large || null,
      role: template.role,
      quote: template.quote,
    };
  });
}

export function Testimonials() {
  const [items, setItems] = useState<TestimonialEntry[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const loadProfiles = useCallback(async (signal?: AbortSignal) => {
    try {
      const next = await fetchRandomTestimonials(signal);
      if (signal?.aborted) return;
      setItems(next);
      setIsFallback(false);
    } catch {
      if (signal?.aborted) return;
      setItems(FALLBACK_PROFILES);
      setIsFallback(true);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchRandomTestimonials(controller.signal)
      .then((next) => {
        if (controller.signal.aborted) return;
        setItems(next);
        setIsFallback(false);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setItems(FALLBACK_PROFILES);
        setIsFallback(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  function handleRefresh() {
    setLoading(true);
    void loadProfiles();
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-border bg-background-soft py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-brand-text uppercase">
              Client Perspectives
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              What teams appreciate about working with us.
            </h2>
            <p className="mt-2.5 text-sm text-muted">
              {isFallback
                ? "Placeholder sample profiles shown offline — replace with verified client quotes before launch."
                : "Sample profiles loaded live from randomuser.me with gender-matched names and portraits."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-bold tracking-wide text-foreground uppercase transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-text disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            {loading ? "Loading…" : "Refresh profiles"}
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items === null
            ? [0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  aria-hidden="true"
                  className="flex min-h-[260px] animate-pulse flex-col justify-between rounded-2xl border border-border bg-surface p-7"
                >
                  <div className="space-y-3">
                    <div className="h-4 w-24 rounded bg-background-soft" />
                    <div className="h-3.5 w-full rounded bg-background-soft" />
                    <div className="h-3.5 w-11/12 rounded bg-background-soft" />
                    <div className="h-3.5 w-3/4 rounded bg-background-soft" />
                  </div>
                  <div className="mt-6 flex items-center gap-3.5">
                    <div className="h-14 w-14 rounded-full bg-background-soft" />
                    <div className="space-y-2">
                      <div className="h-3.5 w-28 rounded bg-background-soft" />
                      <div className="h-3 w-36 rounded bg-background-soft" />
                    </div>
                  </div>
                </div>
              ))
            : items.map((entry) => (
                <article
                  key={entry.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-shadow hover:shadow-lg sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-brand"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-6 w-6 text-brand/35"
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    &ldquo;{entry.quote}&rdquo;
                  </blockquote>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-border pt-5">
                    {entry.avatarUrl ? (
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-brand/30 bg-background-soft">
                        <Image
                          src={entry.avatarUrl}
                          alt={`Portrait of ${entry.name}`}
                          fill
                          unoptimized
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-brand/30 bg-brand-soft text-sm font-extrabold text-brand-text"
                      >
                        {getInitials(entry.name)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-foreground sm:text-base">
                        {entry.name}
                      </p>
                      <p className="truncate text-xs font-medium text-muted">
                        {entry.role} · {entry.location}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
