import { NextResponse } from "next/server";
import products from "@/data/products.json";

// ✅ GET one product by slug
export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> } // 👈 Notice: params is a Promise
) {
  const { slug } = await context.params; // 👈 Unwrap the Promise

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(product);
}
