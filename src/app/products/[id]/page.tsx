import { notFound } from "next/navigation";
import { getProductById } from "@/lib/data";
import { AddToCartButton } from "@/components/AddToCartButton";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return notFound();
  }

  return (
    <div className="py-10">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/60 shadow-card">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(circle at top, ${product.accentColor}33, transparent 60%)`,
            }}
          />
          <img
            src={product.imageUrl}
            alt={product.name}
            className="relative z-10 h-full w-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              {product.category}
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {product.name}
            </h1>
            {product.badge && (
              <span className="mt-2 inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                {product.badge}
              </span>
            )}
          </div>

          <p className="max-w-xl text-sm text-slate-300">
            {product.description}
          </p>

          <div className="space-y-2 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Price</span>
              <span className="text-xl font-semibold text-white">
                ${product.price}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Free shipping over $100 · 30‑day returns</span>
              <span>Ships in 24–48h</span>
            </div>
          </div>

          <AddToCartButton product={product} />

          <div className="grid gap-3 text-xs text-slate-400 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-3">
              <div className="font-semibold text-slate-100">Warranty</div>
              <div>2‑year international hardware warranty included.</div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-3">
              <div className="font-semibold text-slate-100">Support</div>
              <div>24/7 chat support with setup & pairing help.</div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-3">
              <div className="font-semibold text-slate-100">Payments</div>
              <div>Secure checkout via Stripe test mode in this demo.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

