import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Globe, Linkedin, Instagram, Facebook } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { mainNav } from "@/lib/data/nav";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();
  const websiteLabel = siteConfig.url.replace(/^https?:\/\/(www\.)?/, "");

  const socialLinks = [
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
    { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
  ].filter((link) => link.href);

  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="relative block h-14 w-56 sm:h-16 sm:w-64">
            <Image
              src="/images/brand/logo-footer.png"
              alt={siteConfig.name}
              fill
              className="object-contain object-left"
              sizes="256px"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">
            {siteConfig.tagline}
          </p>
          {socialLinks.length > 0 && (
            <div className="mt-6 flex gap-4">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${label}`}
                  className="text-paper/60 transition-colors hover:text-gold-light"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <nav aria-label="Footer navigation">
          <p className="text-xs font-medium uppercase tracking-widest2 text-gold-light">
            Sitemap
          </p>
          <ul className="mt-4 space-y-3">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-paper/70 hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Ecosystem navigation">
          <p className="text-xs font-medium uppercase tracking-widest2 text-gold-light">
            Business ecosystem
          </p>
          <ul className="mt-4 space-y-3">
            {mainNav
              .find((link) => link.href === "/ecosystem")
              ?.children?.map((child) => (
                <li key={child.href}>
                  <Link href={child.href} className="text-sm text-paper/70 hover:text-paper">
                    {child.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest2 text-gold-light">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-paper/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-paper">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-paper">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Globe className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <a
                href={siteConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
              >
                {websiteLabel}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-paper/10">
        <Container className="py-6 text-center text-xs text-paper/50 sm:text-left">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
