'use client'

import { useSyncExternalStore } from 'react'
import { t, type Lang } from '@/lib/i18n'
import { cn } from '@/components/site/chinese-new-year/LunarArt'
import { celebratedLunarYear, zodiacFor } from '@/components/site/chinese-new-year/zodiac-year'

/*
 * The zodiac year, read from the visitor's clock. The server cannot know the visitor's date,
 * so both pieces render nothing during server rendering and appear right after hydration
 * (useSyncExternalStore's server snapshot), which keeps the markup hydration-safe.
 */

const noSubscription = () => () => {}
const readYear = () => celebratedLunarYear(new Date())
const noYear = () => 0

function useLunarYear() {
  return useSyncExternalStore(noSubscription, readYear, noYear)
}

const HANZI_FONT = "'Noto Serif SC', 'Noto Serif CJK SC', 'Songti SC', 'SimSun', 'Microsoft YaHei', serif"

/** " · Year of the Goat" / " · ឆ្នាំមមែ", appended to the greeting. */
export function ZodiacYearName({ lang }: { lang: Lang }) {
  const year = useLunarYear()
  if (!year) return null
  const animal = zodiacFor(year)
  return <span className="cny-zodiac-name"> · {lang === 'km' ? `${t('cnyYearOf', lang)}${animal.km}` : `${t('cnyYearOf', lang)} ${animal.en}`}</span>
}

/** A round paper-cut seal with the year's animal character and the year, hanging on a cord. */
export function ZodiacSeal({ className = '' }: { className?: string }) {
  const year = useLunarYear()
  if (!year) return null
  const animal = zodiacFor(year)
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15)
  return <svg viewBox="0 0 80 124" className={`cny-zodiac ${className}`} focusable="false">
    <path d="M40 0V12" stroke={cn.goldDeep} strokeWidth="1.4" />
    <circle cx="40" cy="46" r="34" fill={cn.gold} />
    <circle cx="40" cy="46" r="31" fill={cn.red} />
    <circle cx="40" cy="46" r="26" fill="none" stroke={cn.goldLight} strokeWidth=".9" opacity=".85" />
    {ticks.map(angle => <path key={angle} d="M40 17.5V21" stroke={cn.gold} strokeWidth="1.4" transform={`rotate(${angle} 40 46)`} />)}
    <text x="40" y="43" textAnchor="middle" dominantBaseline="central" fontSize="27" fontWeight="700" fontFamily={HANZI_FONT} fill={cn.goldLight}>{animal.hanzi}</text>
    <text x="40" y="63" textAnchor="middle" fontSize="7.5" fontWeight="700" letterSpacing="1" fill={cn.goldLight}>{year}</text>
    <path d="M40 80V86" stroke={cn.gold} strokeWidth="1.6" />
    <path d="M34 86L40 92L46 86L40 80Z" fill={cn.gold} />
    <path d="M35 94H45L47 120H33Z" fill={cn.red} />
    <path d="M37 95V119M40 95V120M43 95V119" stroke={cn.goldLight} strokeWidth=".9" opacity=".8" />
  </svg>
}
