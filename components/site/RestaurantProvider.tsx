'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { LoaderCircle, QrCode } from 'lucide-react'
import { getRestaurantVisit } from '@/types/restaurant-actions'
import type { RestaurantVisit } from '@/lib/restaurant-types'
import { useTheme } from '@/lib/theme-context'

const RestaurantContext = createContext<{ visit: RestaurantVisit | null; table: string; token: string }>({ visit: null, table: '', token: '' })
export function useRestaurant() { return useContext(RestaurantContext) }

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const params = useSearchParams()
  const table = params.get('table') ?? ''
  const token = params.get('token') ?? ''
  const key = JSON.stringify([table, token])
  const hasQr = Boolean(table || token)
  const { lang } = useTheme()
  const [state, setState] = useState<{ key: string; data?: RestaurantVisit; error?: string } | null>(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    if (!hasQr) return
    let active = true
    let request = 0
    async function refresh() {
      const current = ++request
      try {
        const result = await getRestaurantVisit(table, token)
        if (active && current === request) setState({ key, ...result })
      } catch {
        if (active && current === request) setState({ key, error: 'Unable to connect. Please try again. / មិនអាចភ្ជាប់បានទេ។ សូមព្យាយាមម្តងទៀត។' })
      }
    }
    void refresh()
    window.addEventListener('focus', refresh)
    return () => { active = false; window.removeEventListener('focus', refresh) }
  }, [hasQr, key, table, token, retry])

  const current = state?.key === key ? state : null
  if (hasQr && !current) return <main className="flex min-h-screen items-center justify-center gap-3 px-5" style={{ color: 'var(--text-primary)', background: 'var(--bg-base)' }}><LoaderCircle size={22} className="animate-spin" /><p role="status">{lang === 'km' ? 'កំពុងពិនិត្យ QR កូដ…' : 'Checking your restaurant QR…'}</p></main>
  if (hasQr && !current?.data) return <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center" style={{ color: 'var(--text-primary)', background: 'var(--bg-base)' }}><QrCode size={44} style={{ color: 'var(--primary)' }} /><h1 className="serif text-2xl font-bold">{lang === 'km' ? 'សូមស្កេន QR កូដនៅតុ' : 'Scan the QR on your table'}</h1><p role="alert" className="max-w-md text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{current?.error}</p><button className="btn-primary min-h-12" onClick={() => setRetry(value => value + 1)}>{lang === 'km' ? 'ព្យាយាមម្តងទៀត' : 'Try again'}</button></main>
  return <RestaurantContext.Provider value={{ visit: hasQr ? current?.data ?? null : null, table, token }}>{children}</RestaurantContext.Provider>
}
