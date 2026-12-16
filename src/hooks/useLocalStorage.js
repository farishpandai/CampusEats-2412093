import { useCallback, useEffect, useState } from 'react'

function read(key, initialValue) {
  if (!key) return initialValue
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  } catch {
    return initialValue
  }
}

// key === null means "do not save" (e.g. a guest): the value lives in memory only.
// When the key changes (user A logs out, user B logs in) the value is re-read for the new key.
export function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => ({ key, value: read(key, initialValue) }))

  if (state.key !== key) {
    setState({ key, value: read(key, initialValue) })
  }

  useEffect(() => {
    if (!state.key || state.key !== key) return
    try {
      localStorage.setItem(state.key, JSON.stringify(state.value))
    } catch {
      // ignore storage write errors
    }
  }, [key, state])

  const setValue = useCallback((next) => {
    setState((prev) => ({
      key: prev.key,
      value: typeof next === 'function' ? next(prev.value) : next,
    }))
  }, [])

  const value = state.key === key ? state.value : read(key, initialValue)
  return [value, setValue]
}
