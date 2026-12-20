# Gorakhpur Explorer

**Discover the Spiritual & Cultural Heart of Eastern Uttar Pradesh**

A modern, fully frontend Angular tourism/discovery website for exploring the famous temples,
historical sites, parks, lakes, museums, shopping destinations, markets and food experiences
of Gorakhpur, Uttar Pradesh, India.

---

## Overview

Gorakhpur Explorer is a portfolio-quality, standalone-component Angular application that lets
visitors search, filter, sort and explore real Gorakhpur attractions — complete with an
interactive Leaflet/OpenStreetMap map, Google Maps directions, and a clean, responsive,
Bootstrap-based UI. All data is static TypeScript data; there is **no backend, no database,
no authentication, and no paid APIs**.

## Features

- **Home page** with hero banner, live search, popular categories, and 8 featured places
- **Explore / Places page** with combined search + category filter + rating filter + sorting
  (Recommended, Rating High→Low, Name A-Z, Name Z-A) — all computed entirely on the frontend
  using Angular signals
- **Place Details page** with full information (address, timings, entry fee, best time to
  visit, famous-for tags), an interactive Leaflet map, a "Get Directions" button, and an
  "Open in Google Maps" button
- **Category pages** for Temples, Historical & Cultural, Parks & Gardens, Lakes & Natural
  Places, Museums, Shopping & Malls, Markets, and Food & Local Experiences
- **About page** describing the project and its technology stack
- **Custom 404 page** for any unmatched route
- Fully responsive (mobile, tablet, laptop, desktop) with a Bootstrap hamburger navbar
- Image fallback handling — if a place image fails to load, a placeholder image is shown
  automatically (no broken image icons)
- Accessible markup: semantic headings, `alt` text on every image, labeled form controls,
  keyboard-navigable links and buttons

## Technologies

- Angular (latest stable, standalone components, Angular Router, Signals & Computed Signals)
- TypeScript
- HTML5
- SCSS (component-scoped, variables, nesting, responsive breakpoints)
- Bootstrap 5 (grid, utilities, responsive components)
- Bootstrap Icons
- Leaflet + OpenStreetMap (no API key required)
- RxJS (via Angular Router observables)

## Folder Structure

```text
src/
  app/
    core/
      models/
        place.model.ts          # Place & CategoryInfo interfaces
      services/
        places.data.ts          # Static place data (23 real Gorakhpur places)
        categories.data.ts      # Static category data (8 categories)
        places.service.ts       # Search / filter / sort logic (signals-based)
    shared/
      components/
        navbar/                 # Responsive Bootstrap navbar
        footer/                 # Site footer
        place-card/              # Reusable PlaceCardComponent
        category-card/           # Reusable CategoryCardComponent
        search-bar/               # Reusable SearchBarComponent
        map/                      # Leaflet + OpenStreetMap MapComponent
    pages/
      home/                      # Home page
      places/                    # Explore / search / filter / sort page
      place-details/             # Individual place details page
      category/                  # Category listing page (/categories/:slug)
      about/                     # About page
      not-found/                 # 404 page
    app.routes.ts                # All application routes (lazy-loaded)
    app.ts / app.html / app.scss # Root shell (navbar + router-outlet + footer)
  assets/
    images/                      # Local place images + hero image + placeholder
  styles/
    _variables.scss              # Shared SCSS design tokens
  styles.scss                    # Global styles
```

Every component follows strict file separation:
`*.component.ts`, `*.component.html`, `*.component.scss` — no inline templates or styles.

## Routes

```text
/                          Home
/places                    Explore all places (search, filter, sort)
/places/:id                Place details
/categories/temples        Temples
/categories/historical     Historical & Cultural Places
/categories/parks          Parks & Gardens
/categories/lakes          Lakes & Natural Places
/categories/museums        Museums
/categories/malls          Shopping & Malls
/categories/markets        Markets
/categories/food           Food & Local Experiences
/about                     About
/404                       Not Found
**                         Any unknown route redirects to the 404 page
```

## Installation

```bash
npm install
```

## Running the Application (Development)

```bash
ng serve
```

Then open `http://localhost:4200/` in your browser. The app reloads automatically when you
change source files.

## Production Build

```bash
ng build
```

Build artifacts are written to `dist/gorakhpur-explorer/`. The production build uses the
`production` configuration (optimization, hashed filenames) by default.

## Map Implementation

Every Place Details page renders an interactive map using **Leaflet** with **OpenStreetMap**
tiles — no API key or paid service is required. The map is built inside `MapComponent`
(`src/app/shared/components/map/`), which:

1. Reads a place's `latitude` and `longitude` from the static place data.
2. Initializes a Leaflet map centered on those coordinates.
3. Adds an OpenStreetMap tile layer (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`).
4. Places a marker with a popup showing the place name and location.

The Place Details page also provides:
- **Get Directions** — opens Google Maps driving directions to the place's coordinates.
- **Open in Google Maps** — opens the place's dedicated Google Maps URL in a new tab.

## Static Data Explanation

All application data lives in plain TypeScript files under `src/app/core/services/`:

- `places.data.ts` — an array of 23 real, well-known Gorakhpur places (temples, historical
  sites, parks, lakes, museums, malls, markets, and food/local experiences), each typed as a
  `Place` object with id, name, category, descriptions, image, location, address, coordinates,
  timings, entry fee, rating, best time to visit, famous-for tags, and a Google Maps URL.
- `categories.data.ts` — the 8 category definitions (slug, label, icon, description) used to
  drive the category cards, navbar links, and `/categories/:slug` routes.

Where exact real-world details (like precise entry fees or opening hours) were not reliably
known, the value `"Please check locally"` is used instead of inventing information, per the
project's accuracy guidelines. No backend, database, or external API calls are used — all
searching, filtering, and sorting happens entirely in the browser using Angular signals and
computed values over this static data.

## Notes on Images

Place images are stored locally under `src/assets/images/` (and copied to `assets/images/`
in the build output). Every image binding includes an `(error)` handler that swaps in
`assets/images/placeholder.jpg` if the original image fails to load, ensuring there are never
any broken image icons in the UI.

---

© 2026 Gorakhpur Explorer. All rights reserved.
