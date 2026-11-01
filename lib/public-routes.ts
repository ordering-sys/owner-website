export type PublicSearchParams = Record<string, string | string[] | undefined>

export function orderEntryHref(params: PublicSearchParams): string {
  const query = new URLSearchParams()
  for (const key of ['table', 'token'] as const) {
    const value = params[key]
    if (value !== undefined) query.set(key, Array.isArray(value) ? value[0] ?? '' : value)
  }
  return query.size ? `/order?${query.toString()}` : '/order'
}
