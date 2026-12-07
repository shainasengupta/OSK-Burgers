# OSK Burgers — Guwahati's Craft Smash Burgers

Web application for **OSK Burgers** (OSK Food & Technology Pvt. Ltd.), showcasing high-heat cast-iron smash burgers, crispy Frygers, loaded fries, iced brews, and table reservations across our Uzan Bazar and Zoo Road joints in Guwahati, Assam.

## Features

- **Interactive Burger Builder:** Live step-by-step bun-to-crown visual builder allowing guests to customize patties (Chicken Smash, Smashed Pork, Crispy Fryger, Crispy Veg, Aloo Tikki), house sauces, and toppings with real-time OSK menu matching.
- **Full Filterable Menu:** Browse 19 items across Smash Burgers, Crispy Frygers, Veg Burgers, Value Burgers, Sides & Wings, and Brewed by OSK with category tabs, Veg/Non-Veg filters, live search, and price sorting.
- **Order Bag & Checkout Drawer:** Add items to bag, switch between Uzan Bazar and Zoo Road outlets, toggle Pickup vs. Dine-In, and generate an itemized order confirmation with GST calculation.
- **Brand Story & Technique:** Highlights OSK's journey from a 2017 cloud kitchen (*One Stop Kitchen*) to two Guwahati dine-in hubs, plus the three-step 450°F flat-top smash method.
- **Table Reservation & Party Order Form:** Validated booking form for dine-in tables and bulk event orders with instant confirmation receipts.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations & Icons:** Motion, Lucide React

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD deployment workflow
├── index.html                     # Entry HTML with Google Fonts & SEO meta tags
├── package.json                   # Project dependencies and build scripts
├── vite.config.ts                 # Vite configuration
└── src/
    ├── assets/images/             # Food & kitchen photography
    ├── components/                # Navbar, Footer, HeroBurgerBuilder, MenuCard, CartDrawer
    ├── data/oskData.ts            # Menu catalog, outlets, milestones & testimonials
    └── pages/                     # HomePage, MenuPage, StoryPage, ContactPage
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
