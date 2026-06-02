import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Heart, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist — Aarvika Gift Articles" },
      { name: "description", content: "View and manage your saved wishlist items at Aarvika Gift Articles." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 md:px-8 py-16">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <Link to="/" className="flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors">
            <ArrowLeft className="size-4" /> Back to Home
          </Link>
        </div>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-2">Your Wishlist</h1>
        <p className="text-[color:var(--color-charcoal)]/60 font-serif mb-10">0 items saved</p>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-24 gap-6 bg-white rounded-2xl shadow-card border border-[color:var(--color-border)]">
          <div className="size-24 rounded-full bg-[color:var(--color-rose-pale)] grid place-items-center">
            <Heart className="size-12 text-[color:var(--color-rose)]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[color:var(--color-charcoal)]">Your wishlist is empty</h2>
          <p className="font-serif text-[color:var(--color-charcoal)]/60 text-center max-w-sm">
            Save your favourite items and come back to them later. Start exploring our handcrafted gift collection!
          </p>
          <Link
            to="/products"
            className="mt-2 px-8 py-3 rounded-full bg-[color:var(--color-rose)] text-white font-serif font-semibold tracking-widest uppercase text-sm hover:bg-[color:var(--color-rose)]/90 transition-colors"
          >
            Explore Products
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
