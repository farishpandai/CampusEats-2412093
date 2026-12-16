import { describe, it, expect } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
  it('adds an item when it is not in the list without mutating the input', () => {
    const initial = ['2412093-m1']
    const result = toggleFavourite(initial, '2412093-m2')
    expect(result).toEqual(['2412093-m1', '2412093-m2'])
    expect(initial).toEqual(['2412093-m1'])
  })

  it('removes an item when it is already in the list', () => {
    const result = toggleFavourite(['2412093-m1', '2412093-m2'], '2412093-m1')
    expect(result).toEqual(['2412093-m2'])
  })

  it('toggling the same item twice returns to the original list', () => {
    const once = toggleFavourite(['2412093-m1'], '2412093-m2')
    const twice = toggleFavourite(once, '2412093-m2')
    expect(twice).toEqual(['2412093-m1'])
  })

  it('adds cleanly to an empty list', () => {
    expect(toggleFavourite([], '2412093-m1')).toEqual(['2412093-m1'])
  })
})
