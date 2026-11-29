'use client'

import { useSyncExternalStore } from 'react'
import { t, type Lang } from '@/lib/i18n'
import { buddhistEraFor, celebratedLunarYear, khmerDigits, zodiacFor } from '@/components/site/seasonal/zodiac-year'

/*
 * The Khmer New Year's animal year and Buddhist Era, read from the visitor's clock. The server
 * cannot know the visitor's date, so these render nothing during server rendering and appear
 * right after hydration (useSyncExternalStore's server snapshot): hydration-safe.
 * Khmer New Year falls in mid-April; from July on we greet the coming one, like the other
 * year-aware templates.
 */

const noSubscription = () => () => {}
const readYear = () => celebratedLunarYear(new Date())
const noYear = () => 0

function useKhmerYear() {
  return useSyncExternalStore(noSubscription, readYear, noYear)
}

/** " · ឆ្នាំមមែ" / " · Year of the Goat", appended to the greeting. */
export function KhmerYearName({ lang }: { lang: Lang }) {
  const year = useKhmerYear()
  if (!year) return null
  const animal = zodiacFor(year)
  return <span className="kny-year-name"> · {lang === 'km' ? `${t('cnyYearOf', lang)}${animal.km}` : `${t('cnyYearOf', lang)} ${animal.en}`}</span>
}

/** " · ព.ស. ២៥៧១" / " · BE 2571", appended to the footer wish. */
export function KhmerEra({ lang }: { lang: Lang }) {
  const year = useKhmerYear()
  if (!year) return null
  const era = buddhistEraFor(year)
  return <span className="kny-era"> · {t('knyEra', lang)} {lang === 'km' ? khmerDigits(era) : era}</span>
}
