import { Box, Typography, Card, CardContent, Button } from "@mui/material";
import Link from "next/link";

// ✅ Incremental Static Regeneration (rebuild every 60s)
export const revalidate = 60;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // ✅ Fetch product details from API route (which reads latest JSON)
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/products/${slug}`,
    { cache: "no-store" }
  );

  const data = await res.json();

  if (!res.ok || data.error) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h5" color="error">
          Product not found.
        </Typography>
        <Link href="/">
          <Button variant="contained" sx={{ mt: 2 }}>
            Go Back
          </Button>
        </Link>
      </Box>
    );
  }

  const product = data;

  return (
    <Box sx={{ p: 4 }}>
      <Card sx={{ p: 2 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="h6" sx={{ mb: 1 }}>
            ₹{product.price}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {product.description}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Category: {product.category}
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Stock: {product.inventory}
          </Typography>
          <Link href="/">
            <Button variant="contained">Back to Catalog</Button>
          </Link>
        </CardContent>
      </Card>
    </Box>
  );
}

