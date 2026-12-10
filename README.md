# CHECK-IN KA NA — Urban Nature Sanctuary

> *An Urban Escape. A Little Unexpected.* — A tropical-modern boutique hotel experience crafted with warm Philippine timber aesthetics, editorial serif typography, interactive room discovery, live availability calendar booking, and a simulated checkout flow.

---

## Key Features

- **Editorial Brand Showcase**: Hero sanctuary overview, brand pillars (*The Sanctuary*), and a single-row showcase of four signature guest rituals (*Signature Experiences*).
- **Accommodations & Suite Details**: Explore *The Emerald Retreat*, *The Canopy Suite*, and *The Grand Sanctuary* with full-detail modals and direct room pre-selection.
- **Interactive Availability Calendar & Pricing**: Pick check-in and check-out dates on a live monthly calendar with PHP (`₱`) pricing estimates, guest capacity hints, and unavailable date enforcement.
- **Popup Checkout & Calendar Blocking**: Confirming a stay opens a checkout modal supporting **Card**, **GCash / Maya**, and **Bank Transfer** inputs with validation, generating a booking receipt and immediately marking the reserved nights as unavailable on the calendar (persisted via `localStorage`).
- **Hotel Amenities Showcase**: Interactive filterable gallery featuring *The Emerald Canopy Pool* (Pool Area), *Kalma Sanctuary Spa* (Spa), *The Conservatory Gym* (Gym), and *Acacia Courtyard & Salon* (Event Venues), with direct concierge inquiry links.
- **Sanctuary Match Quiz & Concierge Contact**: Three-question interactive suite recommender, seamless hospitality pillars, and a validated concierge inquiry form with 24/7 Sanctuary Host Desk hours.
- **Light & Dark Sanctuary Themes**: Seamless switching between warm ivory/forest-green light mode and deep botanical dark mode.

---

## Deploying to GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml` configured to install dependencies with `npm install --legacy-peer-deps`, run `npm run lint`, `npm test`, and `npm run build`, and deploy `./dist` to GitHub Pages.

### Setup Steps

1. Push your code to a GitHub repository on the `main` branch (recommended repository name: `check-in-ka-na`).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push a commit to `main` (or run **Deploy to GitHub Pages** manually from the **Actions** tab).
5. Once the workflow finishes, your live site will be available at:
   `https://<your-github-username>.github.io/check-in-ka-na/`

---

## Local Development

### Prerequisites

- **Node.js** `20.19+` or `22+` (workflow uses Node `22`)
- **npm** `10+`

### Commands

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local development server on port 3000
npm run dev

# Run TypeScript check and unit tests
npm run lint
npm test

# Build static production files into ./dist
npm run build
```

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8 (`base: './'` for subpath-safe GitHub Pages hosting)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

---

## Prototype Disclaimer

This application is a self-contained static web prototype. Rates, payment confirmations, and reservation reference codes are simulated locally in the browser (`localStorage`), with no external payment processing or backend database calls.
