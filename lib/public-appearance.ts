import type { CSSProperties } from 'react'
import type { Theme } from '@/lib/theme-context'

const hexPattern = /^#[0-9a-fA-F]{6}$/
type RGB = [number, number, number]

function rgb(hex: string): RGB {
  return [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16)) as RGB
}

function hex([red, green, blue]: RGB): string {
  return `#${[red, green, blue].map(value => Math.round(value).toString(16).padStart(2, '0')).join('')}`
}

function blend(start: RGB, end: RGB, amount: number): RGB {
  return start.map((value, index) => value + (end[index] - value) * amount) as RGB
}

function luminance([red, green, blue]: RGB): number {
  const [r, g, b] = [red, green, blue].map(value => {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// Dark mode uses dark text on the accent; light mode uses white text.
export function readableAccent(color: string, theme: Theme): string {
  const original = rgb(color)
  const target: RGB = theme === 'dark' ? [255, 255, 255] : [0, 0, 0]
  const acceptable = (candidate: RGB) => {
    const value = luminance(candidate)
    return theme === 'dark' ? value >= 0.36 : value <= 0.18
  }
  if (acceptable(original)) return color.toLowerCase()
  let low = 0
  let high = 1
  for (let step = 0; step < 16; step++) {
    const middle = (low + high) / 2
    if (acceptable(blend(original, target, middle))) high = middle
    else low = middle
  }
  return hex(blend(original, target, high))
}

export function publicAppearanceStyle(accent: string | null, glass: string | null, theme: Theme): CSSProperties {
  const variables: Record<string, string> = {}
  if (accent && hexPattern.test(accent)) {
    const primary = readableAccent(accent, theme)
    const channels = rgb(primary)
    variables['--primary'] = primary
    variables['--primary-dark'] = theme === 'dark' ? primary : hex(blend(channels, [0, 0, 0], 0.18))
    variables['--primary-light'] = theme === 'dark' ? hex(blend(channels, [255, 255, 255], 0.15)) : primary
    variables['--primary-glow'] = `rgb(${channels.join(' ')} / 15%)`
    variables['--shadow-primary'] = `0 4px 18px rgb(${channels.join(' ')} / 30%)`
    variables['--brand-rgb'] = channels.join(' ')
  }
  if (glass && hexPattern.test(glass)) {
    const channels = rgb(glass)
    variables['--glass-tint'] = `rgb(${channels.join(' ')} / ${theme === 'dark' ? '16%' : '10%'})`
  }
  return variables as CSSProperties
}
