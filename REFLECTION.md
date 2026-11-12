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

(Answer each question in your own words, 4-8 sentences. These go into the M2 report.)

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

TODO: write your answer here.

2. Why is `orders` a top-level collection, and why does each order copy `vendorName` and each item's name and price instead of storing only IDs?

TODO: write your answer here.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

TODO: write your answer here. (Path: `favourites/{uid}`, field `items`. The read is the `onSnapshot` in `subscribeToFavourites` in `src/services/favourites.js`.)

Bug I hit this week (what happened, the cause, my fix):

TODO: write it here.
