/**
 * Owner-uploaded website images arrive from the database. Only plain public HTTPS links are
 * rendered; anything else falls back to the built-in image.
 */
export function safeImageUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 2048) return null
  try {
    const url = new URL(trimmed)
    if (url.protocol !== 'https:' || url.username || url.password) return null
    return url.href
  } catch { return null }
}

/** The owner's hero images in display order, without blanks or duplicates. Empty = use the defaults. */
export function customHeroImages(main: string | null | undefined, second: string | null | undefined): string[] {
  return [...new Set([main, second].filter((url): url is string => Boolean(url)))]
}
