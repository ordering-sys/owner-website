'use client'

import { Suspense, type ReactNode } from 'react'
import { TableLocationGate } from '@/components/site/TableLocationGate'
import { TableCartProvider } from '@/components/site/TableCartProvider'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { MobileBottomNav } from '@/components/site/MobileBottomNav'
import { RestaurantProvider } from '@/components/site/RestaurantProvider'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { SeasonalTiltCards } from '@/components/site/seasonal/TiltCards'
import { SeasonalScrollEffects } from '@/components/site/seasonal/ScrollEffects'
import { seasonalDecorFor } from '@/components/site/seasonal/registry'
import { PageHoldFallback, SiteSplash } from '@/components/site/SiteSplash'

/** Shared motion (tilt, scroll reveal, scroll scenes) for any seasonal template, plus a designed template's own atmosphere. */
function SeasonalAtmosphere() {
  const { template } = useRestaurant()
  if (!template) return null
  const decor = seasonalDecorFor(template)
  return <>
    {decor && <decor.Atmosphere />}
    <SeasonalTiltCards />
    <SeasonalScrollEffects />
  </>
}

export default function OwnerSiteLayout({ children }: { children: ReactNode }) {
  // SiteSplash sits outside every Suspense boundary, so it is mounted once and covers the first load
  // until the shop and the page's data are ready. Inner fallbacks hold it rather than show an empty page.
  return <>
    <SiteSplash />
    <Suspense fallback={null}>
      <RestaurantProvider><div className="flex min-h-[calc(100*var(--vh))] flex-col overflow-x-clip" style={{ background: 'var(--bg-base)' }}>
        <SeasonalAtmosphere />
        <SiteHeader />
        <div className="flex-1 pb-20 pt-16 lg:pb-0"><TableCartProvider>
          <Suspense fallback={<PageHoldFallback />}><TableLocationGate>{children}</TableLocationGate></Suspense>
        </TableCartProvider></div>
        <Suspense fallback={null}><SiteFooter /></Suspense>
        <MobileBottomNav />
      </div></RestaurantProvider>
    </Suspense>
  </>
}
