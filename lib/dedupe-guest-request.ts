const pending = new Map<string, Promise<unknown>>()

// React development effects may mount twice. Keep one in-flight request per
// action and table QR, without retaining a result after the request settles.
export function dedupeGuestRequest<T>(key: string, load: () => Promise<T>): Promise<T> {
  const existing = pending.get(key)
  if (existing) return existing as Promise<T>

  const request = Promise.resolve().then(load).finally(() => {
    if (pending.get(key) === request) pending.delete(key)
  })
  pending.set(key, request)
  return request
}
