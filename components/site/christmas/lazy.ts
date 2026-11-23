import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Christmas template: each piece loads from its own client chunk, so pages
 * download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const christmasLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/christmas/ChristmasDecor').then(mod => mod.christmasDecor.Atmosphere)),
}
