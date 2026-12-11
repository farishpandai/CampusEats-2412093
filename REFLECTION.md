# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
In imperative UI code (like plain JavaScript DOM manipulation), you write step-by-step instructions to find elements, create nodes, and manually update attributes or text whenever data changes. In declarative UI code (React), you describe what the UI should look like for a given state using JSX, and React automatically handles updating the DOM when the data changes.

2. Why must a component name start with a capital letter?
React uses capitalization to distinguish between built-in HTML elements and custom React components in JSX. Tags starting with a lowercase letter (like `<div>` or `<header>`) are treated as standard HTML DOM elements, while tags starting with a capital letter (like `<Header />` or `<VendorCard />`) are compiled as references to custom JavaScript component functions.

3. What does a fragment <>...</> do, and why not just use a <div>?
A React Fragment (`<>...</>`) groups multiple sibling JSX elements together so a component can return a single root element without adding an extra node to the real HTML DOM. Using an unnecessary `<div>` adds extra wrapper elements that can break CSS Flexbox or Grid layouts and clutter the DOM tree.

4. Name one benefit of splitting the UI into small components.
Splitting the UI into small, focused components makes the code reusable and easier to maintain—for example, `MenuItemCard` and `VendorCard` can be written once and rendered repeatedly for different data items, and bugs or style changes in one part of the page stay isolated to that single component file.

# Week 6

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

When you click Place order, `handleSubmit` in `src/components/CheckoutForm.jsx` validates the inputs and calls `onPlaceOrder(values)`, which runs `handlePlaceOrder(details)` in `src/pages/CartPage.jsx`. That handler calls `placeOrders(user, cart, details)` in `src/services/orders.js`, which groups the cart lines by `vendorId` and uses `writeBatch(db)`, `batch.set(...)`, `serverTimestamp()`, and `await batch.commit()` to write one document per vendor into the `orders` collection. Once the batch succeeds, `CartPage.jsx` calls `clearCart()` from `CartProvider` (`src/context/CartProvider.jsx`) to empty the cart and `navigate('/orders')` to open `OrdersPage` (`src/pages/OrdersPage.jsx`). `OrdersPage` calls `useMyOrders()` (`src/hooks/useMyOrders.js`), whose `useEffect` subscribes via `subscribeToMyOrders(user.uid, ...)` in `src/services/orders.js` using `onSnapshot` on `query(collection(db, 'orders'), where('studentUid', '==', uid))`. We never call `setOrders` manually after placing an order because Firestore's `onSnapshot` listener automatically pushes the new document snapshot into the callback (which calls `setOrders`), keeping Firestore as the single source of truth.

2. Why is `orders` a top-level collection, and why does each order copy `vendorName` and each item's name and price instead of storing only IDs?

Making `orders` a top-level collection lets us query all orders for a student (`where('studentUid', '==', uid)`) or for a vendor (`where('vendorId', '==', vendorId)`) with simple queries instead of needing collection-group queries or duplicating order documents under both users and vendors. Copying `vendorName` and each item's `name` and `price` into the order document lets `OrdersPage` render the full receipt in a single Firestore read without extra lookups to `vendors` and `menu` documents. It also preserves an accurate historical record of what the customer actually paid if a shop later changes a dish's price, renames it, or removes it from the menu.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

My Digit 3 personal feature stores each user's favourites in Firestore at the document path `favourites/{uid}`, with a single array field named `items` containing the favourited menu item IDs (updated via `addFavourite` and `removeFavourite` using `setDoc(..., { merge: true })` with `arrayUnion` and `arrayRemove`). It is read live by `subscribeToFavourites` in `src/services/favourites.js`:
```js
return onSnapshot(doc(db, 'favourites', uid), (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []), onError)
```

Bug I hit this week (what happened, the cause, my fix):

When opening the Vendors page after logging in, the app displayed `Could not load menus: Missing or insufficient permissions.` instead of loading the vendors. The cause was that my Firebase project was older than 30 days, so the default Firestore test-mode security rule (`request.time < timestamp.date(...)`) had expired and rejected all client reads and writes. I fixed it in the Firebase Console under Firestore Database -> Rules by updating the `timestamp.date(...)` expiry to a future date (`timestamp.date(2027, 1, 31)`) and publishing the rules, then visited `/seed` to populate the `vendors` collection and `menu` subcollections.

# Week 7

1. Copy one rule from your `firestore.rules` (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

```
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```
Line 1 targets every menu document under `vendors/{vendorId}/menu/{itemId}`. Line 2 (`allow read: if true;`) allows anyone—including guests who have not logged in—to read menu items while browsing shops. Line 3 controls `create`, `update`, and `delete` via `allow write`: it permits the write only if `isAdmin()` is true (the signed-in user's `users/{uid}` document has `role == 'admin'`) or if the caller is signed in (`signedIn()`) and `vendorOwner(vendorId) == request.auth.uid` (meaning the parent vendor document's `ownerUid` matches the caller's UID). Anyone else—such as a student or another vendor whose UID does not match `ownerUid`—fails both checks and is rejected with `permission-denied`.

2. For `users`, `vendors`, `menu` and `orders`: who can read and who can write each one, according to your rules?

For `users/{uid}`, only that user or an admin can read; a signed-in user can create their own doc only with `role == 'student'`, can update their own doc only without changing `role`, and only an admin can change roles or delete. For `vendors/{vendorId}`, everyone can read approved shops while admins and the shop's `ownerUid` can also read unapproved ones; signed-in users can create an unapproved application for themselves (`approved == false`), owners can update their own shop without changing `approved` or `ownerUid`, and only admins can approve/delete or bypass those locks. For `menu/{itemId}` (plus the `/{path=**}/menu/{itemId}` collection-group match), anyone can read, and only an admin or the parent vendor's `ownerUid` can write. For `orders/{orderId}`, only the student (`studentUid`), the vendor owner (`vendorOwnerUid`), or an admin can read; a student can create an order for themselves with `status == 'Received'` and matching `vendorOwnerUid`, the vendor owner can update only `status`, and the student can update only `pickupTime` or delete the order while `status == 'Received'`.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding buttons or wrapping routes with `RoleRoute` in React only hides UI elements in the browser, which anyone can bypass by opening the browser developer console (F12) and calling Firestore SDK methods like `updateDoc` directly using the app's public Firebase config. Client-side code runs on the user's own machine, so the user controls it and can modify or skip any React check. What actually stops unauthorized changes is `firestore.rules` running on Google's Firestore servers, which checks `request.auth.uid` and `vendorOwner(vendorId)` on every incoming read and write request before allowing it.
