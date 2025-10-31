import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import products from "@/data/products.json";

const dataPath = path.join(process.cwd(), "data", "products.json");

// ✅ PUT – Update product by ID
export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> } // 👈 params is a Promise now
) {
  const { id } = await context.params; // 👈 unwrap it

  const body = await req.json();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const updatedProduct = { ...products[index], ...body };
  const updatedList = [...products];
  updatedList[index] = updatedProduct;

  fs.writeFileSync(dataPath, JSON.stringify(updatedList, null, 2));

  return NextResponse.json({ message: "Product updated", updatedProduct });
}
