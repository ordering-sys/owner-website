import type { SeasonalTemplateKey } from '@/lib/seasonal-template'
import { ChristmasSnowflake } from '@/components/site/christmas/ChristmasArt'

/*
 * One small mark per festival (the falling ornaments, the header badge and the fallback
 * greeting). Hand-drawn in currentColor to match each template's own artwork — no icon library.
 */

/** Rumduol, Cambodia's national flower: three thick petals around a round heart. */
function RumduolMark({ className }: { className: string }) {
  return <svg viewBox="-12 -12 24 24" fill="currentColor" aria-hidden="true" className={className}>
    {[0, 120, 240].map(angle => <path key={angle} d="M0 -1.5C-4.2 -3.5 -5 -9.5 0 -11.2C5 -9.5 4.2 -3.5 0 -1.5Z" transform={`rotate(${angle})`} />)}
    <circle r="4" opacity=".6" />
  </svg>
}

/** A firework burst: long and short rays with dots at the tips. */
function BurstMark({ className }: { className: string }) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4
    const r = i % 2 ? 7 : 10
    return { x: Math.round(Math.cos(a) * r * 10) / 10, y: Math.round(Math.sin(a) * r * 10) / 10 }
  })
  return <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className}>
    {rays.map(({ x, y }) => <path key={`${x}-${y}`} d={`M${x * 0.3} ${y * 0.3}L${x} ${y}`} />)}
    {rays.map(({ x, y }) => <circle key={`d${x}-${y}`} cx={x * 1.15} cy={y * 1.15} r=".9" fill="currentColor" stroke="none" />)}
  </svg>
}

/** A floating lotus lamp on a wavy line of water. */
function LotusLampMark({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 3C13.5 4.6 13.5 6.2 12 7C10.5 6.2 10.5 4.6 12 3Z" opacity=".75" />
    <path d="M12 17C8.5 15 8.5 10.5 12 8C15.5 10.5 15.5 15 12 17Z" />
    <path d="M12 17C7.5 17 4.5 14.5 4 11.5C7.5 11.8 10.5 13.6 12 17ZM12 17C16.5 17 19.5 14.5 20 11.5C16.5 11.8 13.5 13.6 12 17Z" opacity=".65" />
    <path d="M2 20.5C4 19.2 6 19.2 8 20.5S12 21.8 14 20.5S18 19.2 22 20.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
}

/** A lotus flower (Pchum Ben). */
function LotusMark({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 21C7 19 6 11 12 3C18 11 17 19 12 21Z" />
    <path d="M12 21C6 21 2.5 17 2 13C7 13 10.5 16 12 21ZM12 21C18 21 21.5 17 22 13C17 13 13.5 16 12 21Z" opacity=".6" />
  </svg>
}

/** A spotted mushroom (Wonderful Cartoon). */
function MushroomGlyph({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M2.5 12.5C2.5 3.5 21.5 3.5 21.5 12.5Q12 15 2.5 12.5Z" />
    <path d="M9.5 22Q9 16.5 10 14H14Q15 16.5 14.5 22Z" opacity=".6" />
    <circle cx="8" cy="8.6" r="1.6" fill="var(--bg-surface, #fff)" /><circle cx="14.4" cy="7.2" r="1.3" fill="var(--bg-surface, #fff)" />
  </svg>
}

/** A glass cube seen from above, its top face lit (Glass 3D). */
function GlassCubeMark({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M12 2 21 7v10l-9 5-9-5V7Z" fill="currentColor" opacity=".3" />
    <path d="M12 2 21 7l-9 5-9-5Z" fill="currentColor" opacity=".7" />
    <path d="M12 2 21 7v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
}

/** A lotus-bud tower of Angkor Wat on its base, tiers picked out (Angkor Wat). */
function TowerMark({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M5 23H19V20H5ZM7 20H17V16H7Z" opacity=".7" />
    <path d="M7.4 16C7 11.4 8.8 6.4 12 1C15.2 6.4 17 11.4 16.6 16Z" />
    <path d="M7.4 13H16.6M8 10H16M9 7H15" stroke="#fff" strokeWidth=".9" opacity=".45" />
  </svg>
}

/** A paper lantern with its cap and tassel (Chinese New Year). */
function LanternMark({ className }: { className: string }) {
  return <svg viewBox="0 0 32 40" fill="none" aria-hidden="true" className={className}>
    <path d="M11 5h10M16 2v3M10 9C5 13 5 26 10 31h12c5-5 5-18 0-22H10Z" fill="currentColor" opacity=".88" />
    <path d="M16 9v22M8 20h16M12 34h8M16 31v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M10 9h12M10 31h12" stroke="currentColor" strokeWidth="2" />
  </svg>
}

export function SeasonalIcon({ template, className = 'size-5' }: { template: SeasonalTemplateKey; className?: string }) {
  if (template === 'christmas') return <ChristmasSnowflake className={className} />
  if (template === 'khmer_new_year') return <RumduolMark className={className} />
  if (template === 'new_year') return <BurstMark className={className} />
  if (template === 'pchum_ben') return <LotusMark className={className} />
  if (template === 'angkor_wat') return <TowerMark className={className} />
  if (template === 'glass_3d') return <GlassCubeMark className={className} />
  if (template === 'wonder_cartoon') return <MushroomGlyph className={className} />
  if (template === 'water_festival') return <LotusLampMark className={className} />
  return <LanternMark className={className} />
}
