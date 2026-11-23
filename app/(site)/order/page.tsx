import { Suspense } from 'react'
import type { Metadata } from 'next'
import OrderContent from '../../../components/site/order/OrderContent'

export const metadata: Metadata = {
  title: 'Menu & ordering',
  description: 'Scan your table QR to browse the shop menu, place an order, and follow its status.',
  robots: { index: false, follow: false },
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div role="status" className="flex items-center justify-center min-h-[calc(60*var(--vh))]">
          <div className="text-amber-700">កំពុងផ្ទុក...</div>
        </div>
      }
    >
      <OrderContent />
    </Suspense>
  )
}
