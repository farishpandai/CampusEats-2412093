import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendors } from '../hooks/useVendors.js'
import { useCart } from '../hooks/useCart.js'
import { subscribeToAllMenuItems } from '../services/vendors.js'

function FavouritesPage() {
  const { vendors, loading: vendorsLoading, error: vendorsError, reload } = useVendors()
  const { favorites, canFavorite } = useCart()
  const [menuItems, setMenuItems] = useState([])
  const [menuLoading, setMenuLoading] = useState(true)
  const [menuError, setMenuError] = useState(null)

  // Every dish of every vendor, live (a collection-group query on the menu subcollections).
  useEffect(() => {
    const unsubscribe = subscribeToAllMenuItems(
      (items) => { setMenuItems(items); setMenuLoading(false) },
      (err) => { setMenuError(err.message); setMenuLoading(false) },
    )
    return unsubscribe
  }, [])

  if (!canFavorite) {
    return (
      <section>
        <h2 className="section-title">My Favourite Items</h2>
        <div className="card">
          <p className="muted">Favourites need an account.</p>
          <p style={{ marginTop: '1rem' }}>
            <Link to="/login" state={{ from: '/favourites' }} className="btn" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
              Log in to save favourites
            </Link>
          </p>
        </div>
      </section>
    )
  }

  if (vendorsLoading || menuLoading) return <Loading />
  if (vendorsError || menuError) return <ErrorMessage message={vendorsError || menuError} onRetry={reload} />

  const vendorMap = Object.fromEntries(vendors.map((v) => [v.id, v]))
  const favouriteItems = menuItems
    .filter((item) => favorites.includes(item.id))
    .map((item) => ({
      ...item,
      vendorName: vendorMap[item.vendorId]?.name,
      vendorOwnerUid: vendorMap[item.vendorId]?.ownerUid ?? null,
    }))

  return (
    <section>
      <h2 className="section-title">My Favourite Items ({favouriteItems.length})</h2>
      {favouriteItems.length === 0 ? (
        <div className="card">
          <p className="muted">
            You have no favourite items saved yet. Tap the heart icon (♡) on any dish to save it here!
          </p>
          <p style={{ marginTop: '1rem' }}>
            <Link to="/" className="btn" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
              Explore Menus
            </Link>
          </p>
        </div>
      ) : (
        <MenuList items={favouriteItems} />
      )}
    </section>
  )
}

export default FavouritesPage
