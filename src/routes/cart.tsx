import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Aarvika Gift Articles" },
      { name: "description", content: "Review the items in your shopping cart and proceed to checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleCheckout = () => {
    // Generate WhatsApp message
    let msg = `Hi Aarvika Gift Articles! I would like to place an order for:\n\n`;
    items.forEach((item, index) => {
      msg += `${index + 1}. ${item.name} - ₹${item.price} x ${item.quantity}\n`;
    });
    msg += `\n*Total: ₹${cartTotal}*\n\nPlease let me know the payment details and next steps.`;
    
    const encodedMsg = encodeURIComponent(msg);
    window.open(`https://wa.me/917396223903?text=${encodedMsg}`, "_blank");
    clearCart(); // Optional: clear cart after sending message
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 md:px-8 py-16">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <Link to="/" className="flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors">
            <ArrowLeft className="size-4" /> Continue Shopping
          </Link>
        </div>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-2">Your Cart</h1>
        <p className="text-[color:var(--color-charcoal)]/60 font-serif mb-10">{cartCount} items in your cart</p>

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 gap-6 bg-white rounded-2xl shadow-card border border-[color:var(--color-border)]">
            <div className="size-24 rounded-full bg-[color:var(--color-rose-pale)] grid place-items-center">
              <ShoppingBag className="size-12 text-[color:var(--color-rose)]" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[color:var(--color-charcoal)]">Your cart is empty</h2>
            <p className="font-serif text-[color:var(--color-charcoal)]/60 text-center max-w-sm">
              Looks like you haven't added anything yet. Browse our collection and find the perfect gift!
            </p>
            <Link
              to="/products"
              className="mt-2 px-8 py-3 rounded-full bg-[color:var(--color-rose)] text-white font-serif font-semibold tracking-widest uppercase text-sm hover:bg-[color:var(--color-rose)]/90 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl shadow-card border border-[color:var(--color-border)] items-center">
                  <div className="size-24 rounded-xl overflow-hidden shrink-0 bg-[color:var(--color-cream-deep)]">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-[color:var(--color-charcoal)]">{item.name}</h3>
                    <p className="font-display font-bold text-[color:var(--color-rose)] mt-1">₹{item.price}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-3 bg-[color:var(--color-cream)] border border-[color:var(--color-border)] rounded-full px-3 py-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-[color:var(--color-rose)] transition-colors" disabled={item.quantity <= 1}>
                          <Minus className="size-3" />
                        </button>
                        <span className="font-serif font-semibold text-sm w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-[color:var(--color-rose)] transition-colors">
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="p-2 text-[color:var(--color-text-muted)] hover:text-red-500 transition-colors">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-card border border-[color:var(--color-border)] h-fit">
              <h3 className="font-display font-bold text-xl text-[color:var(--color-charcoal)] mb-6">Order Summary</h3>
              <div className="space-y-4 font-serif text-[color:var(--color-charcoal)]/80 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-[color:var(--color-charcoal)]">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-[color:var(--color-charcoal)]">{cartTotal > 999 ? "Free" : "₹60"}</span>
                </div>
                <div className="border-t border-[color:var(--color-border)] pt-4 mt-4 flex justify-between items-end">
                  <span className="font-display font-bold text-lg text-[color:var(--color-charcoal)]">Total</span>
                  <span className="font-display font-bold text-2xl text-[color:var(--color-rose)]">
                    ₹{cartTotal + (cartTotal > 999 ? 0 : 60)}
                  </span>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full mt-8 bg-[color:var(--color-rose)] text-white py-3.5 rounded-full font-serif font-bold tracking-widest uppercase text-sm hover:bg-[color:var(--color-rose-light)] transition-colors shadow-sm"
              >
                Checkout via WhatsApp
              </button>
              <p className="text-center text-xs font-serif text-[color:var(--color-text-muted)] mt-4">
                You will be redirected to WhatsApp to confirm customization details and payment.
              </p>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
