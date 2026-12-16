import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { addFavourite, removeFavourite, subscribeToFavourites } from '../services/favourites.js'
import { toggleFavourite } from '../features.js'

const EMPTY_LIST = []

export function CartProvider({ children }) {
  // The cart stays in localStorage; placed orders now live in Firestore (services/orders.js).
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  // Digit 3, Week 6: favourites live in Firestore at favourites/{uid}, read live.
  // Guests have no favourites and cannot add any. The stored uid guards against showing
  // the previous user's list for a moment after switching accounts.
  const { user } = useAuth()
  const canFavorite = Boolean(user)
  const uid = user?.uid
  const [favState, setFavState] = useState({ uid: null, items: EMPTY_LIST })
  const favorites = favState.uid === uid ? favState.items : EMPTY_LIST

  useEffect(() => {
    if (!uid) return
    const unsubscribe = subscribeToFavourites(
      uid,
      (items) => setFavState({ uid, items }),
      (err) => console.error('Could not read favourites:', err.message),
    )
    return unsubscribe
  }, [uid])

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prev, { item, qty: 1 }]
    })
  }, [setCart])

  const changeQty = useCallback((itemId, delta) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }, [setCart])

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // No setFavorites here: the onSnapshot listener brings the change back by itself.
  const toggleFavorite = useCallback((itemId) => {
    if (!uid) return
    const next = toggleFavourite(favorites, itemId)
    const action = next.includes(itemId) ? addFavourite : removeFavourite
    action(uid, itemId).catch((err) => console.error('Could not save favourite:', err.message))
  }, [uid, favorites])

  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      favorites,
      canFavorite,
      toggleFavorite,
    }
  }, [cart, addToCart, changeQty, removeFromCart, clearCart, favorites, canFavorite, toggleFavorite])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
