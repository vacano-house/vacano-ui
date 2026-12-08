import { describe, expect, it } from 'vitest'

import { shouldCloseOnRelease } from './helpers'

describe('shouldCloseOnRelease', () => {
  it('keeps the sheet open when it is not dragged down', () => {
    expect(shouldCloseOnRelease({ offset: 0, height: 400, velocity: 2 })).toBe(false)
  })

  it('closes past 25% of the sheet height', () => {
    expect(shouldCloseOnRelease({ offset: 100, height: 400, velocity: 0 })).toBe(true)
    expect(shouldCloseOnRelease({ offset: 99, height: 400, velocity: 0 })).toBe(false)
  })

  it('closes on a fast downward flick regardless of distance', () => {
    expect(shouldCloseOnRelease({ offset: 20, height: 400, velocity: 0.6 })).toBe(true)
  })

  it('ignores slow movement and upward flicks', () => {
    expect(shouldCloseOnRelease({ offset: 20, height: 400, velocity: 0.2 })).toBe(false)
    expect(shouldCloseOnRelease({ offset: 20, height: 400, velocity: -1 })).toBe(false)
  })

  it('falls back to velocity when the height is unknown', () => {
    expect(shouldCloseOnRelease({ offset: 300, height: 0, velocity: 0 })).toBe(false)
    expect(shouldCloseOnRelease({ offset: 300, height: 0, velocity: 1 })).toBe(true)
  })
})
