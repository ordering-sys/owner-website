'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MapPin, QrCode } from 'lucide-react'
import { t } from '@/lib/i18n'
import { useTheme } from '@/lib/theme-context'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { tableQs } from '@/lib/table-qs'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { ChristmasHolly } from '@/components/site/christmas/SectionDecor'
import { ChristmasVillage } from '@/components/site/christmas/Village'
export function SiteFooter() {
  const { lang } = useTheme()
  const { visit, table, token, template } = useRestaurant()
  const pathname = usePathname()
  const qs = tableQs(table, token)
  const profile = visit?.restaurant
  const christmas = template === 'christmas'
  return <footer className={`site-footer ${christmas ? 'xmas-footer' : ''}`} style={{ paddingBottom: pathname.startsWith('/order') ? '7.5rem' : undefined }}>
    <div className="site-footer-accent" aria-hidden="true" />{christmas && <ChristmasVillage className="xmas-footer-village" />}<div className="relative z-20 mx-auto max-w-6xl px-6 pb-8 pt-12"><div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
      <div><Link href={`/${qs}`} className="mb-4 inline-flex items-center gap-3"><BrandLogo size="md" /><span className="serif text-base font-bold">{profile?.name ?? (lang === 'km' ? 'កុម្ម៉ង់តាម QR' : 'Table ordering')}</span></Link><p className="max-w-sm text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{profile?.description ?? (lang === 'km' ? 'ស្កេន QR នៅតុ ជ្រើសរើសមុខម្ហូប និងតាមដានការកុម្ម៉ង់។' : 'Scan your table QR, choose your meal, and follow your order.')}</p></div>
      <nav aria-label={t('footerExplore', lang)}><p className="label-overline mb-4">{t('footerExplore', lang)}</p><div className="flex flex-col gap-3">{[{ href: '/', label: t('navHome', lang) }, { href: '/order', label: t('navMenu', lang) }, { href: '/map', label: t('navMap', lang) }, { href: '/about', label: t('navAbout', lang) }, { href: '/contact', label: t('navContact', lang) }].map(link => <Link key={link.href} href={`${link.href}${qs}`} className="footer-link">{link.label}</Link>)}</div></nav>
      <div><p className="label-overline mb-4">{t('footerVisit', lang)}</p><p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{profile?.address ?? (lang === 'km' ? 'ព័ត៌មានហាងអាចមើលបានតាម QR នៅតុ។' : 'Restaurant details are available through your table QR.')}</p>{profile?.hours && <p className="mt-3 whitespace-pre-line text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{profile.hours}</p>}<Link href={`/map${qs}`} className="footer-link mt-4 inline-flex items-center gap-2"><MapPin size={16} />{t('navMap', lang)}</Link></div>
    </div><div className="footer-qr-strip"><span className="footer-qr-mark"><QrCode size={19} /></span><p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>{t('footerScanHint', lang)}</p><Link href={`/order${qs}`} className="btn-primary footer-qr-cta">{t('navOrderNow', lang)}</Link></div></div>
    <div className="footer-bottom"><div className="mx-auto max-w-6xl px-6 py-5 text-xs flex flex-wrap items-center justify-between gap-4" style={{ color: 'var(--text-dim)' }}><span>© {new Date().getUTCFullYear()} {profile?.name ?? 'Table ordering'}</span>{christmas && <span className="xmas-footer-wish"><ChristmasHolly />{t('xmasFooterWish', lang)}</span>}</div></div>
  </footer>
}
