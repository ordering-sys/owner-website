import type { CSSProperties } from 'react'
import { legalUrls } from '@/lib/legal-links'
import { t, type Lang } from '@/lib/i18n'

/**
 * Terms & Conditions and Privacy Policy links. 'order' puts them in a sentence under the
 * Place Order button; 'links' shows the two links alone (footer). Renders nothing until the
 * service website URL is configured. Opens in a new tab so a guest's cart stays open.
 */
export function LegalLinks({ lang, variant, className = '', style }: { lang: Lang; variant: 'order' | 'links'; className?: string; style?: CSSProperties }) {
  const urls = legalUrls()
  if (!urls) return null
  const link = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-80">{label}<span className="sr-only"> {t('opensNewTab', lang)}</span></a>
  const terms = link(urls.terms, t('legalTerms', lang))
  const privacy = link(urls.privacy, t('legalPrivacy', lang))
  if (variant === 'links') return <span className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>{terms}{privacy}</span>
  return <p className={className} style={style}>{t('legalOrderLead', lang)} {terms} {t('legalAnd', lang)} {privacy}{t('legalOrderEnd', lang)}</p>
}
