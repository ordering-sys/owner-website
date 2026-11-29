import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Chinese New Year template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const chineseNewYearLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/chinese-new-year/LunarDecor').then(mod => mod.chineseNewYearDecor.Atmosphere)),
}
