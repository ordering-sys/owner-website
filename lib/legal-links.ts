// Links to the platform's Terms & Conditions and Privacy Policy, which live on the general
// service website (public-website), not on each shop's site. Set NEXT_PUBLIC_SERVICE_SITE_URL.

export type LegalUrls = { terms: string; privacy: string }

/** null when the service website URL is missing or not http(s), so no broken links are shown. */
export function legalUrls(base = process.env.NEXT_PUBLIC_SERVICE_SITE_URL): LegalUrls | null {
  try {
    const site = new URL(base ?? '')
    if (site.protocol !== 'http:' && site.protocol !== 'https:') return null
    return { terms: new URL('/terms', site).href, privacy: new URL('/privacy', site).href }
  } catch {
    return null
  }
}
