import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Water Festival template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const waterFestivalLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/water-festival/WaterDecor').then(mod => mod.waterFestivalDecor.Atmosphere)),
}
