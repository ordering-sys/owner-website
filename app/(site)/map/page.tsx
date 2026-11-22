'use client'

import Link from 'next/link'
import { MapPin, ExternalLink, QrCode } from 'lucide-react'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { ChristmasPageArt } from '@/components/site/christmas/ChristmasDecor'
import { useTheme } from '@/lib/theme-context'
import { tableQs } from '@/lib/table-qs'

export default function MapPage() {
  const { visit, table, token, template } = useRestaurant()
  const christmas = template === 'christmas'
  const { lang } = useTheme()
  const coordinates = visit?.table.latitude != null && visit.table.longitude != null ? `${visit.table.latitude},${visit.table.longitude}` : null
  return <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
    <header className={`mb-9 text-center ${christmas ? 'xmas-page-head' : ''}`}>{christmas && <ChristmasPageArt scene="map" />}<p className="label-overline mb-3">{visit?.restaurant.name ?? (lang === 'km' ? 'ទីតាំងហាង' : 'Restaurant location')}</p><h1 className="heading-section">{lang === 'km' ? 'ស្វែងរកហាងរបស់អ្នក' : 'Find your restaurant'}</h1><p className="mt-4 text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{visit ? (lang === 'km' ? `ទីតាំងសម្រាប់តុ ${visit.table.number}` : `Location for your visit at table ${visit.table.number}`) : (lang === 'km' ? 'ស្កេន QR នៅតុ ដើម្បីមើលទីតាំងហាង។' : 'Scan your table QR to see that restaurant’s location.')}</p></header>
    {coordinates ? <section data-xmas-reveal={christmas ? '' : undefined} className={`card overflow-hidden ${christmas ? 'xmas-card relative' : ''}`}><iframe title={visit?.restaurant.name ?? 'Restaurant location'} src={`https://maps.google.com/maps?q=${encodeURIComponent(coordinates)}&z=17&output=embed`} referrerPolicy="no-referrer" loading="lazy" className="min-h-[360px] w-full border-0" /><div className="flex flex-wrap items-center justify-between gap-5 p-6"><div><h2 className="flex items-center gap-2 font-bold"><MapPin size={19} style={{ color: 'var(--primary)' }} />{visit?.restaurant.name}</h2><p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{visit?.restaurant.address ?? coordinates}</p></div><a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coordinates)}`} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-12"><ExternalLink size={17} />{lang === 'km' ? 'ទទួលទិសដៅ' : 'Get directions'}</a></div></section> : <div data-xmas-reveal={christmas ? '' : undefined} className={`card flex flex-col items-center gap-4 p-10 text-center ${christmas ? 'xmas-card relative' : ''}`}><QrCode size={35} style={{ color: 'var(--primary)' }} /><p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? 'មិនទាន់មានទីតាំងសម្រាប់ហាងនេះទេ។ សូមទាក់ទងបុគ្គលិក។' : 'A location is not available for this visit. Please ask a staff member.'}</p></div>}
    <div className="mt-7 text-center"><Link href={`/order${tableQs(table, token)}`} className="btn-outline min-h-12">{lang === 'km' ? 'មើលម៉ឺនុយ' : 'View menu'}</Link></div>
  </main>
}
