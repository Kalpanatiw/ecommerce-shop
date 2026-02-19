// Cart page as a client component
"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Your cart
      </h1>
      <p className="mt-1 text-sm text-slate-400">
        Review your selection before heading to checkout.
      </p>
      <CartContents />
    </div>
  );
}

function CartContents() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-sm text-slate-300">
        Your cart is empty.{" "}
        <Link href="/products" className="text-brand-300 hover:text-brand-200">
          Start shopping
        </Link>
        .
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="flex gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4"
          >
            <div className="h-20 w-24 overflow-hidden rounded-xl">
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-2 text-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-white">
                    {item.product.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.product.category}
                  </p>
                </div>
                <button
                  type="button"
                  className="text-xs text-slate-400 hover:text-red-300"
                  onClick={() => removeFromCart(item.product.id)}
                >
                  Remove
                </button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 px-2 py-1 text-xs">
                  <button
                    type="button"
                    className="px-2 text-slate-300 hover:text-white"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <span className="px-2 text-slate-100">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    className="px-2 text-slate-300 hover:text-white"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
                <div className="text-sm font-semibold text-white">
                  ${item.product.price * item.quantity}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-300">Subtotal</span>
          <span className="font-semibold text-white">${subtotal}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <div className="pt-2">
          <Link href="/checkout" className="btn-primary w-full justify-center">
            Checkout
          </Link>
        </div>
        <p className="text-[11px] text-slate-500">
          This is a demo store. Payments are simulated and no real charges are
          made.
        </p>
      </div>
    </div>
  );
}

