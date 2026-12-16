// Pure logic for Digit 3 personal feature (Favourite items) — no React, no Firebase.
export function toggleFavourite(list, itemId) {
  if (list.includes(itemId)) {
    return list.filter((id) => id !== itemId)
  }
  return [...list, itemId]
}
