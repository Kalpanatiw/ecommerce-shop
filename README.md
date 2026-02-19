## PulseShop – E‑commerce Demo

A modern, attractive e‑commerce demo built with **Next.js 16**, **TypeScript**, and **Tailwind CSS** using the App Router.

### Run locally

```bash
cd ecommerce-shop
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Features

- **Attractive UI**: Dark, glassmorphism‑inspired design with subtle gradients.
- **Catalog**: `/products` listing, `/products/[id]` product detail pages.
- **Cart**: `/cart` with quantity controls and persistent cart (stored in `localStorage`).
- **Checkout**: `/checkout` to simulate a Stripe‑style checkout, with `/order-confirmation` after placing an order.
- **Backend API**: `/api/checkout` endpoint validates items and returns a mock `orderId`.

All data is currently served from in‑memory mock data in `src/lib/data.ts`, which you can replace with a real database later.

### Deploy (Vercel)

1. Push this folder to a Git repository (GitHub, GitLab, etc.).
2. Go to [Vercel](https://vercel.com), create a new project, and import the repo.
3. Vercel will auto‑detect **Next.js**:
   - Build command: `npm run build`
   - Output: `.next`
4. Click **Deploy**; once done, your store will be live on a Vercel URL.

No environment variables are required for this demo setup.

