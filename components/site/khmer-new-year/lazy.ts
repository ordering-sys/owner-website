import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Khmer New Year template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const khmerNewYearLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/khmer-new-year/SongkranDecor').then(mod => mod.khmerNewYearDecor.Atmosphere)),
}
