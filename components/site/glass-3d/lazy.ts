import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Glass 3D template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const glass3dLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/glass-3d/GlassDecor').then(mod => mod.glass3dDecor.Atmosphere)),
}
