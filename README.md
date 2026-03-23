# HAUS — Premium E-Commerce Demo

A fully featured, frontend-only e-commerce platform built to simulate a modern, production-level online store and admin dashboard.

This project was designed as a **portfolio piece** to showcase my ability to build complex, real-world applications with a strong focus on UI/UX, architecture, and product thinking.

---

## 🔗 Live Demo

👉 

---

## 🧪 Try It Yourself (Interactive Demo Guide)

To fully experience the platform, try the flows below:

### 🛍️ Storefront

- Browse products:
  → Go to `/shop`
  → Use filters (category, price)
  → Try sorting options

- Explore categories:
  → Click "Shop by Category" on homepage
  → Switch between categories using sidebar

- View product details:
  → Click any product
  → Change variants (color, size)
  → Adjust quantity

- Add to cart:
  → Add a product
  → Open cart drawer
  → Modify quantity or remove item

- Search:
  → Open search (navbar icon)
  → Type product names (e.g., “chair”, “lamp”)

---

### 💳 Checkout Flow

- Add items to cart
- Go to `/checkout`
- Fill in any fake info
- Select shipping method
- Enter any card details
- Complete order

👉 You’ll receive an order ID like:
`HAUS-47291`

---

### 📦 Order Tracking

👉 Try tracking a pre-seeded order:

- Go to `/track-order`
- Enter: `HAUS-10001`

You will see:
- shipping timeline
- order details
- delivery estimate

---

### 🔁 Returns Flow

- Track order using `HAUS-10001`
- Click **Start Return**
- Select items and reasons
- Submit return request

---

### ❤️ Wishlist

- Click the heart icon on any product
- Go to `/account/wishlist`
- Add items to cart or remove them

---

### 👤 Account Area

- Go to `/account`
- Try:
  - Profile → edit user info
  - Addresses → add/edit/delete addresses
  - Orders → view order history

---

## ⚙️ Admin Dashboard

👉 Access admin panel:

Go to:
`/admin`

Then try:

### 📦 Orders

- Open `/admin/orders`
- Update order status:
  - Processing → Shipped → Delivered → Fulfilled
- Open an order
- Add tracking number + carrier
- Add internal notes

---

### 📊 Dashboard

- View revenue charts
- See recent orders
- Check low stock alerts

---

### 👥 Customers

- Browse customer list
- Open customer details
- View order history

---

### 📦 Inventory

- Search products
- Filter by stock level

---

### 📈 Analytics

- View charts
- Switch time range (UI only)

---

## 🧠 Overview

HAUS is a complete simulation of a modern e-commerce ecosystem, including:

- Customer-facing storefront
- Admin dashboard
- Order lifecycle management
- Returns system
- Account management
- Analytics dashboard

---

## 🧱 Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui + Radix UI
- Recharts

---

## 🎭 Demo Behavior

This is a frontend-only simulation:

- No backend
- No real payments
- No authentication
- All data stored in localStorage
- Orders and returns are simulated

---

## 💼 What This Project Demonstrates

- Full-scale frontend architecture
- Real-world e-commerce flows
- Admin dashboard design
- Complex UI state management
- Product thinking & UX design
- Debugging and problem-solving

---

## 🚫 Limitations

- No backend/database
- No Stripe integration
- No real authentication
- No real shipping APIs
- No email system

---

## 🚀 Getting Started

```bash
pnpm install
pnpm dev
