'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle, Phone } from 'lucide-react'
import { OrderProgress, StatusHero, TrackIcon } from '@/components/site/tracking/StatusVisuals'
import { type Order } from '@/lib/types'
import { getTrackedOrder, sendWaiterAlert } from './actions'
import { tableQs } from '@/lib/table-qs'
import { consumeOrderPlaced, readOrderAccess } from '@/lib/order-access'
import { getLocation } from '@/lib/location'
import { useTheme } from '@/lib/theme-context'
import { t } from '@/lib/i18n'
import { SkeletonRegion, TrackingBones } from '@/components/site/SiteSkeleton'
import { useSplashHold } from '@/components/site/SiteSplash'

const STATUS_ORDER = ['pending', 'preparing', 'ready', 'completed'] as const

function TrackingContent() {
  const params  = useParams()
  const orderId = params.id as string
  const { lang } = useTheme()
  const router = useRouter()
  const search = useSearchParams()
  const table = search.get('table') ?? ''
  const token = search.get('token') ?? ''
  const key = JSON.stringify([orderId, table, token])

  const [orderState, setOrder] = useState<Order | null>(null)
  const [loadedKey, setLoadedKey] = useState('')
  const order = loadedKey === key ? orderState : null
  const loading = loadedKey !== key
  useSplashHold(loading)
  const [callingWaiter, setCallingWaiter] = useState(false)
  const [waiterCalled, setWaiterCalled] = useState(false)
  const orderAccess = table && token ? { table, token } : null
  const [waiterError, setWaiterError] = useState(false)
  const [justPlaced, setJustPlaced] = useState(false)
  const [realtimeConnected, setRealtimeConnected] = useState(false)
  const [syncError, setSyncError] = useState(false)
  const [retryKey, setRetryKey] = useState(0)
  const callingWaiterRef = useRef(false)

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      const saved = readOrderAccess(orderId)
      if (!table && !token && saved) router.replace(`/tracking/${orderId}${tableQs(saved.table, saved.token)}`)
      setJustPlaced(consumeOrderPlaced(orderId))
    })
    return () => { active = false }
  }, [orderId, table, token, router])

  useEffect(() => {
    if (!orderId) return
    let cancelled = false
    let inFlight = false

    function applyOrder(next: Order) {
      setOrder(previous => previous?.id === next.id && Date.parse(next.updated_at) < Date.parse(previous.updated_at) ? previous : next)
    }

    async function load() {
      if (inFlight) return
      inFlight = true
      try {
        if (!table || !token) {
          if (!cancelled) { setOrder(null); setSyncError(false); setRealtimeConnected(false) }
          return
        }
        const { data, error } = await getTrackedOrder(orderId, { table, token })
        if (error) throw error
        if (!cancelled) {
          if (data) applyOrder(data)
          else setOrder(null)
          setSyncError(false)
          setRealtimeConnected(true)
        }
      } catch (err) {
        console.error(err)
        if (!cancelled) { setOrder(null); setSyncError(true); setRealtimeConnected(false) }
      } finally {
        inFlight = false
        if (!cancelled) setLoadedKey(key)
      }
    }

    void load()

    const refresh = () => { if (!document.hidden) void load() }
    const interval = window.setInterval(refresh, 5000)
    window.addEventListener('focus', refresh)
    window.addEventListener('online', refresh)
    document.addEventListener('visibilitychange', refresh)

    return () => {
      cancelled = true
      window.clearInterval(interval)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('online', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [orderId, table, token, key, retryKey])

  async function callWaiter() {
    if (!order || !orderAccess || waiterCalled || callingWaiterRef.current) return
    callingWaiterRef.current = true
    setCallingWaiter(true)
    setWaiterError(false)
    try {
      await sendWaiterAlert(order.id, { ...orderAccess, location: await getLocation() })
      setWaiterCalled(true)
    } catch (e) { console.error(e); setWaiterError(true) }
    finally { callingWaiterRef.current = false; setCallingWaiter(false) }
  }

  const successNotice = justPlaced && (
    <p role="status" className="rounded-xl border px-4 py-3 text-center font-semibold" style={{ background: 'var(--fresh-glow)', borderColor: 'var(--fresh)', color: 'var(--fresh)' }}>
      {t('orderPlacedSuccess', lang)}
    </p>
  )

  /* ── Loading ── */
  if (loading) {
    return (
      <>
        {successNotice && <div className="mx-auto max-w-lg px-4 pt-8">{successNotice}</div>}
        <SkeletonRegion><TrackingBones /></SkeletonRegion>
      </>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(60*var(--vh))] gap-4 text-center px-4">
        {successNotice}
        <div className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.3)', color: 'var(--red-err)' }}>
          <TrackIcon name="alert" size={28} />
        </div>
        <p className="font-bold text-lg serif" style={{ color: 'var(--text-primary)' }}>{t(syncError ? 'trackingUnavailable' : 'orderNotFound', lang)}</p>
        {syncError && <button type="button" onClick={() => setRetryKey(value => value + 1)} className="btn-primary">{t('tryAgain', lang)}</button>}
      </div>
    )
  }

  const currentIdx = STATUS_ORDER.indexOf(order.status as typeof STATUS_ORDER[number])

  const statusLabel: Record<Order['status'], string> = {
    pending:   t('statusPending',   lang),
    preparing: t('statusPreparing', lang),
    ready:     t('statusReady',     lang),
    completed: t('statusCompleted', lang),
    cancelled: t('statusCancelled', lang),
  }

  const steps = [
    { key: 'pending',   label: t('statusPendingStep',   lang) },
    { key: 'preparing', label: t('statusPreparingStep', lang) },
    { key: 'ready',     label: t('statusReadyStep',     lang) },
  ]

  return (
    <div className="pb-16">
      {/* ── Page header banner ── */}
      <div className="page-banner" style={{ paddingTop: '2.4rem', paddingBottom: '2rem' }}>
        <div className="hero-grain" aria-hidden="true" />
        <div className="relative z-10">
          <p className="label-overline mb-2" style={{ color: 'var(--primary-light)' }}>{t('orderLabel', lang)}</p>
          <h1 className="serif font-bold" style={{ fontSize: 'clamp(1.5rem,calc(4*var(--vw)),2rem)', color: '#edf0f4' }}>
            #{order.id.slice(0, 8).toUpperCase()}
          </h1>
          <p className="text-xs mt-1" style={{ color: 'rgba(237,240,244,0.5)' }}>
            {new Date(order.created_at).toLocaleString(lang === 'km' ? 'km-KH' : 'en-US')}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-lg px-4 py-6 space-y-4">
        {successNotice}

        {/* ── Status card ── */}
        <div className="card p-6 text-center">
          <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold mb-5 status-${order.status}`} role="status">
            {statusLabel[order.status]}
          </div>
          <StatusHero status={order.status} lang={lang} />
          {order.status !== 'cancelled' && <OrderProgress currentIndex={currentIdx} steps={steps} />}
        </div>

        {/* ── Order summary ── */}
        <div className="card p-5">
          <h2 className="font-bold text-base serif mb-4" style={{ color: 'var(--primary)' }}>
            {t('orderItems', lang)}
          </h2>
          <div className="space-y-1">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2.5"
                style={{ borderBottom: idx < order.items.length - 1 ? '1px solid var(--bg-border)' : 'none' }}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                    {lang === 'km' ? item.name_km : item.name_en}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-dim)' }}>
                    {lang === 'km' ? item.name_en : item.name_km} × {item.quantity}
                  </p>
                  {item.sugar_level != null && <p className="mt-1 text-xs" style={{ color: 'var(--primary)' }}>{t('sugarLevel', lang)}: {item.sugar_level}%</p>}
                </div>
                <p className="font-bold text-sm ml-3" style={{ color: 'var(--primary)' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="divider my-4" />
          <div className="flex items-center justify-between">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>{t('total', lang)}</span>
            <span className="text-xl font-bold serif" style={{ color: 'var(--primary)' }}>${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* ── Call waiter ── */}
        {orderAccess && (order.status === 'ready' || order.status === 'preparing') && (
          <button
            onClick={callWaiter}
            disabled={callingWaiter || waiterCalled}
            className="w-full rounded-xl py-4 font-bold text-base flex items-center justify-center gap-3 transition-all"
            style={
              waiterCalled
                ? { background: 'rgba(76,175,130,0.1)', border: '1px solid rgba(76,175,130,0.3)', color: 'var(--green-ok)', cursor: 'default' }
                : { background: 'var(--bg-surface)', border: '1px solid var(--primary)', color: 'var(--primary)', boxShadow: 'var(--shadow-sm)' }
            }
            aria-live="polite"
          >
            {callingWaiter ? (
              <><span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" aria-hidden="true" /> {t('calling', lang)}</>
            ) : waiterCalled ? (
              <><CheckCircle className="w-5 h-5" aria-hidden="true" /> {t('waiterOnWay', lang)}</>
            ) : (
              <><Phone className="w-5 h-5" aria-hidden="true" /> {t('callWaiter', lang)}</>
            )}
          </button>
        )}
        {waiterCalled && <p role="status" className="text-center text-sm" style={{ color: 'var(--green-ok)' }}>{t('waiterOnWay', lang)}</p>}
        {waiterError && <p role="alert" className="text-center text-sm" style={{ color: 'var(--red-err)' }}>{t('waiterCallFailed', lang)}</p>}

        {/* ── Completed ── */}
        {order.status === 'completed' && (
          <div
            className="card p-6 text-center"
            style={{ border: '1px solid rgba(200,145,58,0.3)', background: 'rgba(200,145,58,0.05)' }}
          >
            <span className="mx-auto mb-3 grid size-14 place-items-center rounded-full" style={{ background: 'var(--primary-glow)', color: 'var(--primary)' }}><TrackIcon name="cup" size={28} /></span>
            <p className="font-bold text-lg serif" style={{ color: 'var(--primary)' }}>{t('thankYou', lang)}</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{t('enjoyMeal', lang)}</p>
          </div>
        )}

        {/* ── Live indicator ── */}
        <div className="flex items-center justify-center gap-2 py-2">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: realtimeConnected && !syncError ? 'var(--green-ok)' : 'var(--amber-warn)' }} aria-hidden="true" />
          <p className="text-xs" style={{ color: 'var(--text-dim)' }}>{t(realtimeConnected && !syncError ? 'liveUpdates' : 'checkingUpdates', lang)}</p>
        </div>
      </div>
    </div>
  )
}

export default function TrackingPage() {
  return <Suspense fallback={<SkeletonRegion delayed><TrackingBones /></SkeletonRegion>}><TrackingContent /></Suspense>
}
