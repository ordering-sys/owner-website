'use client'

import { useState } from 'react'
import { Wifi } from 'lucide-react'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { useTheme } from '@/lib/theme-context'
import { getGuestWifi } from '@/types/table-access-actions'
import { getLocation } from '@/lib/location'

export function GuestWifi() {
  const { table, token } = useRestaurant()
  const { lang } = useTheme()
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ key: string; success: boolean; ssid: string; password: string } | null>(null)
  const key = JSON.stringify([table, token])
  const current = result?.key === key ? result : null
  async function load() {
    if (!table || !token || busy) return
    setBusy(true)
    try {
      setResult({ key, ...await getGuestWifi(table, token, await getLocation()) })
    } catch {
      setResult({ key, success: false, ssid: '', password: '' })
    } finally { setBusy(false) }
  }
  if (!table || !token) return null
  return <div className="mb-3 rounded-xl border px-3 py-0.5 sm:mb-6 sm:p-4" style={{ borderColor: 'var(--bg-border)', color: 'var(--text-primary)' }}>
    <button type="button" disabled={busy} aria-busy={busy} onClick={() => void load()} className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold" style={{ color: 'var(--primary)' }}><Wifi size={20} aria-hidden="true" />{busy ? (lang === 'km' ? 'កំពុងផ្ទុក…' : 'Loading…') : (lang === 'km' ? 'មើល Wi-Fi សម្រាប់ភ្ញៀវ' : 'Show guest Wi-Fi')}</button>
    {current && <div role="status" className="mt-2 text-sm leading-7">{current.success ? <dl className="grid gap-2"><div><dt className="font-semibold">{lang === 'km' ? 'ឈ្មោះបណ្តាញ' : 'Network'}</dt><dd className="break-all">{current.ssid}</dd></div><div><dt className="font-semibold">{lang === 'km' ? 'ពាក្យសម្ងាត់' : 'Password'}</dt><dd className="break-all">{current.password}</dd></div></dl> : <p>{lang === 'km' ? 'មិនអាចបង្ហាញព័ត៌មាន Wi-Fi បានទេ។ សូមទាក់ទងបុគ្គលិក។' : 'Wi-Fi details are unavailable. Please ask a staff member.'}</p>}</div>}
  </div>
}
