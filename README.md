# Eat Me First

A mobile-first household food companion built with React, TypeScript, Vite and Dexie/IndexedDB. No backend or paid APIs.

## Run locally
- npm install
- npm run dev

## Build and test
- npm run build
- npm test

## Included
- Local IndexedDB persistence and sample kitchen data.
- Fridge, freezer and pantry inventory with expiry sorting.
- Use/waste logging and estimated value insights.
- Recipe matching, ingredient deduction and cooking history.
- Quick-add parser and shopping list.
- JSON export and responsive mobile navigation.

## Known limitations
Food dates are planning estimates, not food-safety guarantees. Freezing/thawing does not model actual temperature or time. JSON export exists; validated import/restore, transaction undo, full unit conversion, barcode support, and Playwright browser tests are not implemented yet.