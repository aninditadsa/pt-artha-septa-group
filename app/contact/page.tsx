import { Metadata } from "next";
import { Mail, Phone, Globe, MessageCircle, Handshake, TrendingUp, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Contact us",
  description: `Get in touch with ${siteConfig.name} — phone, email, and WhatsApp.`,
  path: "/contact",
});

const reachOutReasons = [
  { icon: Handshake, label: "Collaboration" },
  { icon: TrendingUp, label: "Investment opportunities" },
  { icon: Lightbulb, label: "Strategic inquiries" },
];

export default function ContactPage() {
  const whatsappMessage = encodeURIComponent(
    `Hello ${siteConfig.name}, I'd like to get in touch.`
  );
  const websiteLabel = siteConfig.url.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHeader
        eyebrow="Contact"
        title="Let's build together"
        description="Contact us for collaboration, investment opportunities, and strategic inquiries — our team responds within one business day."
      />

      <section className="py-20">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <aside className="lg:col-span-2">
            <div className="space-y-6 rounded-sm border border-ink/10 bg-paper-soft p-8">
              <div className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Phone</p>
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="mt-1 block text-sm text-mist hover:text-gold-deep"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 block break-all text-sm text-mist hover:text-gold-deep"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-charcoal">WhatsApp</p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-mist hover:text-gold-deep"
                  >
                    Start a chat
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Website</p>
                  <a
                    href={siteConfig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-mist hover:text-gold-deep"
                  >
                    {websiteLabel}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-sm border border-ink/10 p-8">
              <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                Reach out about
              </p>
              <ul className="mt-4 space-y-4">
                {reachOutReasons.map((reason) => (
                  <li key={reason.label} className="flex items-center gap-3">
                    <reason.icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                    <span className="text-sm text-charcoal">{reason.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
