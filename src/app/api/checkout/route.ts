import { NextResponse } from "next/server";
import { getProductById } from "@/lib/data";

export async function POST(request: Request) {
  const body = await request.json();

  const items: { productId: string; quantity: number }[] = body.items ?? [];
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "No items" }, { status: 400 });
  }

  const invalid = items.some(
    (item) => !getProductById(item.productId) || item.quantity <= 0,
  );
  if (invalid) {
    return NextResponse.json({ error: "Invalid items" }, { status: 400 });
  }

  const orderId = `PS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  // In a real app, you'd create the order in a database and trigger Stripe here.
  return NextResponse.json({ orderId });
}

