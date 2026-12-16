# CampusEats (2412093)

- **Live URL:** https://campuseats-2412093.web.app
- BICS 3301 Cross-Platform Software Development — IIUM Campus Cafeteria Pre-Order App.

## My Shop
- **Vendor 1 (Own Shop):** Kafe Mahallah Ali (`2412093-kafe-ali`), Mahallah Ali, Block C — 8 menu items across 4 categories (Rice, Noodles, Drinks, Snacks).

## Credits for Shared Vendor Data
- Vendors 2–3 from `2415666` (Kafe Mahallah Aminah) and `2410233` (Kafe Mahallah Faruq).

## Personal Feature
- **Matric Number:** 2412093 (Last digit: **3** — Favourite items)
- **Week 2:** Heart toggle button (`♡` / `♥`) on each `MenuItemCard`.
- **Week 3:** Lifted `favorites` array of item IDs to `App` with a "Favourites only" filter toggle.
- **Week 4:** Moved `favorites` into `CartContext` (persisted in `localStorage`) and added a dedicated `/favourites` page (`FavouritesPage`).
- **Week 5:** Required an account to save favourites, stored per signed-in user under `ce-favs-<uid>`.
- **Week 6:** Moved favourites to Cloud Firestore at `favourites/{uid}` (`items` array updated with `arrayUnion` / `arrayRemove` and synced live via `onSnapshot`).
- **Week 7:** Locked down `favourites/{uid}` in `firestore.rules` (`allow read, write: if isUser(uid);`) and allowed `collectionGroup('menu')` reads for `FavouritesPage`.
- **Week 8:** Extracted `toggleFavourite` into pure `src/features.js`, wrapped `toggleFavorite` in `useCallback`, and added unit tests in `src/__tests__/features.test.js`.
- **Week 9:** Added `"My favourites"` manifest shortcut opening `/favourites` in `public/manifest.webmanifest`.

## Running Locally
```bash
npm install
npm run dev
npm run test:run
```
