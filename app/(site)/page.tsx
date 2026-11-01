import { redirect } from 'next/navigation'
import { orderEntryHref, type PublicSearchParams } from '@/lib/public-routes'

export default async function OwnerHome({ searchParams }: { searchParams: Promise<PublicSearchParams> }) {
  redirect(orderEntryHref(await searchParams))
}
