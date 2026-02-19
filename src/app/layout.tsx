import type { Metadata } from "next";
import Link from "next/link";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseShop — Modern E‑Commerce",
  description: "A beautiful, modern shopping experience built with Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
        <CartProvider>
          <header className="relative z-10 border-b border-slate-800/80 bg-gradient-to-b from-slate-950/80 to-slate-950/40 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold tracking-tight"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/40">
                  <span className="text-xs font-black uppercase tracking-widest">
                    PS
                  </span>
                </div>
                <span>PulseShop</span>
              </Link>
              <nav className="flex items-center gap-6 text-sm text-slate-300">
                <Link href="/products" className="hover:text-white">
                  Shop
                </Link>
                <Link href="/cart" className="hover:text-white">
                  Cart
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col px-4">
            {children}
          </main>
          <footer className="mt-10 border-t border-slate-800/80 bg-slate-950/80 py-6 text-xs text-slate-500">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
              <span>© {new Date().getFullYear()} PulseShop. Demo experience.</span>
              <span>Built with Next.js & Tailwind CSS.</span>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}


