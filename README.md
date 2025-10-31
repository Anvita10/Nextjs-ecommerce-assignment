# Next.js E-Commerce Assignment — README

**Project:** Next.js E-Commerce (App Router)  
**Author:** Anvita Jain  
**Date:** (Add your submission date)

---

## 🚀 Project Overview

This project demonstrates multiple Next.js rendering strategies within a single app: **SSG, ISR, SSR, and CSR**.  
The app uses **Material UI (MUI)** for UI, and stores product data locally in a JSON file (`data/products.json`).

**Core features:**
- Product catalog (Home)
- Product detail pages
- Inventory dashboard
- Admin panel for adding/updating products
- API routes for product management (GET, POST, PUT)

---

## 📁 Project Structure

```
app/
 ├─ page.tsx                  # Home page (SSG + client search)
 ├─ products/[slug]/page.tsx  # Product details (ISR - revalidate=60)
 ├─ dashboard/page.tsx        # Dashboard (SSR - dynamic)
 ├─ admin/page.tsx            # Admin (CSR)
 └─ api/products/
      ├─ route.ts             # GET all, POST add
      ├─ [slug]/route.ts      # GET by slug
      └─ update/[id]/route.ts # PUT update by ID

data/products.json            # Mock database
```

---

## ⚙️ Installation & Run

```bash
git clone <repo-url>
cd nextjs-ecommerce
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

---

## 🔍 Rendering Overview

| Page | Rendering Type | Description |
|------|----------------|-------------|
| `/` | **SSG + CSR filter** | Static at build, client-side search |
| `/products/[slug]` | **ISR** | Revalidates every 60s |
| `/dashboard` | **SSR** | Always live data |
| `/admin` | **CSR** | Client-managed add/update |

---

## 🔌 API Routes

| Route | Method | Function |
|--------|---------|----------|
| `/api/products` | GET | Get all products |
| `/api/products/[slug]` | GET | Get one product |
| `/api/products` | POST | Add product |
| `/api/products/update/[id]` | PUT | Update product |

---

## 🧪 Features

✅ Static pre-render at build (Home)  
✅ Incremental revalidation (Product)  
✅ Server-side dynamic inventory (Dashboard)  
✅ Client-side CRUD (Admin)  
✅ Client search/filter on Home page  
✅ Built entirely with Material UI (no Tailwind)

---

## 🧠 Technologies Used

- Next.js 14 (App Router)
- React 18
- TypeScript
- Material UI (MUI)
- Node.js fs module
- JSON file as mock DB

---

## 📝 Notes

- Products are stored in `data/products.json`
- Admin updates JSON via API routes
- Dashboard always shows fresh data (SSR)
- Product pages auto-refresh after 60s (ISR)
- Home Page supports instant client-side filtering

---

## 📸 Suggested Screenshots

1. Home Page (with search)
2. Product Detail (ISR)
3. Dashboard (SSR)
4. Admin Panel (CSR)

---

**✅ Assignment Coverage Summary:**  
All required features implemented — SSG, ISR, SSR, CSR, MUI UI, API CRUD, and client filtering.
