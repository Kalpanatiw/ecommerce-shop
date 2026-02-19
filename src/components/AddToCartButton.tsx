"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/data";
import { useCart } from "./CartContext";

type Props = {
  product: Product;
};

export function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [adding, setAdding] = useState(false);

  function handleAdd() {
    setAdding(true);
    addToCart(product, 1);
    setTimeout(() => {
      setAdding(false);
    }, 400);
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={handleAdd}
        className="btn-primary px-6"
        disabled={adding}
      >
        {adding ? "Added" : "Add to cart"}
      </button>
      <button
        type="button"
        onClick={() => {
          addToCart(product, 1);
          router.push("/checkout");
        }}
        className="btn-outline px-6"
      >
        Buy now
      </button>
    </div>
  );
}

