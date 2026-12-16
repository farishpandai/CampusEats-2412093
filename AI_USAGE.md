# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- **Tool(s):** None
- **What I asked for:** N/A (built static components following the lab sheet).
- **What I kept, changed or rejected, and why:** N/A
- **One thing the AI got wrong and how I fixed it:** N/A

## Week 2
- **Tool(s):** Gemini
- **What I asked for:**
  - Asked for the boilerplate structure to split `App.jsx` and refactor `MenuItemCard` to accept props and handle immutable state updates for the cart.
  - Asked for debugging assistance when Vite threw a module resolution error (`Failed to resolve import "./data/vendors.js"`) and when the browser crashed on an unhandled syntax error with a blank screen.
  - Asked how to implement the isolated state toggle for the Digit 3 personal feature (favorite heart button).
- **What I kept, changed or rejected, and why:**
  - **Kept:**
    - The immutable array update pattern `setCart((prev) => [...prev, item])` instead of mutating state with `.push()`.
    - The isolated `useState(false)` hook pattern inside `MenuItemCard.jsx` to toggle the heart icon (`♡` / `♥`) without triggering parent re-renders.
  - **Changed:**
    - The AI generated generic placeholder mock items. I replaced all vendor details and menu lists myself in `src/data/vendors.js` to feature actual Mahallah stalls, prices, and categories matching my registered restaurant (`Kafe Mahallah Ali`).
    - Adjusted the JSX markup and button classes in `MenuItemCard` and `VendorCard` to preserve my own styling from `index.css`.
  - **Rejected:**
    - The AI initially suggested handling routing logic for the Header nav links ("My Orders" / "Vendors"). I rejected this because the Week 2 specification explicitly confines navigation to `href="#"` and only requires state lifting for vendor selection and cart count.
- **One thing the AI got wrong and how I fixed it:**
  - When debugging an import path warning (`differing only in casing`), the AI initially assumed it was just a typo in the import string. In reality, Windows had cached the folder name as `Components` while Git and Vite expected lowercase `components`. I resolved it manually by renaming the directory via `git mv` (`Components` -> `components_temp` -> `components`) and reloading VS Code to clear the language server cache.

## Week 3
- **Tool(s):** Gemini
- **What I asked for:**
  - Asked for the structural template of `CheckoutForm.jsx` with controlled inputs and field-level validation rules.
  - Asked how to lift the cart state into an array of `{ item, qty }` objects with pure derived totals using `reduce`.
  - Asked for debugging help when the build threw a pre-transform error looking for `src/data/vendor.js` after moving mock data to `public/api/vendors.json`.
  - Asked how to lift the Digit 3 personal feature (favourites) to `App.jsx` to filter dishes dynamically.
- **What I kept, changed or rejected, and why:**
  - **Kept:**
    - The `useEffect` fetch pattern with `AbortController` cleanup and reload key dependency for handling network retries.
    - The validation logic for name length, Mahallah dropdown selection, and pickup time range (`07:00` to `22:00`).
    - The lifted state pattern in `App.jsx` managing `favorites` as an array of IDs and a boolean filter toggle.
  - **Changed:**
    - Customized `public/api/vendors.json` to feature real stalls from Mahallah Ali, Aminah, and Faruq with matching menu items, matric-prefixed IDs (`2412093-*`), and descriptions.
    - Adjusted the header button styling to retain proper contrast and alignment against the theme header.
  - **Rejected:**
    - Rejected a multi-field state pattern for the form; retained the single `values` object pattern using computed property names `[name]: value` to keep the input handlers concise.
- **One thing the AI got wrong and how I fixed it:**
  - In `useEffect`, calling `setLoading(true)` and `setError(null)` synchronously at the top of the effect triggered an ESLint `react-hooks/set-state-in-effect` error for cascading renders. I fixed this by initializing `loading` to `true` in `useState(true)` and moving `setLoading(true)` / `setError(null)` into the `reload` handler before incrementing `reloadKey`.

## Week 4
- **Tool(s):** Gemini, Antigravity
- **What I asked for:**
  - Asked how to extract `useLocalStorage` with `try/catch` safety and `useVendors` to encapsulate data fetching and retry state.
  - Asked how to structure `CartContext`, `CartProvider`, and `useCart` so that `cart`, `orders`, and `favorites` (for Matric Digit 3) are shared across routes without prop drilling.
  - Asked how to configure React Router v8 nested routes using `Layout` (`<Outlet />`), dynamic `/vendor/:id` parameters (`useParams`), `/favourites`, and programmatic navigation (`useNavigate`) after checkout.
