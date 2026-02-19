import { redirect } from "next/navigation";

type Props = {
  searchParams: Promise<{ orderId?: string }>;
};

export default async function OrderConfirmationPage({ searchParams }: Props) {
  const { orderId } = await searchParams;
  if (!orderId) {
    redirect("/");
  }

  return (
    <div className="py-16">
      <div className="glass-panel mx-auto max-w-md p-8 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
          ✓
        </div>
        <h1 className="text-xl font-semibold text-white">
          Order placed successfully
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Thank you for exploring PulseShop. This was a simulated checkout —
          no payment was processed.
        </p>
        <p className="mt-4 text-xs text-slate-400">
          Demo order ID:{" "}
          <span className="font-mono text-slate-200">
            {orderId}
          </span>
        </p>
      </div>
    </div>
  );
}

