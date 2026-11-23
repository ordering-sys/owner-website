'use client'

import { useEffect, useState } from 'react'
import { t, type Lang } from '@/lib/i18n'
import { celebrationYear, countdownTo, type Countdown } from '@/components/site/new-year/celebration'
import { NewYearSparkle } from '@/components/site/new-year/NewYearArt'

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * "Happy New Year 2027" ribbon with a live countdown to local midnight.
 * The server renders only the greeting; the countdown appears after mount (the guest's
 * clock and time zone are unknown on the server), so markup never mismatches. Once
 * midnight has passed the countdown disappears and the greeting stays.
 */
export function NewYearGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const year = celebrationYear(now ?? new Date())
  const left: Countdown | null = now ? countdownTo(now) : null

  const tiles = left ? [
    { value: String(left.days), unit: t('nyDays', lang) },
    { value: pad(left.hours), unit: t('nyHours', lang) },
    { value: pad(left.minutes), unit: t('nyMinutes', lang) },
    { value: pad(left.seconds), unit: t('nySeconds', lang) },
  ] : []

  return <div className={`ny-greeting ${className}`}>
    <p className="seasonal-ribbon ny-ribbon">
      <NewYearSparkle className="ny-ribbon-sparkle size-4 shrink-0" />
      <span suppressHydrationWarning>{t('nyGreeting', lang)} {year}</span>
    </p>
    {/* Deco flip tiles; the number remounts when it changes, so only that tile flips. */}
    {left && <div className="ny-countdown" role="timer" aria-label={`${t('nyCountdownLabel', lang)}: ${left.days} ${t('nyDays', lang)} ${left.hours} ${t('nyHours', lang)} ${left.minutes} ${t('nyMinutes', lang)}`}>
      {tiles.map(({ value, unit }) => <span key={unit} className="ny-tile" aria-hidden="true">
        <b key={value} className="ny-tile-value">{value}</b>
        <small>{unit}</small>
      </span>)}
    </div>}
  </div>
}
