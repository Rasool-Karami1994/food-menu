Sure. Here is a **clean, professional English README** that matches your architecture and decisions.

---

# Digital Menu (Next.js + Tailwind) — Fully Static

This project is a **single-page digital food menu** built with **Next.js App Router** and **Tailwind CSS**, designed to be **fully static**, fast, and easy to deploy on any static hosting.

It supports **category tabs**, **smooth scrolling**, **scroll-spy for active categories**, and a **modern RTL-friendly UI** (Persian content).

---

## Features

* ✅ **Fully static (SSG)** — no server, no API, no database
* ✅ Built with **Next.js App Router**
* ✅ **Fast initial load** and minimal JavaScript
* ✅ Category tabs with **active indicator**
* ✅ Scroll-spy: active category updates while scrolling
* ✅ Click category → smooth scroll with header offset
* ✅ Floating “Scroll to Top” button (high z-index)
* ✅ Optimized images using `next/image`
* ✅ Clean separation between **Server Components** and **Client Islands**
* ✅ Modern, minimal UI with TailwindCSS
* ✅ RTL layout (Persian language)

---

## Tech Stack

* **Next.js** (App Router)
* **React**
* **TypeScript**
* **Tailwind CSS**
* **next/image**

---

## Architecture Overview

The app follows a **recommended App Router pattern**:

### 1. Server Components (SSG Container)

* Render **all menu content** (categories, items, images)
* No client state, no effects
* Fast, SEO-friendly, minimal JS

### 2. Client Islands (Small Interactive Parts)

Only the parts that need interactivity are client components:

* Category tabs (click → scroll)
* Scroll-spy (IntersectionObserver)
* Scroll-to-top button

This keeps the JavaScript bundle **small and focused**.

---

## Folder Structure

```
src/
  app/
    page.tsx                  # Entry point (Server Component / SSG)
  data/
    menu.ts                   # Static menu data
  components/
    menu/
      MenuShell.tsx           # Server layout container
      MenuSections.tsx        # Server-rendered menu sections
      MenuClientIslands.tsx   # Client boundary
      MenuTabs.client.tsx     # Category tabs (client)
      ScrollSpy.client.tsx    # Scroll spy logic (client)
      ScrollToTop.client.tsx  # Floating button (client)
  hooks/
    useScrollSpy.ts           # Scroll spy logic
    useScrollTopButton.ts     # Scroll-to-top logic
```

---

## Static Data

All menu data lives in a static file:

```
src/data/menu.ts
```

Each item includes:

* title
* description
* price
* image path
* optional badge (e.g. “New”, “Best Seller”)

No runtime fetching is required.

---

## Image Optimization

* Images are stored locally in `/public/menu`
* Use **WebP / AVIF** for best compression
* Rendered with `next/image` for:

  * lazy loading
  * responsive sizing
  * layout stability

Because the app is fully static, the config includes:

```ts
images: {
  unoptimized: true,
}
```

---

## Scrolling Behavior

* Clicking a category scrolls to its section
* A fixed header offset is applied so section titles are fully visible
* While scrolling, the active category updates automatically using `IntersectionObserver`

---

## Running Locally

```bash
npm install
npm run dev
```

Open:

```
http://localhost:3000
```

---

## Static Build & Deployment

To generate a fully static output:

```bash
npm run build
```

The output will be in:

```
out/
```

