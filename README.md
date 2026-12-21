# Eat Me First

A mobile-first household food companion built with React, TypeScript, Vite and Dexie/IndexedDB. All household data stays in the browser; there is no backend or paid API dependency.

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

GitHub Actions runs both commands on pushes to the main/quality branches and pull requests targeting main.

## Current features

- Fridge, freezer and pantry inventory with date-based priority groups.
- Shelf-life estimates for common foods, with editable expiry dates.
- Freezing preserves the remaining chilled-life countdown and sets a freezer planning window; thawing restores a conservative short fridge window.
- Unit-aware recipe matching and quantity deduction for supported mass, volume and count units.
- 25 built-in recipes, ranked by available ingredients and expiry urgency.
- Used/wasted history and proportional estimated value accounting.
- Shopping list with automatic restock suggestions when an item is marked used.
- Quick-add input, sample kitchen, and JSON export.

## Data and safety notes

- Data is stored locally in IndexedDB on the current browser/device. It does not automatically sync between devices.
- Export your JSON backup before clearing browser data or changing devices.
- Expiry dates are planning estimates, not food-safety guarantees. Storage conditions, packaging, handling and official food-safety guidance take precedence.
- Unit conversion is intentionally limited to supported mass, volume and count units. Unknown units must match exactly; the app does not guess conversions.
- Import/restore, full inventory editing, partial manual consumption, and end-to-end browser automation remain future work.
