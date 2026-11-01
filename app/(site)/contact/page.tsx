'use client'

import Link from 'next/link'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { useTheme } from '@/lib/theme-context'
import { tableQs } from '@/lib/table-qs'

export default function ContactPage() {
  const { visit, table, token } = useRestaurant()
  const { lang } = useTheme()
  const profile = visit?.restaurant
  const details = [
    { label: lang === 'km' ? 'ទីតាំង' : 'Address', value: profile?.address, Icon: MapPin },
    { label: lang === 'km' ? 'ទូរស័ព្ទ' : 'Phone', value: profile?.phone, Icon: Phone, href: profile?.phone && /^[+\d ()-]+$/.test(profile.phone) ? `tel:${profile.phone.replace(/[^+\d]/g, '')}` : undefined },
    { label: lang === 'km' ? 'អ៊ីមែល' : 'Email', value: profile?.email, Icon: Mail, href: profile?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) ? `mailto:${encodeURIComponent(profile.email)}` : undefined },
    { label: lang === 'km' ? 'ម៉ោងបើក' : 'Opening hours', value: profile?.hours, Icon: Clock3 },
  ]
  return <main className="mx-auto max-w-4xl px-5 py-12 sm:py-16"><header className="mb-10 text-center"><p className="label-overline mb-3">{profile?.name ?? (lang === 'km' ? 'ហាងរបស់អ្នក' : 'Your restaurant')}</p><h1 className="heading-section">{lang === 'km' ? 'ទំនាក់ទំនង និងទីតាំង' : 'Contact & visit'}</h1></header>
    <section className="card p-6 sm:p-9"><h2 className="serif mb-7 text-2xl font-bold">{profile?.name ?? (lang === 'km' ? 'សូមស្កេន QR នៅតុ' : 'Scan your table QR')}</h2><div className="grid gap-7 sm:grid-cols-2">{details.map(({ label, value, Icon, href }) => <div key={label} className="flex items-start gap-3"><Icon size={20} className="mt-1 shrink-0" style={{ color: 'var(--primary)' }} /><div><h3 className="mb-2 text-sm font-bold">{label}</h3>{value ? href ? <a href={href} className="break-all text-sm underline" style={{ color: 'var(--text-secondary)' }}>{value}</a> : <p className="whitespace-pre-line text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{value}</p> : <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? 'សូមទាក់ទងបុគ្គលិក' : 'Please ask a staff member'}</p>}</div></div>)}</div><Link href={`/map${tableQs(table, token)}`} className="btn-primary mt-9 min-h-12"><MapPin size={17} />{lang === 'km' ? 'មើលផែនទី' : 'View location'}</Link></section>
  </main>
}
