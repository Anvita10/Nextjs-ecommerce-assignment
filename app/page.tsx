"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, Typography, Box, Button, TextField, Grid } from "@mui/material";
import Link from "next/link";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  // ✅ Fetch the static JSON data once
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  // ✅ Client-side filtering (no API calls)
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Product Catalog
      </Typography>

      {/* ✅ Search bar */}
      <TextField
        label="Search products by name or category"
        variant="outlined"
        fullWidth
        sx={{ mb: 3 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Grid container spacing={3}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            // @ts-expect-error: MUI Grid typing issue
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <Card sx={{ p: 1 }}>
                <CardContent>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    ₹{p.price}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {p.category}
                  </Typography>
                  <Link href={`/products/${p.slug}`} passHref>
                    <Button variant="contained" sx={{ mt: 1 }}>
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography variant="body1" sx={{ p: 2 }}>
            No products found.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}




