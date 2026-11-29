import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the New Year template: each piece loads from its own client chunk, so pages
 * download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const newYearLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/new-year/NewYearDecor').then(mod => mod.newYearDecor.Atmosphere)),
}
