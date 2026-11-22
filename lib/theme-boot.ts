/*
 * Theme bootstrapping shared by the root layout and ThemeProvider.
 *
 * The server always renders data-theme="dark". THEME_BOOT_SCRIPT runs inline in <head>
 * while the HTML is parsed, so the saved (or system) theme is on <html> before the first
 * paint and light-mode visitors never see a dark flash. See Next's guide
 * "preventing-flash-before-hydration". ThemeProvider uses resolveInitialTheme() so React
 * agrees with what the script applied.
 */

export type Theme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'cafe-theme'

/** Saved preference, else the system setting. Safe when storage is blocked. */
export function resolveInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Storage can be disabled (private mode, strict settings); fall back to the system theme.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Same rule as resolveInitialTheme, as a self-contained string for an inline <head> script. */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=null;try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}if(t!=="dark"&&t!=="light")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`
