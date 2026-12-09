# ShipYard – Product Catalog

ShipYard is a responsive product catalog built using Next.js, React, and TypeScript. It allows users to explore everyday products, view product details, and browse product specifications through a clean and responsive interface.

## Live Website

[Visit ShipYard](https://yadpriyanshu22-bot.github.io/Shipyard/)

## Features

- Responsive product catalog homepage.
- Individual product detail pages.
- Product images and specifications.
- Lazy-loaded Reviews component using dynamic imports.
- Loading page for improved navigation experience.
- Error handling with a custom error page.
- Custom 404 page for invalid routes.
- Optimized fonts using Next.js `next/font` with Geist.
- Optimized product images.
- Static export and GitHub Pages deployment.

## Technologies Used

- Next.js
- React
- TypeScript
- CSS
- GitHub Pages
- GitHub Actions

## Lighthouse Performance

- **Mobile Performance Score:** 98/100
- **Device:** Mobile
- **Category:** Performance
- **Tested on:** Deployed website
- **Tool:** Google Chrome Lighthouse

The project includes performance improvements such as optimized product images, Next.js font optimization, and lazy loading of the Reviews component.

## Run Locally

Clone the repository:

```bash
git clone https://github.com/yadpriyanshu22-bot/Shipyard.git
```

Move into the project folder:

```bash
cd Shipyard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

To create a production build, run:

```bash
npm run build
```

## Project Structure

```text
Shipyard/
├── app/
│   ├── components/
│   ├── data/
│   ├── products/
│   │   └── [id]/
│   ├── error.tsx
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── public/
│   └── products/
├── next.config.ts
├── package.json
└── README.md
```

## Deployment

The project is deployed using GitHub Pages and GitHub Actions.

**Live Website:** https://yadpriyanshu22-bot.github.io/Shipyard/

**GitHub Repository:** https://github.com/yadpriyanshu22-bot/Shipyard

## Code Evidence

- **Font Optimization:** `app/layout.tsx` – Uses Next.js `next/font` with Geist.
- **Lazy Loading:** `app/products/[id]/page.tsx` – Dynamically loads the Reviews component.
- **Custom 404 Page:** `app/not-found.tsx` – Displays a custom page for invalid routes.
- **Loading State:** `app/loading.tsx`
- **Error Handling:** `app/error.tsx`

## Verification

- Tested the homepage and product catalog.
- Tested individual product detail pages.
- Verified product images on the deployed website.
- Verified the custom 404 page.
- Verified GitHub Pages deployment.
- Recorded a Mobile Lighthouse Performance score of 98/100.

---

**ShipYard – A Next.js Product Catalog Project.**