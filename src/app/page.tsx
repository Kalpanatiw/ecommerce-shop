import Link from "next/link";
import { products } from "@/lib/data";

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <section className="relative flex-1 pb-12 pt-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_60%)]" />
        </div>
        <div className="relative z-10 flex flex-col gap-16 md:flex-row md:items-center">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 shadow-sm shadow-emerald-500/40">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live in 4 countries. Free shipping over $100.
            </div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Elevate your everyday{" "}
              <span className="bg-gradient-to-r from-brand-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                with design‑first tech.
              </span>
            </h1>
            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              PulseShop brings together carefully curated gadgets with a focus
              on minimal design, premium materials, and effortless shopping.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Browse collection
              </Link>
              <Link href="/about" className="btn-outline">
                Learn more
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-4 text-xs text-slate-400 sm:text-sm">
              <div>
                <div className="font-semibold text-slate-100">4.9/5</div>
                <div>Customer rating</div>
              </div>
              <div>
                <div className="font-semibold text-slate-100">48h</div>
                <div>Average delivery</div>
              </div>
              <div>
                <div className="font-semibold text-slate-100">24/7</div>
                <div>Support</div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="glass-panel relative mx-auto max-w-md p-6 shadow-card">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Featured this week
                </span>
                <span>Curated by our designers</span>
              </div>
              <div className="space-y-4">
                {featured.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-900/60 px-4 py-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-slate-50">
                          {product.name}
                        </h3>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                          {product.badge ?? "Featured"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Ships in 24 hours · Free returns
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-white">
                        ${product.price}
                      </div>
                      <Link
                        href={`/products/${product.id}`}
                        className="mt-1 inline-flex text-[11px] font-medium text-brand-300 hover:text-brand-200"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                <span>Secure checkout powered by Stripe (test mode)</span>
                <span className="rounded-full bg-slate-900/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                  Demo store
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
