import { themes } from './i18n'
import type { Theme } from './types'

const legacyThemes: Record<string, Theme> = {
  ocean: 'azure',
  forest: 'emerald',
  plum: 'violet',
}

export function resolveTheme(savedTheme: string | null): Theme {
  if (!savedTheme) return 'azure'
  return legacyThemes[savedTheme] ??
    (themes.includes(savedTheme as Theme) ? savedTheme as Theme : 'azure')
}

export function selectTheme(
  theme: Theme,
  setTheme: (theme: Theme) => void,
  closePicker: () => void,
) {
  setTheme(theme)
  closePicker()
}
