import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

// favourites/{uid}  ->  { items: [itemId, ...] }  (digit 3 personal feature)
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []),
    onError,
  )
}

// setDoc with merge creates the document the first time, then updates it.
export function addFavourite(uid, itemId) {
  return setDoc(doc(db, 'favourites', uid), { items: arrayUnion(itemId) }, { merge: true })
}

export function removeFavourite(uid, itemId) {
  return setDoc(doc(db, 'favourites', uid), { items: arrayRemove(itemId) }, { merge: true })
}
