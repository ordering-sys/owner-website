import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Valentine template: each piece loads from its own client chunk, so pages
 * download this template's art only while it is active. The import path is written out per piece
 * so the build can see and preload the chunk; server rendering is unchanged.
 */
export const valentineLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/valentine/ValentineDecor').then(mod => mod.valentineDecor.Atmosphere)),
}
