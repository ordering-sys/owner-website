import { createElement, Suspense, type ComponentType } from 'react'
import type { Lang } from '@/lib/i18n'
import type { SeasonalTemplateKey } from '@/lib/seasonal-template'
import { christmasLazyDecor } from '@/components/site/christmas/lazy'
import { newYearLazyDecor } from '@/components/site/new-year/lazy'
import { waterFestivalLazyDecor } from '@/components/site/water-festival/lazy'
import { chineseNewYearLazyDecor } from '@/components/site/chinese-new-year/lazy'
import { khmerNewYearLazyDecor } from '@/components/site/khmer-new-year/lazy'
import { pchumBenLazyDecor } from '@/components/site/pchum-ben/lazy'
import { angkorWatLazyDecor } from '@/components/site/angkor-wat/lazy'
import { glass3dLazyDecor } from '@/components/site/glass-3d/lazy'
import { wonderCartoonLazyDecor } from '@/components/site/wonder-cartoon/lazy'
import { valentineLazyDecor } from '@/components/site/valentine/lazy'

/*
 * One entry per fully designed seasonal template. Pages ask for the active template's
 * decoration and render its pieces, so they never name a specific template:
 *
 *   const decor = seasonalDecorFor(template)
 *   {decor && <decor.Hero />}
 *
 * Structural styling uses neutral classes (season-card, season-photo, season-label …) that
 * each template styles in its own stylesheet, scoped to [data-seasonal-template="…"].
 * Entries are lazy (see <template>/lazy.ts): only the active template's art is downloaded.
 * Templates without an entry keep the generic look. All pieces are decorative (aria-hidden),
 * except Greeting and FooterWish, which are short visible text.
 */

export type PageScene = 'about' | 'contact' | 'map'

export type SeasonalDecor = {
  /** Background scene behind the home hero. */
  Hero: ComponentType
  /** Small greeting ribbon above the hero heading. */
  Greeting: ComponentType<{ lang: Lang; className?: string }>
  /** Decoration along the top edge of a `relative` section. */
  SectionTopper: ComponentType
  /** Icon art for the three "how it works" cards. */
  StepArt: ComponentType<{ index: number }>
  /** Small accent hanging in the corner of a featured menu card. */
  MenuTag: ComponentType<{ index?: number }>
  /** Mark placed before a section label (inside `.season-label`). */
  LabelMark: ComponentType
  /** Short rule placed under a section heading. */
  HeadingRule: ComponentType
  /** Decoration around a framed photo (sibling of `.season-photo`, inside a `relative` wrapper). */
  PhotoDecor: ComponentType
  /** Pair of scenes beside an inner page title (inside `.season-page-head`). */
  PageArt: ComponentType<{ scene: PageScene }>
  /** Scene inside the dark menu banner (`.season-banner`). */
  BannerArt: ComponentType
  /** Scene along the top of the footer (`.season-footer`). */
  FooterScene: ComponentType<{ className?: string }>
  /** Seasonal wish in the footer's bottom row. */
  FooterWish: ComponentType<{ lang: Lang }>
  /** Decoration along the bottom edge of the site header. */
  HeaderAccent: ComponentType
  /** Small mark attached to the logo. */
  LogoMark: ComponentType
  /** Site-wide ambient layer (snow, confetti …), fixed behind content. */
  Atmosphere: ComponentType
}

/**
 * Gives every lazy piece its own Suspense boundary. The first render of a lazy piece suspends
 * briefly (even when its chunk is cached); without a boundary of its own that suspension reaches the
 * page-level boundary, and React hides the WHOLE page for at least ~300ms — the black flash seen when
 * navigating to Home as the menu cards (and their MenuTag) first appear. Now only the ornament waits.
 * Built once per template so component identities stay stable between renders.
 */
function contained(decor: SeasonalDecor): SeasonalDecor {
  const pieces: Record<string, ComponentType<object>> = {}
  for (const [name, Piece] of Object.entries(decor) as [string, ComponentType<object>][]) {
    const Contained = (props: object) => createElement(Suspense, { fallback: null }, createElement(Piece, props))
    Contained.displayName = `Seasonal${name}`
    // Exposed so tests can check the wrapped piece is still the code-split one.
    pieces[name] = Object.assign(Contained, { piece: Piece })
  }
  return pieces as unknown as SeasonalDecor
}

const registry: Partial<Record<SeasonalTemplateKey, SeasonalDecor>> = {
  christmas: contained(christmasLazyDecor),
  new_year: contained(newYearLazyDecor),
  water_festival: contained(waterFestivalLazyDecor),
  chinese_new_year: contained(chineseNewYearLazyDecor),
  khmer_new_year: contained(khmerNewYearLazyDecor),
  pchum_ben: contained(pchumBenLazyDecor),
  angkor_wat: contained(angkorWatLazyDecor),
  glass_3d: contained(glass3dLazyDecor),
  wonder_cartoon: contained(wonderCartoonLazyDecor),
  valentine: contained(valentineLazyDecor),
}

export function seasonalDecorFor(template: SeasonalTemplateKey | null | undefined): SeasonalDecor | null {
  return template ? registry[template] ?? null : null
}
