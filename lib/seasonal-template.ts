export const seasonalTemplateKeys = ['christmas', 'khmer_new_year', 'chinese_new_year', 'new_year', 'water_festival', 'pchum_ben', 'angkor_wat', 'glass_3d', 'wonder_cartoon', 'valentine'] as const
export type SeasonalTemplateKey = (typeof seasonalTemplateKeys)[number]

export const seasonalTemplates: Record<SeasonalTemplateKey, { label: string; labelKm: string; accent: string; glass: string; secondaryRgb: string }> = {
  christmas: { label: 'Christmas', labelKm: 'បុណ្យណូអែល', accent: '#d7474e', glass: '#316c59', secondaryRgb: '55 133 100' },
  khmer_new_year: { label: 'Khmer New Year', labelKm: 'ចូលឆ្នាំខ្មែរ', accent: '#e8ad37', glass: '#4e9b79', secondaryRgb: '78 155 121' },
  chinese_new_year: { label: 'Chinese New Year', labelKm: 'ចូលឆ្នាំចិន', accent: '#d83c37', glass: '#a9822e', secondaryRgb: '217 178 73' },
  new_year: { label: 'New Year', labelKm: 'ឆ្នាំថ្មី', accent: '#7d73d8', glass: '#427ca8', secondaryRgb: '66 124 168' },
  water_festival: { label: 'Khmer Water Festival', labelKm: 'បុណ្យអុំទូក', accent: '#319ec4', glass: '#386baa', secondaryRgb: '80 190 210' },
  pchum_ben: { label: 'Pchum Ben', labelKm: 'បុណ្យភ្ជុំបិណ្ឌ', accent: '#c9a04e', glass: '#6e1f2b', secondaryRgb: '110 31 43' },
  angkor_wat: { label: 'Angkor Wat', labelKm: 'ប្រាសាទអង្គរវត្ត', accent: '#c9a24e', glass: '#4a3324', secondaryRgb: '74 51 36' },
  glass_3d: { label: 'Glass 3D', labelKm: 'កញ្ចក់ 3D', accent: '#6a5ae0', glass: '#2f2a78', secondaryRgb: '47 181 214' },
  valentine: { label: "Valentine's Day", labelKm: 'ទិវាបុណ្យនៃក្តីស្រឡាញ់', accent: '#d9466f', glass: '#7a2341', secondaryRgb: '240 138 166' },
  wonder_cartoon: { label: 'Wonderful Cartoon', labelKm: 'ពិភពតុក្កតាដ៏អស្ចារ្យ', accent: '#c94a3a', glass: '#26304f', secondaryRgb: '63 181 154' },
}

export function isSeasonalTemplateKey(value: unknown): value is SeasonalTemplateKey {
  return typeof value === 'string' && seasonalTemplateKeys.includes(value as SeasonalTemplateKey)
}

export function activeSeasonalTemplate(key: unknown, startsAt: string | null, endsAt: string | null, now: number): SeasonalTemplateKey | null {
  if (!isSeasonalTemplateKey(key)) return null
  if (!startsAt && !endsAt) return key
  if (!startsAt || !endsAt) return null
  const start = Date.parse(startsAt)
  const end = Date.parse(endsAt)
  return Number.isFinite(start) && Number.isFinite(end) && start <= now && now < end ? key : null
}
