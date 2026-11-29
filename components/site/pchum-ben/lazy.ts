import dynamic from 'next/dynamic'
import type { SeasonalDecor } from '@/components/site/seasonal/registry'

/*
 * Lazy entry for the Pchum Ben template: each piece loads from its own client chunk, so
 * pages download this template's art only while it is active. The import path is written out
 * per piece so the build can see and preload the chunk; server rendering is unchanged.
 */
export const pchumBenLazyDecor: SeasonalDecor = {
  Hero: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.Hero)),
  Greeting: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.Greeting)),
  SectionTopper: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.SectionTopper)),
  StepArt: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.StepArt)),
  MenuTag: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.MenuTag)),
  LabelMark: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.LabelMark)),
  HeadingRule: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.HeadingRule)),
  PhotoDecor: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.PhotoDecor)),
  PageArt: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.PageArt)),
  BannerArt: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.BannerArt)),
  FooterScene: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.FooterScene)),
  FooterWish: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.FooterWish)),
  HeaderAccent: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.HeaderAccent)),
  LogoMark: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.LogoMark)),
  Atmosphere: dynamic(() => import('@/components/site/pchum-ben/PchumDecor').then(mod => mod.pchumBenDecor.Atmosphere)),
}
