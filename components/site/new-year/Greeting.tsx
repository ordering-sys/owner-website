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

  return <div className={`seasonal-ribbon ny-ribbon ${className}`}>
    <NewYearSparkle className="ny-ribbon-sparkle size-4 shrink-0" />
    <span suppressHydrationWarning>{t('nyGreeting', lang)} {year}</span>
    {left && <span className="ny-countdown" role="timer" aria-label={`${t('nyCountdownLabel', lang)}: ${left.days} ${t('nyDays', lang)} ${left.hours} ${t('nyHours', lang)} ${left.minutes} ${t('nyMinutes', lang)}`}>
      <span aria-hidden="true">{left.days}<small>{t('nyDays', lang)}</small> {pad(left.hours)}<small>{t('nyHours', lang)}</small> {pad(left.minutes)}<small>{t('nyMinutes', lang)}</small> {pad(left.seconds)}<small>{t('nySeconds', lang)}</small></span>
    </span>}
  </div>
}
