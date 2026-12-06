import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Wonderful Cartoon template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const wonderCartoonLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/wonder-cartoon/CartoonDecor').then(mod => mod.wonderCartoonDecor.Atmosphere)),
}
