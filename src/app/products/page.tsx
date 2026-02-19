import Link from "next/link";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <div className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            All products
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Curated tech essentials with a design‑first approach.
          </p>
        </div>
        <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
          {products.length} items
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link
            href={`/products/${product.id}`}
            key={product.id}
            className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/60 shadow-card transition hover:-translate-y-1 hover:border-slate-500/60 hover:shadow-2xl"
          >
            <div className="relative h-52 overflow-hidden">
              <div
                className="absolute inset-0 opacity-60 transition duration-500 group-hover:opacity-80"
                style={{
                  background: `radial-gradient(circle at top, ${product.accentColor}33, transparent 60%)`,
                }}
              />
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col gap-2 px-4 py-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-white">
                  {product.name}
                </h2>
                {product.badge && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                    {product.badge}
                  </span>
                )}
              </div>
              <p className="line-clamp-2 text-xs text-slate-400">
                {product.description}
              </p>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="font-semibold text-white">
                  ${product.price}
                </span>
                <span className="text-xs text-slate-400">{product.category}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

