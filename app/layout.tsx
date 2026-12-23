import type { Metadata, Viewport } from 'next'
import './globals.css'
import './seasonal.css'
import './christmas.css'
import './new-year.css'
import './water-festival.css'
import './chinese-new-year.css'
import './khmer-new-year.css'
import './pchum-ben.css'
import './angkor-wat.css'
import './glass-3d.css'
import './wonder-cartoon.css'
import './valentine.css'
import { ThemeProvider } from '@/lib/theme-context'
import { THEME_BOOT_SCRIPT } from '@/lib/theme-boot'
import { MOTION_BOOT_SCRIPT } from '@/lib/motion-boot'
import { PAGE_SCALE_BOOT_SCRIPT } from '@/lib/page-scale'
import { PageScaleSync } from '@/components/PageScaleSync'

const siteTitle = 'Shop QR Scan System'
const siteDescription = 'Scan QR codes to view products, promotions, and place orders easily'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.NEXT_PUBLIC_PRODUCTION_URL
    ? `https://${process.env.NEXT_PUBLIC_PRODUCTION_URL}`
    : 'http://localhost:3003')
const socialImage = {
  url: '/images/coffee-thumbnail.png',
  alt: 'Coffee at Shop QR Scan System',
}

export const metadata: Metadata = {
  referrer: 'no-referrer',
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${siteTitle}` },
  description: siteDescription,
  applicationName: siteTitle,
  openGraph: {
    type: 'website',
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
    locale: 'km_KH',
    alternateLocale: ['en_US'],
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="km"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className="h-full notranslate"
      translate="no"
      suppressHydrationWarning
    >
      <head>
        <meta name="google" content="notranslate" />
        {/* Applies the saved/system theme before first paint, so light mode never flashes dark. Constant script, no user data. safe-anything:ignore */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        {/* Picks the "lite" seasonal motion profile on phones and low-power devices before first paint. Constant script, no user data. safe-anything:ignore */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
        {/* Scales the whole page uniformly on screens wider than 1440px, before the first paint. Constant script, no user data. safe-anything:ignore */}
        <script dangerouslySetInnerHTML={{ __html: PAGE_SCALE_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col notranslate" translate="no">
        <PageScaleSync />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
