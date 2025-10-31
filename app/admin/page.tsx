"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    slug: "",
    price: "",
    description: "",
    category: "",
    inventory: "",
  });
  const [message, setMessage] = useState("");

  // ✅ Fetch existing products on load
  useEffect(() => {
    fetch("/api/products", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => setMessage("Failed to load products"));
  }, []);

  // ✅ Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Add new product
  const handleAdd = async () => {
    setMessage("");
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug,
          description: form.description,
          category: form.category,
          price: Number(form.price),
          inventory: Number(form.inventory),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Product added successfully!");
        setProducts([...products, data.newProduct]);
        setForm({
          id: "",
          name: "",
          slug: "",
          price: "",
          description: "",
          category: "",
          inventory: "",
        });
      } else setMessage(data.error || "Failed to add product");
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong.");
    }
  };

  // ✅ Update existing product
  const handleUpdate = async (id: string) => {
    const updatedProduct = {
      ...form,
      price: Number(form.price),
      inventory: Number(form.inventory),
    };
    try {
      const res = await fetch(`/api/products/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Product updated!");
        setProducts(
          products.map((p) => (p.id === id ? data.updatedProduct : p))
        );
      } else setMessage(data.error || "Failed to update");
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong.");
    }
  };

  // ✅ Pre-fill form for update
  const handleEdit = (p: any) => {
    setForm(p);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Panel
      </Typography>

      {/* ✅ Add / Update Form */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          {form.id ? "Update Product" : "Add New Product"}
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <TextField
            label="Slug (unique)"
            name="slug"
            value={form.slug}
            onChange={handleChange}
          />
          <TextField
            label="Price (₹)"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
          />
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
          <TextField
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
          />
          <TextField
            label="Inventory Count"
            name="inventory"
            type="number"
            value={form.inventory}
            onChange={handleChange}
          />

          <Button
            variant="contained"
            color="primary"
            onClick={() =>
              form.id ? handleUpdate(form.id) : handleAdd()
            }
          >
            {form.id ? "Update Product" : "Add Product"}
          </Button>

          {message && (
            <Typography variant="body2" color="primary">
              {message}
            </Typography>
          )}
        </Stack>
      </Paper>

      {/* ✅ Product Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Price</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Inventory</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.price}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>{p.inventory}</TableCell>
                <TableCell>
                  <Button variant="outlined" onClick={() => handleEdit(p)}>
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}


