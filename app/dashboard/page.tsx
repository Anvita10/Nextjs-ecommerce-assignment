import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";

// ✅ Force dynamic SSR: page is rendered on every request
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // ✅ Fetch live product data from your API route
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/products`,
    { cache: "no-store" } // no caching — always fresh data
  );
  const products = await res.json();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Product Inventory Dashboard
      </Typography>

      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Price (₹)</strong></TableCell>
              <TableCell><strong>Inventory</strong></TableCell>
              <TableCell><strong>Last Updated</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((p: any) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>{p.price}</TableCell>
                <TableCell>{p.inventory}</TableCell>
                <TableCell>
                  {new Date(p.lastUpdated).toLocaleString("en-IN")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

