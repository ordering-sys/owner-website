'use client'

import { useEffect, useState } from 'react'
import { getGuestMenu } from '@/types/restaurant-actions'
import type { MenuItem } from '@/lib/types'

export function useGuestMenu(table: string | null, token: string | null) {
  const key = JSON.stringify([table, token])
  const hasQr = Boolean(table?.trim() && token?.trim())
  const [state, setState] = useState<{ key: string; items: MenuItem[]; error: boolean } | null>(null)
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    if (!hasQr || !table || !token) return
    let active = true
    let sequence = 0
    async function refresh() {
      const request = ++sequence
      try {
        const result = await getGuestMenu(table!, token!)
        if (active && request === sequence) setState({ key, items: result.data ?? [], error: !!result.error })
      } catch {
        if (active && request === sequence) setState({ key, items: [], error: true })
      }
    }
    void refresh()
    window.addEventListener('focus', refresh)
    return () => { active = false; window.removeEventListener('focus', refresh) }
  }, [hasQr, key, table, token, retry])
  const current = state?.key === key ? state : null
  return { items: current?.items ?? [], loading: hasQr && !current, error: current?.error ?? false, reload: () => setRetry(value => value + 1) }
}
