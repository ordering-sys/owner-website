'use client'

import { useEffect, useState } from 'react'
import { getGuestMenu } from '@/types/restaurant-actions'
import type { MenuItem } from '@/lib/types'
import { dedupeGuestRequest } from '@/lib/dedupe-guest-request'

export function useGuestMenu(table: string | null, token: string | null) {
  const key = JSON.stringify([table, token])
  const hasQr = Boolean(table?.trim() && token?.trim())
  const [state, setState] = useState<{ key: string; items: MenuItem[]; error: boolean } | null>(null)
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    if (!hasQr || !table || !token) return
    let active = true
    let sequence = 0
    let lastRequestAt = 0
    async function refresh() {
      lastRequestAt = performance.now()
      const request = ++sequence
      try {
        const result = await dedupeGuestRequest(`menu:${key}`, () => getGuestMenu(table!, token!))
        if (active && request === sequence) setState({ key, items: result.data ?? [], error: !!result.error })
      } catch {
        if (active && request === sequence) setState({ key, items: [], error: true })
      }
    }
    void refresh()
    const onVisible = () => {
      if (document.visibilityState === 'visible' && performance.now() - lastRequestAt >= 30_000) void refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => { active = false; document.removeEventListener('visibilitychange', onVisible) }
  }, [hasQr, key, table, token, retry])
  const current = state?.key === key ? state : null
  return { items: current?.items ?? [], loading: hasQr && !current, error: current?.error ?? false, reload: () => setRetry(value => value + 1) }
}
