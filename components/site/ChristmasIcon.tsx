import { Bell, CandyCane, Gift, Snowflake, Sparkles, Star, TreePine } from 'lucide-react'

export const christmasParticleIcons = ['snowflake', 'tree', 'gift', 'star', 'bell', 'candy-cane', 'sparkle'] as const
export type ChristmasIconName = (typeof christmasParticleIcons)[number]

const icons = {
  snowflake: Snowflake,
  tree: TreePine,
  gift: Gift,
  star: Star,
  bell: Bell,
  'candy-cane': CandyCane,
  sparkle: Sparkles,
} as const

export function ChristmasIcon({ name, className = 'size-5' }: { name: ChristmasIconName; className?: string }) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden="true" strokeWidth={1.8} />
}

const stepIcons: ChristmasIconName[] = ['tree', 'gift', 'bell']

export function ChristmasStepDecoration({ index }: { index: number }) {
  const name = stepIcons[index % stepIcons.length]
  return <>
    <span className="christmas-step-icon" aria-hidden="true"><ChristmasIcon name={name} className="size-5" /></span>
    <span className="christmas-step-watermark" aria-hidden="true"><ChristmasIcon name={name} className="size-full" /></span>
  </>
}
