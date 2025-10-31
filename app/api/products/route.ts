import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import products from "@/data/products.json";

const dataPath = path.join(process.cwd(), "data", "products.json");

// ✅ GET all products
export async function GET() {
  return NextResponse.json(products);
}

// ✅ POST (Add new product)
export async function POST(req: Request) {
  try {
    const product = await req.json();

    // Validate required fields
    if (!product.name || !product.slug || !product.price) {
      return NextResponse.json(
        { error: "Missing required fields: name, slug, price" },
        { status: 400 }
      );
    }

    // Auto-generate system fields
    const newProduct = {
      ...product,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString(),
    };

    const updatedList = [...products, newProduct];
    fs.writeFileSync(dataPath, JSON.stringify(updatedList, null, 2));

    return NextResponse.json({
      message: "Product added successfully",
      newProduct,
    });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to add product" },
      { status: 500 }
    );
  }
}
