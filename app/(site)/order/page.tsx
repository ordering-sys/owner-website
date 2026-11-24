import { Suspense } from 'react'
import type { Metadata } from 'next'
import OrderContent from '../../../components/site/order/OrderContent'
import { OrderBones, SkeletonRegion } from '@/components/site/SiteSkeleton'

export const metadata: Metadata = {
  title: 'Menu & ordering',
  description: 'Scan your table QR to browse the shop menu, place an order, and follow its status.',
  robots: { index: false, follow: false },
}

export default function OrderPage() {
  return (
    <Suspense fallback={<SkeletonRegion delayed><OrderBones /></SkeletonRegion>}>
      <OrderContent />
    </Suspense>
  )
}
