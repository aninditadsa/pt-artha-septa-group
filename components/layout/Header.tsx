"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { mainNav } from "@/lib/data/nav";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-ink/10 bg-paper/90 backdrop-blur-md"
          : "border-transparent bg-paper"
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="relative flex h-10 w-44 shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:w-52"
        >
          <Image
            src="/images/brand/logo-full.png"
            alt={siteConfig.name}
            fill
            priority
            className="object-contain object-left"
            sizes="220px"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {mainNav.map((link) =>
            link.children ? (
              <div key={link.href} className="group relative">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-charcoal transition-colors hover:text-gold-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-haspopup="true"
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <div className="invisible absolute left-1/2 top-full z-20 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="rounded-sm border border-ink/10 bg-paper p-2 shadow-lg shadow-ink/5">
                    <li>
                      <Link
                        href={link.href}
                        className="block rounded-sm px-4 py-2 text-sm font-medium text-gold-deep hover:bg-paper-soft"
                      >
                        View full ecosystem
                      </Link>
                    </li>
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-sm px-4 py-2 text-sm text-charcoal hover:bg-paper-soft"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal transition-colors hover:text-gold-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-charcoal lg:inline-flex"
        >
          Talk to us
        </Link>

        <button
          className="inline-flex items-center justify-center rounded-sm p-2 text-charcoal lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-ink/10 bg-paper lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {mainNav.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-sm px-2 py-3 text-base font-medium text-charcoal"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="ml-4 flex flex-col border-l border-ink/10 pl-4">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="py-2 text-sm text-mist hover:text-gold-deep"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
