import type { CSSProperties } from 'react'

export const christmasOrnaments = [
  'tree', 'snowman', 'santa-hat', 'bell',
  'star', 'bauble', 'wreath', 'gift',
  'snowflake', 'candy-cane', 'holly', 'gingerbread',
  'bow', 'candle', 'stocking', 'sleigh',
] as const

export type ChristmasOrnamentName = (typeof christmasOrnaments)[number]

export function ChristmasOrnament({ name, className = 'size-8' }: { name: ChristmasOrnamentName; className?: string }) {
  const index = christmasOrnaments.indexOf(name)
  const column = index % 4
  const row = Math.floor(index / 4)
  const style: CSSProperties = {
    backgroundImage: 'url(/images/christmas-ornaments-atlas.webp)',
    backgroundSize: '400% 400%',
    backgroundPosition: `${column * 100 / 3}% ${row * 100 / 3}%`,
    backgroundRepeat: 'no-repeat',
  }

  return <span aria-hidden="true" className={`inline-block shrink-0 ${className}`} style={style} />
}
