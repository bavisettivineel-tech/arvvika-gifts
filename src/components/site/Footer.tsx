import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Instagram, MessageCircle, Facebook, Youtube, Phone, Mail, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Combo Deals", to: "/products" },
  { label: "Track Order", to: "/track" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
] as const;

const supportLinks = [
  { label: "FAQ", to: "/faq" },
  { label: "Return Policy", to: "/return-policy" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Shipping Policy", to: "/shipping-policy" },
] as const;

const socials = [
  { Icon: Instagram, href: "https://instagram.com/aarvikagiiftarticles", label: "Instagram" },
  { Icon: MessageCircle, href: "https://wa.me/917396223903", label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="bg-[color:var(--color-charcoal)] text-[color:var(--color-cream)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Logo variant="light" />
          <p className="mt-5 font-serif-italic text-white/70 leading-relaxed">
            Where every gift tells your story. Handcrafted in India, delivered with love across the country.
          </p>
          <div className="flex gap-3 mt-6">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="size-10 grid place-items-center rounded-full border border-white/20 hover:bg-[color:var(--color-rose)] hover:border-[color:var(--color-rose)] transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-lg text-[color:var(--color-gold)] mb-5">Quick Links</h4>
          <ul className="space-y-3 font-body">
            {quickLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="text-white/80 hover:text-[color:var(--color-gold)] transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-display font-bold text-lg text-[color:var(--color-gold)] mb-5">Support</h4>
          <ul className="space-y-3 font-body">
            {supportLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="text-white/80 hover:text-[color:var(--color-gold)] transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold text-lg text-[color:var(--color-gold)] mb-5">Reach Us</h4>
          <ul className="space-y-3 font-body text-white/80">
            <li className="flex items-start gap-2">
              <Phone className="size-4 text-[color:var(--color-gold)] mt-1 shrink-0" />
              <a href="tel:+917396223903" className="hover:text-[color:var(--color-gold)]">+91 73962 23903</a>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="size-4 text-[color:var(--color-gold)] mt-1 shrink-0" />
              <a href="https://wa.me/917396223903" target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--color-gold)]">WhatsApp: +91 73962 23903</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="size-4 text-[color:var(--color-gold)] mt-1 shrink-0" />
              <a href="mailto:aarvikagiiftarticles@gmail.com" className="hover:text-[color:var(--color-gold)]">aarvikagiiftarticles@gmail.com</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="size-4 text-[color:var(--color-gold)] mt-1 shrink-0" />
              <span>D NO - 3-19, Chillangi Rd, near GUBBALAMMA TALLI TEMPLE, Kirlampudi, Chillangi, Andhra Pradesh 533431</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="size-4 text-[color:var(--color-gold)] mt-1 shrink-0" />
              <span>Mon–Sat: 10AM–8PM • Sun: 11AM–6PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 flex flex-col md:flex-row gap-3 justify-between items-center text-sm text-white/60 font-body">
          <span>© {new Date().getFullYear()} AARVIKA GIFT ARTICLES. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-[color:var(--color-gold)] transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-[color:var(--color-gold)] transition-colors">Terms</Link>
            <Link to="/return-policy" className="hover:text-[color:var(--color-gold)] transition-colors">Returns</Link>
            <span className="font-serif-italic">Made with ♥ in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
