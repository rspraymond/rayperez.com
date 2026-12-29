import { describe, expect, it } from 'vitest'
import { toSlug } from './toSlug'

describe('toSlug', () => {
  it.each([
    ['Red Ventures', 'red-ventures'],
    ['RE/MAX', 're-max'],
    ['DHI Group, Inc. (Dice.com)', 'dhi-group-inc-dice-com'],
  ])('turns %s into %s', (text, slug) => {
    expect(toSlug(text)).toBe(slug)
  })
})
