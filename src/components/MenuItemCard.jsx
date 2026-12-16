// src/components/MenuItemCard.jsx
import { memo } from 'react'
import { Link } from 'react-router'

function MenuItemCard({ item, onAdd, isFavorite, onToggleFavorite, canFavorite }) {
  const initial = item.name ? item.name.charAt(0) : '?'

  return (
    <div className="menu-item-card">
      {item.photoUrl
        ? <img className="photo" src={item.photoUrl} alt={item.name} />
        : <div className="thumb">{initial}</div>}
      <span className="category-tag">{item.category}</span>

      {/* Digit 3 personal feature: favourites need an account */}
      {canFavorite === true ? (
        <button
          type="button"
          className="fav-btn"
          onClick={() => onToggleFavorite(item.id)}
          aria-label="Toggle favourite"
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      ) : canFavorite === false ? (
        <Link to="/login" className="fav-login">Log in to save favourites</Link>
      ) : null}

      <h3>{item.name}</h3>
      <p className="item-description">{item.description}</p>
      <p className="price">RM {Number(item.price).toFixed(2)}</p>

      <button
        type="button"
        className="btn"
        disabled={!item.available}
        onClick={() => onAdd(item)}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </div>
  )
}

export default memo(MenuItemCard)