- **What I kept, changed or rejected, and why:**
  - **Kept:**
    - The separation of `cart-context.js` (creating the context) and `CartProvider.jsx` (exporting the provider component) so Vite Fast Refresh works without ESLint `react-refresh/only-export-components` warnings.
    - Storing `cart`, `orders`, and `favorites` via `useLocalStorage` so all three persist across browser refreshes.
  - **Changed:**
    - Extended `CartProvider` to also manage `favorites` and `toggleFavorite`, allowing both `VendorPage` and the new `/favourites` page (`FavouritesPage.jsx`) to read and toggle favourite items seamlessly.
  - **Rejected:**
    - Rejected importing from `react-router-dom` because React Router v8 consolidates all exports (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `Outlet`, `useParams`, `useNavigate`) directly under `react-router`.
- **One thing the AI got wrong and how I fixed it:**
  - Older examples suggested putting `createContext` and `CartProvider` in the same file, which triggers an ESLint `react-refresh/only-export-components` warning in Vite. I fixed this by splitting the context creation into `src/context/cart-context.js`, the provider component into `src/context/CartProvider.jsx`, and the consumer hook into `src/hooks/useCart.js` as specified in Lab 4.

## Week 5
- **Tool(s):** Antigravity
- **What I asked for:**
  - Set up Firebase in CampusEats following the Week 5 lab sheet: `firebase.js` reading the config from `.env.local`, `AuthProvider`, `useAuth`, friendly auth error messages, `LoginPage`, `RegisterPage` and `ProtectedRoute` around `/cart` and `/orders`.
  - Make the digit 3 feature (favourites) need an account and save per user under `ce-favs-<uid>`.
- **What I kept, changed or rejected, and why:**
  - **Kept:** the lab's structure (`auth-context.js`, `AuthProvider.jsx`, `useAuth.js`) so it mirrors the Week 4 cart context, and `onAuthStateChanged` with an unsubscribe cleanup.
  - **Changed:** `useLocalStorage` now takes a key that can change and a `null` key meaning "do not save", so a guest saves nothing and user B does not see user A's favourites.
  - **Rejected:** hard-coding the Firebase config in `firebase.js`; the values stay in `.env.local`, which Git ignores.
- **One thing the AI got wrong and how I fixed it:**
  - A PowerShell edit rewrote `MenuItemCard.jsx` without UTF-8 encoding and turned the heart characters into `?`. I noticed it in the printed output and rewrote the file with the characters intact.

## Week 6
- **Tool(s):** Antigravity
- **What I asked for:**
  - Move CampusEats from `vendors.json` and localStorage orders to Cloud Firestore following the Week 6 lab sheet: `services/vendors.js` and `services/orders.js`, the `/seed` page, `onSnapshot` hooks (`useVendors`, `useVendor`, `useMyOrders`), placing one order per vendor with a batch, a live status tracker, and change-time / cancel for orders still `Received`.
  - Move the digit 3 feature (favourites) to `favourites/{uid}` with `arrayUnion` / `arrayRemove`, read live with `onSnapshot`.
- **What I kept, changed or rejected, and why:**
  - **Kept:** the lab's services layer so components never import Firebase directly, and sorting the orders in JavaScript instead of adding an index.
  - **Changed:** `useVendors` no longer calls `setLoading(true)` at the top of the effect (my ESLint setup flags it); `reload()` sets it instead. The favourites page reads menu items with a collection-group query because menus are now subcollections.
  - **Rejected:** keeping favourites in localStorage once the data lives in Firestore.
- **One thing the AI got wrong and how I fixed it:**
  - The lab-sheet `useVendors` snippet suggested calling `setLoading(true)` and `setError(null)` synchronously at the top of `useEffect`, which triggered the ESLint `react-hooks/set-state-in-effect` error; I kept `loading` initialized to `true` and moved the state reset into `reload()` before incrementing `reloadKey`. Also, when testing against Firebase, the Vendors page initially showed `Missing or insufficient permissions.` because the 30-day Firestore test-mode rules had expired, which I resolved in Firebase Console -> Firestore -> Rules before seeding via `/seed`.

## Week 7
- **Tool(s):** Antigravity
- **What I asked for:**
  - Add user profiles and roles (`users/{uid}`) in `src/services/users.js` and `AuthProvider.jsx`, a generic `useSubscription` hook, `RoleRoute`, role links in `Header.jsx`, `/become-vendor`, `/admin` approval, and `/dashboard` (`VendorOrders` + `MenuManager` with optional `photoUrl` link).
  - Write `firestore.rules` locking down `users`, `vendors`, `menu`, `orders`, and `favourites/{uid}` (Digit 3 personal feature).
- **What I kept, changed or rejected, and why:**
  - **Kept:** `useSubscription` as a single subscription hook, `approveVendor` batching vendor approval + user role promotion atomically, and optional menu photos as URL links rather than Cloud Storage uploads.
  - **Changed:** Implemented `useSubscription` using a serialized `depsKey` in state instead of calling `setLoading(true)` synchronously in `useEffect` and spreading `deps` directly in the dependency array, keeping ESLint `react-hooks/set-state-in-effect` and `exhaustive-deps` clean. Added a `match /{path=**}/menu/{itemId}` rule in `firestore.rules` so the `collectionGroup('menu')` query on `FavouritesPage.jsx` continues to work once test mode is replaced. Also fixed the lab snippet's `vendorID` casing typo in `MenuManager.jsx` (`vendorId`).
  - **Rejected:** Putting `photoUrl` file uploads on Firebase Cloud Storage (requires the paid Blaze plan).
