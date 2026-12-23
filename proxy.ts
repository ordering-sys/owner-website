import { NextResponse, type NextRequest } from 'next/server'
import { hostRestaurantId, UnknownSiteError } from './lib/site-host'

/**
 * The wildcard DNS sends every shop name here, so an address no shop uses gets a 404.
 * This runs before rendering because the root layout streams a 200 before a page can call notFound().
 */
export async function proxy(request: NextRequest) {
  try {
    await hostRestaurantId()
  } catch (error) {
    if (error instanceof UnknownSiteError) return NextResponse.rewrite(new URL('/_not-found', request.url), { status: 404 })
    // A database failure must not hide a real shop; table access still checks the address itself.
    console.error('Shop address lookup failed:', error)
  }
  return NextResponse.next()
}

// Pages and server actions only; files (anything with an extension) and Next.js assets skip the lookup.
export const config = { matcher: ['/((?!_next/|.*\\.[^/]+$).*)'] }
