'use client'

import { flushSync } from 'react-dom'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react'
import type { Lang } from '@/lib/i18n'
import { resolveInitialTheme, THEME_STORAGE_KEY, type Theme } from '@/lib/theme-boot'
import { switchThemeSmoothly } from '@/lib/theme-transition'

/* ─── Types ─── */
export type { Theme }

interface ThemeContextValue {
  theme: Theme
  lang: Lang
  /** Switches light/dark; origin is the button pressed (the new theme spreads from it). */
  toggleTheme: (origin?: Element | null) => void
  setLang: (l: Lang) => void
}

/* ─── Context ─── */
const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  lang: 'km',
  toggleTheme: () => {},
  setLang: () => {},
})

/* ─── Provider ─── */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [lang,  setLangState] = useState<Lang>('km')
  const [mounted, setMounted] = useState(false)

  /* The inline head script (lib/theme-boot.ts) already put the right theme on <html> before
     paint. In development, React's Strict Mode remount resets <html> to its JSX attributes
     (data-theme="dark"), so re-apply the same theme before paint. No-op in production. */
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', resolveInitialTheme())
  }, [])

  /* Read persisted prefs on first mount */
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      let savedLang: Lang | null = null
      try {
        const langValue = localStorage.getItem('cafe-lang')
        if (langValue === 'en' || langValue === 'km') savedLang = langValue
      } catch {
        // Browser storage may be disabled; use the language default.
      }
      setTheme(resolveInitialTheme())
      setLangState(savedLang ?? 'km')
      setMounted(true)
    })
    return () => { active = false }
  }, [])

  /* Apply theme attr to <html> whenever it changes */
  useEffect(() => {
    if (!mounted) return
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('lang', lang === 'km' ? 'km' : 'en')
    try { localStorage.setItem(THEME_STORAGE_KEY, theme) } catch { /* Storage is optional. */ }
  }, [theme, mounted, lang])

  /* Apply lang attr */
  useEffect(() => {
    if (!mounted) return
    document.documentElement.setAttribute('lang', lang === 'km' ? 'km' : 'en')
    try { localStorage.setItem('cafe-lang', lang) } catch { /* Storage is optional. */ }
  }, [lang, mounted])

  const toggleTheme = useCallback((origin?: Element | null) => {
    const next: Theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'
    switchThemeSmoothly(() => {
      // Change the page synchronously so the transition captures the new theme.
      document.documentElement.setAttribute('data-theme', next)
      flushSync(() => setTheme(next))
    }, origin)
  }, [])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('cafe-lang', l)
        document.documentElement.setAttribute('lang', l === 'km' ? 'km' : 'en')
      } catch (err) {
        console.error('Failed to save language preference:', err)
      }
    }
  }, [])

  /* Prevent flash: render nothing until localStorage is read */
  if (!mounted) return null

  return (
    <ThemeContext.Provider value={{ theme, lang, toggleTheme, setLang }}>
      {children}
    </ThemeContext.Provider>
  )
}

/* ─── Hook ─── */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext)
}
