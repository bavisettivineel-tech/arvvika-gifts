import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/products/$id")({
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { id } = Route.useParams();
  
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="pt-10 pb-20 mx-auto max-w-7xl px-4 md:px-8">
        <h1 className="font-display font-bold text-4xl text-[color:var(--color-charcoal)] mb-8">Product Detail</h1>
        <p className="font-serif-italic text-lg text-[color:var(--color-text-muted)]">Product details for ID: {id}</p>
      </main>
      <Footer />
    </div>
  );
}
