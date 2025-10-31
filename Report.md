# Next.js E-Commerce Assignment — Technical Report

**Author:** Anvita Jain  
**Project Title:** E-Commerce Product Management System  
**Framework:** Next.js (App Router)  
**UI Library:** Material UI (MUI)  

---

## 🧩 1. Project Overview

This project demonstrates the implementation of different rendering strategies provided by **Next.js** — namely **Static Site Generation (SSG)**, **Incremental Static Regeneration (ISR)**, **Server-Side Rendering (SSR)**, and **Client-Side Rendering (CSR)** — within a single e-commerce-style web application.

The application manages a catalog of products stored in a local JSON file (`data/products.json`) and allows users to view, search, and manage product data through different pages and API routes.

The user interface is built with **Material-UI (MUI)** for a modern, responsive, and professional appearance.

---

## ⚙️ 2. Features Implemented

| Page | Rendering Type | Description |
|------|----------------|-------------|
| **Home Page** (`/`) | **SSG + Client Filter** | Displays all products loaded statically at build time. Includes a client-side search bar to filter products by name or category using React state. |
| **Product Details Page** (`/products/[slug]`) | **ISR (Revalidate every 60s)** | Displays detailed product info. The page regenerates automatically every 60 seconds if data changes. |
| **Dashboard Page** (`/dashboard`) | **SSR (force-dynamic)** | Displays the latest inventory in a table. Data is fetched freshly on every request. |
| **Admin Panel** (`/admin`) | **CSR (use client)** | Allows adding and updating products dynamically. Data is managed fully on the client side using `fetch`, `useState`, and `useEffect`. |

---

## 🧠 3. Rendering Strategy Justification

### Static Site Generation (SSG)
- Used for the **Home Page**.
- Generates the product list at build time for fast performance.
- Suitable for content that does not change frequently.
- Added client-side search to enhance interactivity.

### Incremental Static Regeneration (ISR)
- Used for **Product Details** pages.
- Combines SSG performance with periodic updates.
- Regenerates automatically every **60 seconds**, ensuring near-real-time freshness without heavy rebuilds.

### Server-Side Rendering (SSR)
- Used for the **Dashboard**.
- Ensures **live, always-fresh inventory** data on every page load.
- Achieved using `export const dynamic = "force-dynamic";` and `fetch(..., { cache: "no-store" })`.

### Client-Side Rendering (CSR)
- Used for the **Admin Panel**.
- User can add or update products directly from the browser.
- Implemented with `"use client"`, `useEffect()`, and `fetch()` APIs.

---

## 🔌 4. API Routes

All backend logic is handled using **Next.js API Routes** under the `app/api/products` folder.

| Route | Method | Function |
|-------|--------|-----------|
| `/api/products` | `GET` | Fetch all products |
| `/api/products/[slug]` | `GET` | Fetch single product by slug |
| `/api/products` | `POST` | Add a new product |
| `/api/products/update/[id]` | `PUT` | Update product by ID |

All routes use Node.js `fs` module to read and write data from `data/products.json`, simulating a simple database.

---

## 🖥️ 5. User Interface

- Built using **Material UI (MUI)** components:
  - `Box`, `Typography`, `Card`, `Table`, `TextField`, `Button`, `Grid`
- Fully responsive layout for desktop and mobile
- Clear visual separation between pages

---

## 🔁 6. Data Flow

1. **Admin Panel** (`/admin`) updates or adds product data using POST/PUT API routes.  
2. APIs modify `data/products.json` directly.
3. **Dashboard** (SSR) reflects updates instantly.
4. **Product Detail Pages** (ISR) reflect updates automatically after 60s.
5. **Home Page** (SSG) lists all products and allows instant client-side search.

---

## 🧩 7. Technologies Used

- **Next.js 14 (App Router)**
- **React 18**
- **Material UI (MUI)**
- **TypeScript**
- **Node.js fs API**
- **JSON as local data storage**

---

## 🧪 8. Testing Summary

| Test Case | Expected Result |
|------------|-----------------|
| Add product via Admin | Appears instantly in Dashboard |
| Update product in Admin | Reflected in Dashboard immediately |
| View product in Product Details | Updates after 60s (ISR revalidation) |
| Search by name/category on Home | Filters in real-time client-side |
| Refresh Dashboard | Always shows latest data |

---

## ✅ 9. Conclusion

This project successfully demonstrates all four Next.js rendering strategies — **SSG, ISR, SSR, and CSR** — within one unified application.  
Each page type serves a specific purpose, mimicking real-world use cases of static, dynamic, and interactive pages.  

The implementation is lightweight, modular, and easy to extend with authentication or database integration in the future.

---

