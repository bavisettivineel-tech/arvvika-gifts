import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Heart, Star, Truck, Shield, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Aarvika Gift Articles" },
      { name: "description", content: "Learn about Aarvika Gift Articles — our story, our values, and our passion for creating personalised, handcrafted gifts." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[color:var(--color-charcoal)] text-white py-24 px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-serif font-semibold text-white/60 hover:text-[color:var(--color-gold)] transition-colors mb-8">
              <ArrowLeft className="size-4" /> Back to Home
            </Link>
            <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
              Where Every Gift <br />
              <span className="text-[color:var(--color-gold)]">Tells Your Story</span>
            </h1>
            <p className="font-serif text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              At Aarvika Gift Articles, we believe that the most meaningful presents are those that carry a piece of the giver's heart. Every product we create is crafted with passion, precision, and love — right here in India.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="mx-auto max-w-5xl px-4 md:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-serif-italic text-[color:var(--color-rose)] text-lg">Our Story</span>
              <h2 className="font-display text-3xl font-bold text-[color:var(--color-charcoal)] mt-2 mb-5">
                Born from a Passion for Personalisation
              </h2>
              <p className="font-serif text-[color:var(--color-charcoal)]/70 leading-relaxed mb-4">
                Founded in Kirlampudi, Aarvika Gift Articles started as a small workshop with a big dream — to make every celebration more personal, more meaningful, and more memorable.
              </p>
              <p className="font-serif text-[color:var(--color-charcoal)]/70 leading-relaxed mb-4">
                From photo frames and LED name boards to magic mirror lamps and custom mugs, every product is made-to-order with the finest materials and artisanal craftsmanship. We take pride in turning your memories and ideas into tangible, treasured gifts.
              </p>
              <p className="font-serif text-[color:var(--color-charcoal)]/70 leading-relaxed">
                Today, we serve customers across India and bring smiles to celebrations big and small — birthdays, weddings, anniversaries, festivals, and everything in between.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "5000+", label: "Happy Customers" },
                { value: "50+", label: "Product Variants" },
                { value: "4.9★", label: "Average Rating" },
                { value: "Pan India", label: "Delivery" },
              ].map(({ value, label }) => (
                <div key={label} className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-6 text-center">
                  <p className="font-display text-3xl font-bold text-[color:var(--color-rose)] mb-1">{value}</p>
                  <p className="font-serif text-sm text-[color:var(--color-charcoal)]/60">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-white py-20 px-4">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <span className="font-serif-italic text-[color:var(--color-rose)] text-lg">Why Choose Us</span>
              <h2 className="font-display text-3xl font-bold text-[color:var(--color-charcoal)] mt-2">Our Promises to You</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Heart, title: "Made with Love", desc: "Every item is crafted by hand with careful attention to detail and genuine care." },
                { icon: Star, title: "Premium Quality", desc: "We use only the finest materials to ensure your gift looks perfect and lasts forever." },
                { icon: Truck, title: "Pan India Delivery", desc: "Fast and secure delivery to every corner of India, packaged beautifully." },
                { icon: Shield, title: "100% Satisfaction", desc: "Not happy? We'll fix it or replace it — no questions asked." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-2xl border border-[color:var(--color-border)] p-6 text-center bg-[color:var(--color-cream)]">
                  <div className="inline-flex size-14 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-4">
                    <Icon className="size-7 text-[color:var(--color-rose)]" />
                  </div>
                  <h3 className="font-display font-bold text-[color:var(--color-charcoal)] mb-2">{title}</h3>
                  <p className="font-serif text-sm text-[color:var(--color-charcoal)]/60">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[color:var(--color-charcoal)] mb-4">Ready to Create Something Special?</h2>
            <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-8">Browse our full collection of personalised gifts and find the perfect one for your next occasion.</p>
            <Link
              to="/products"
              className="inline-block px-10 py-4 rounded-full bg-[color:var(--color-rose)] text-white font-serif font-semibold tracking-widest uppercase text-sm hover:bg-[color:var(--color-rose)]/90 transition-colors"
            >
              Shop All Products
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
