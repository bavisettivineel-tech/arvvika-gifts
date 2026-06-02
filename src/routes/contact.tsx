import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Aarvika Gift Articles" },
      { name: "description", content: "Get in touch with Aarvika Gift Articles for custom orders, bulk gifting and queries. Call +91 73962 23903." },
      { property: "og:title", content: "Contact Aarvika Gift Articles" },
      { property: "og:description", content: "Call +91 73962 23903 or WhatsApp us for custom gifts." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <SectionHeading eyebrow="We'd love to hear from you" title="Let's create something magical" subtitle="Reach out for custom gifts, bulk orders, or just to say hi." />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { Icon: Phone, label: "Call us", value: "+91 73962 23903", href: "tel:+917396223903" },
              { Icon: MessageCircle, label: "WhatsApp", value: "+91 73962 23903", href: "https://wa.me/917396223903" },
              { Icon: Mail, label: "Email", value: "aarvikagiiftarticles@gmail.com", href: "mailto:aarvikagiiftarticles@gmail.com" },
              { Icon: Instagram, label: "Instagram", value: "@aarvikagiiftarticles", href: "https://instagram.com/aarvikagiiftarticles" },
              { Icon: MapPin, label: "Visit", value: "Kirlampudi, Chillangi, Andhra Pradesh 533431" },
              { Icon: Clock, label: "Hours", value: "Mon–Sat 10AM–8PM • Sun 11AM–6PM" },
            ].map((c) => {
              const Wrap: any = c.href ? "a" : "div";
              return (
                <Wrap
                  key={c.label}
                  {...(c.href ? { href: c.href, target: c.href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : {})}
                  className="bg-white rounded-2xl p-6 shadow-card hover:shadow-hover hover:border-[color:var(--color-gold)] border border-[color:var(--color-border)] transition-all flex items-start gap-4"
                >
                  <div className="size-12 rounded-full bg-gold-grad grid place-items-center shrink-0 shadow-gold">
                    <c.Icon className="size-5 text-[color:var(--color-charcoal)]" />
                  </div>
                  <div>
                    <div className="font-serif-italic text-xs uppercase tracking-widest text-[color:var(--color-gold)]">{c.label}</div>
                    <div className="font-display font-semibold text-lg text-[color:var(--color-charcoal)] mt-1">{c.value}</div>
                  </div>
                </Wrap>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
