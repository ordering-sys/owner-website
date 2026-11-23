/*
 * Chinese zodiac for the Chinese New Year template. Pure functions, no React, so they can be
 * unit-tested and used on the server or the client.
 */

export type ZodiacAnimal = { en: string; km: string; hanzi: string }

/** The twelve animals in cycle order, starting with the Rat (year 4 CE, 2020, 2032 …). */
export const zodiacAnimals: readonly ZodiacAnimal[] = [
  { en: 'Rat', km: 'ជូត', hanzi: '鼠' },
  { en: 'Ox', km: 'ឆ្លូវ', hanzi: '牛' },
  { en: 'Tiger', km: 'ខាល', hanzi: '虎' },
  { en: 'Rabbit', km: 'ថោះ', hanzi: '兔' },
  { en: 'Dragon', km: 'រោង', hanzi: '龍' },
  { en: 'Snake', km: 'ម្សាញ់', hanzi: '蛇' },
  { en: 'Horse', km: 'មមី', hanzi: '馬' },
  { en: 'Goat', km: 'មមែ', hanzi: '羊' },
  { en: 'Monkey', km: 'វក', hanzi: '猴' },
  { en: 'Rooster', km: 'រកា', hanzi: '雞' },
  { en: 'Dog', km: 'ច', hanzi: '狗' },
  { en: 'Pig', km: 'កុរ', hanzi: '豬' },
]

/**
 * The lunar new year being celebrated on a given date. Chinese New Year falls between late
 * January and mid-February, and restaurants switch the template on in the weeks around it, so
 * from July onwards we greet the coming year (a December preview shows next year's animal).
 */
export function celebratedLunarYear(date: Date) {
  return date.getMonth() >= 6 ? date.getFullYear() + 1 : date.getFullYear()
}

/** The zodiac animal of a lunar year (2027 → Goat). */
export function zodiacFor(year: number): ZodiacAnimal {
  return zodiacAnimals[(((year - 4) % 12) + 12) % 12]
}
