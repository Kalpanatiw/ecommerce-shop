"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!items.length) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });
      if (!res.ok) {
        throw new Error("Checkout failed");
      }
      const data = await res.json();
      clearCart();
      router.push(`/order-confirmation?orderId=${data.orderId}`);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!items.length) {
    return (
      <div className="py-10">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Your cart is empty. Add something first.
        </p>
      </div>
    );
  }

  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Checkout
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        Enter your details. In this demo, checkout is simulated and no real
        payment is made.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <form
          className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-5"
          onSubmit={handleSubmit}
        >
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none ring-brand-500/40 focus:border-brand-400 focus:ring-2"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">
              Full name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none ring-brand-500/40 focus:border-brand-400 focus:ring-2"
              placeholder="Alex Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">
              Shipping address
            </label>
            <textarea
              required
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none ring-brand-500/40 focus:border-brand-400 focus:ring-2"
              placeholder="Street, City, Country"
            />
          </div>
          {error && (
            <p className="text-xs text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="btn-primary mt-2 w-full justify-center"
            disabled={loading}
          >
            {loading ? "Processing..." : `Place order — $${subtotal}`}
          </button>
          <p className="text-[11px] text-slate-500">
            Demo only. For a real store you would integrate Stripe Checkout or a
            similar provider here.
          </p>
        </form>

        <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm">
          <h2 className="text-sm font-semibold text-white">Order summary</h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between text-xs text-slate-300"
              >
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span>
                  ${item.product.price * item.quantity}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">Subtotal</span>
            <span className="font-semibold text-white">${subtotal}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Shipping</span>
            <span>Included in this demo</span>
          </div>
        </div>
      </div>
    </div>
  );
}

