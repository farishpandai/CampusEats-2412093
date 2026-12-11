import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const depsKey = JSON.stringify(deps)
  const [state, setState] = useState({ depsKey: null, data: initial, hasData: false, error: null })

  useEffect(() => {
    const args = JSON.parse(depsKey)
    if (args.some((d) => d == null)) return // wait until e.g. user.uid exists
    const unsubscribe = subscribe(
      ...args,
      (value) => setState({ depsKey, data: value, hasData: true, error: null }),
      (err) => setState({ depsKey, data: null, hasData: false, error: err.message }),
    )
    return unsubscribe
  }, [subscribe, depsKey])

  const active = state.depsKey === depsKey
  return {
    data: active && state.hasData ? state.data : initial,
    loading: !active,
    error: active ? state.error : null,
  }
}
