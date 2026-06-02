import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/products/")({
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="pt-10 pb-20 mx-auto max-w-7xl px-4 md:px-8">
        <h1 className="font-display font-bold text-4xl text-[color:var(--color-charcoal)] mb-8">All Products</h1>
        <p className="font-serif-italic text-lg text-[color:var(--color-text-muted)]">Product listing coming soon.</p>
      </main>
      <Footer />
    </div>
  );
}
