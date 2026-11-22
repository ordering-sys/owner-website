'use client'

import { Suspense, type ReactNode } from 'react'
import { TableLocationGate } from '@/components/site/TableLocationGate'
import { TableCartProvider } from '@/components/site/TableCartProvider'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { MobileBottomNav } from '@/components/site/MobileBottomNav'
import { RestaurantProvider } from '@/components/site/RestaurantProvider'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { Snowfall } from '@/components/site/christmas/Snowfall'
import { SeasonalTiltCards } from '@/components/site/seasonal/TiltCards'
import { SeasonalScrollEffects } from '@/components/site/seasonal/ScrollEffects'

/** Shared motion (tilt, scroll reveal, scroll scenes) for any seasonal template, plus each template's own atmosphere. */
function SeasonalAtmosphere() {
  const { template } = useRestaurant()
  if (!template) return null
  return <>
    {template === 'christmas' && <Snowfall />}
    <SeasonalTiltCards />
    <SeasonalScrollEffects />
  </>
}

export default function OwnerSiteLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p role="status" className="p-8 text-center">កំពុងផ្ទុក… / Loading…</p>}>
    <RestaurantProvider><div className="flex min-h-screen flex-col" style={{ background: 'var(--bg-base)' }}>
      <SeasonalAtmosphere />
      <SiteHeader />
      <div className="flex-1 pb-20 pt-16 md:pb-0"><TableCartProvider>
        <Suspense fallback={null}><TableLocationGate>{children}</TableLocationGate></Suspense>
      </TableCartProvider></div>
      <Suspense fallback={null}><SiteFooter /></Suspense>
      <MobileBottomNav />
    </div></RestaurantProvider>
  </Suspense>
}