- **One thing the AI got wrong and how I fixed it:**
  - The lab-sheet `useSubscription` starter called `setLoading(true)` directly inside `useEffect` and passed a dynamic `deps` array to `useEffect`, which violates React Hooks lint rules, and `MenuManager.jsx` in the sheet had a `vendorID` capitalization typo. I caught both during implementation and lint checks, using a derived `depsKey` check in `useSubscription` and fixing `vendorId`.

## Week 8
- **Tool(s):** Antigravity
- **What I asked for:**
  - Add Week 8 performance optimizations (`React.memo` on `MenuItemCard`, `useCallback` and `useMemo` in `CartProvider` and `VendorPage`, and `React.lazy` + `Suspense` for `DashboardPage`, `AdminPage`, and `SeedPage`).
  - Set up Vitest + React Testing Library (`vite.config.js`, `src/setupTests.js`), extract `validateCheckout` into `src/validation.js`, and write tests for `validation.js`, `MenuItemCard.jsx`, `ProtectedRoute.jsx`, and the Digit 3 pure `toggleFavourite` helper in `src/features.js`.
  - Configure `firebase.json` + `.firebaserc` for Firebase Hosting with the SPA rewrite and deploy to `https://campuseats-2412093.web.app`.
- **What I kept, changed or rejected, and why:**
  - **Kept:** The lab sheet's split between pure helper tests (`validation.test.js`, `features.test.js`), component tests (`MenuItemCard.test.jsx`), and mocked-auth route tests (`ProtectedRoute.test.jsx`), plus `React.lazy` on `DashboardPage`, `AdminPage`, and `SeedPage`.
  - **Changed:** Wrapped `setValue` in `useLocalStorage` with `useCallback` and memoized `items` / `displayedItems` in `VendorPage` with `useMemo` so `memo(MenuItemCard)` actually skips re-renders when cart state changes. Guarded the guest `<Link to="/login">` branch in `MenuItemCard.jsx` (`canFavorite === false`) so `MenuItemCard.test.jsx` can render cards directly without a Router wrapper.
  - **Rejected:** Adding `Router` wrappers around every unit test for `MenuItemCard` just to satisfy a guest link when `canFavorite` is omitted.
- **One thing the AI got wrong and how I fixed it:**
  - Initial `useLocalStorage` returned a fresh `setValue` function on every render, which meant `useCallback(..., [setCart])` in `CartProvider` would still recreate `addToCart` and bypass `memo(MenuItemCard)`. Also, rendering `<MenuItemCard />` in tests without `canFavorite` would crash on `<Link>` outside a `<MemoryRouter>`. I noticed both during code review, wrapped `setValue` in `useCallback(..., [])`, and checked `canFavorite === false` explicitly before rendering `<Link>`.

## Week 9
- **Tool(s):** Antigravity
- **What I asked for:**
  - Turn CampusEats into an installable PWA following the Week 9 lab sheet: extract `CampusEats_Icons.zip` into `public/icons/`, create `public/manifest.webmanifest` (with maskable icon and `My orders` / `My favourites` shortcuts), update `index.html` (theme-color, Apple touch icon, `#root` loading text), add phone wrapping styles in `src/index.css`, write `public/sw.js` + `src/registerSW.js`, add `useInstallPrompt` + the `Install app` button in `Header.jsx`, and configure `/sw.js` `Cache-Control: no-cache` in `firebase.json`.
- **What I kept, changed or rejected, and why:**
  - **Kept:** The lab sheet's hand-written service worker lifecycle (`install` caching `SHELL` plus `/assets/...` parsed from built `index.html`, `activate` deleting old caches + `clients.claim()`, and `fetch` ignoring non-GET, cross-origin Firebase calls, and `/__/auth/` while serving network-first for page navigations and cache-first for static assets).
  - **Changed:** Kept `public/manifest.webmanifest` initially with `"My orders"` and added `"My favourites"` (Digit 3 personal feature) in its own separate commit so Git history separates the personal feature step clearly.
  - **Rejected:** Installing a PWA plugin like `vite-plugin-pwa` in Week 9; writing `public/sw.js` by hand first as required by the lab so every lifecycle event is clear before switching to Workbox in Week 10.
- **One thing the AI got wrong and how I fixed it:**
  - When updating `firebase.json`, it is easy to forget updating the `rewrites` trailing comma when inserting the `headers` block or leaving stale `sw.js` cached by Hosting; I validated `manifest.webmanifest` and `firebase.json` as strict JSON, rebuilt `dist/`, deployed with `Cache-Control: no-cache` on `/sw.js`, and verified the live responses on `https://campuseats-2412093.web.app`.
