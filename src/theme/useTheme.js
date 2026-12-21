import { useSyncExternalStore } from 'react'
import { abonnerTheme, basculerTheme, themeActuel } from './theme.js'

export function useTheme() {
  const theme = useSyncExternalStore(abonnerTheme, themeActuel, () => 'clair')
  return { theme, sombre: theme === 'sombre', basculer: basculerTheme }
}
