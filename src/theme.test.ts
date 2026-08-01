import { describe, expect, it, vi } from 'vitest'
import { resolveTheme, selectTheme } from './theme'

describe('AMIS theme selection', () => {
  it('supports the optional Gray theme for this AMIS profile', () => {
    expect(resolveTheme('gray')).toBe('gray')
  })

  it('migrates legacy values and rejects unknown themes', () => {
    expect(resolveTheme('ocean')).toBe('azure')
    expect(resolveTheme('forest')).toBe('emerald')
    expect(resolveTheme('plum')).toBe('violet')
    expect(resolveTheme('unknown')).toBe('azure')
  })

  it('closes the display picker immediately after selection', () => {
    const setTheme = vi.fn()
    const closePicker = vi.fn()

    selectTheme('gray', setTheme, closePicker)

    expect(setTheme).toHaveBeenCalledWith('gray')
    expect(closePicker).toHaveBeenCalledOnce()
    expect(setTheme.mock.invocationCallOrder[0]).toBeLessThan(closePicker.mock.invocationCallOrder[0])
  })
})
