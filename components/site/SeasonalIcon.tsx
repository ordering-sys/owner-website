import { Flower2, Sparkles, Waves } from 'lucide-react'
import type { SeasonalTemplateKey } from '@/lib/seasonal-template'
import { ChristmasSnowflake } from '@/components/site/christmas/ChristmasArt'

export function SeasonalIcon({ template, className = 'size-5' }: { template: SeasonalTemplateKey; className?: string }) {
  if (template === 'christmas') return <ChristmasSnowflake className={className} />
  if (template === 'khmer_new_year') return <Flower2 className={className} aria-hidden="true" />
  if (template === 'new_year') return <Sparkles className={className} aria-hidden="true" />
  if (template === 'water_festival') return <Waves className={className} aria-hidden="true" />
  return <svg viewBox="0 0 32 40" fill="none" aria-hidden="true" className={className}><path d="M11 5h10M16 2v3M10 9C5 13 5 26 10 31h12c5-5 5-18 0-22H10Z" fill="currentColor" opacity=".88" /><path d="M16 9v22M8 20h16M12 34h8M16 31v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M10 9h12M10 31h12" stroke="currentColor" strokeWidth="2" /></svg>
}
