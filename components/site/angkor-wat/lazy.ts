import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Angkor Wat template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const angkorWatLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/angkor-wat/AngkorDecor').then(mod => mod.angkorWatDecor.Atmosphere)),
}
