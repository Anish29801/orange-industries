"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { siteConfig } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname;
  const drawerId = useId();

  useEffect(() => {
    if (!drawerOpen) return;

    document.body.classList.add("modal-open");
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDrawerPath(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="logo-panel shrink-0"
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={1495}
            height={547}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Desktop navigation — intentionally NO "Home" link. */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {siteConfig.navLinks.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-soft text-brand-text"
                    : "text-foreground hover:bg-background-soft hover:text-brand-text"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Theme toggle stays icon-only and visible on both desktop and mobile outside drawer. */}
          <ThemeToggle />

          <button
            type="button"
            onClick={() => openEnquiry()}
            className="btn-brand hidden min-h-[42px] px-5 py-2 text-sm sm:text-base md:inline-flex"
          >
            Enquire
          </button>

          <button
            type="button"
            onClick={() => setDrawerPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-brand hover:bg-brand-soft md:hidden"
          >
            {drawerOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile drawer */}
      {drawerOpen && (
        <div className="md:hidden">
          <div
            className="fixed inset-0 top-20 z-30 bg-black/45"
            aria-hidden="true"
            onClick={() => setDrawerPath(null)}
          />
          <nav
            id={drawerId}
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-20 z-40 border-b border-border bg-surface px-4 py-5 shadow-xl"
          >
            <ul className="flex flex-col gap-1.5">
              {siteConfig.navLinks.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setDrawerPath(null)}
                      className={`block rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                        active
                          ? "bg-brand-soft text-brand-text"
                          : "text-foreground hover:bg-background-soft"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => {
                  setDrawerPath(null);
                  openEnquiry();
                }}
                className="btn-brand w-full"
              >
                Enquire
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
