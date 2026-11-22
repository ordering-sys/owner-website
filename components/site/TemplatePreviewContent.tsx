'use client'

import { CoffeeBeanRain } from '@/components/site/CoffeeBeanRain'
import { Hero3DShowcase } from '@/components/site/Hero3DShowcase'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { seasonalTemplates } from '@/lib/seasonal-template'
import { useTheme } from '@/lib/theme-context'
import { SeasonalIcon } from '@/components/site/SeasonalIcon'
import { seasonalDecorFor } from '@/components/site/seasonal/registry'
import { ArrowRight, QrCode, UtensilsCrossed } from 'lucide-react'

export function TemplatePreviewContent() {
  const { template } = useRestaurant()
  const { lang } = useTheme()
  const preset = template ? seasonalTemplates[template] : null
  const decor = seasonalDecorFor(template)
  const themed = decor !== null
  return <main className="overflow-x-clip">
    <div className="border-b px-5 py-2 text-center text-xs font-semibold" style={{ borderColor: 'var(--bg-border)', background: 'var(--bg-surface)', color: 'var(--text-secondary)' }}>Preview only · Guest ordering is disabled</div>
    <section className="hero-section">
      <div className="hero-bg" aria-hidden="true" /><div className="hero-grain" aria-hidden="true" />
      {!decor && <CoffeeBeanRain />}
      {decor && <decor.Hero />}
      <div className="hero-content mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          {decor ? <decor.Greeting lang={lang} className="mb-5" /> : preset && template && <p className="seasonal-ribbon mb-5"><SeasonalIcon template={template} />{lang === 'km' ? preset.labelKm : preset.label}</p>}
          <h1 className="heading-hero max-w-xl" style={{ color: 'var(--text-primary)' }}>{lang === 'km' ? 'សូមស្វាគមន៍មកកាន់ហាងរបស់អ្នក' : 'Welcome to your restaurant'}</h1>
          <p className="mt-5 max-w-xl text-base leading-8" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? 'មើលរូបរាងពិសេសមុនពេលបង្ហាញដល់ភ្ញៀវ។' : 'See the seasonal design before guests see it.'}</p>
          <span className="btn-primary mt-7 inline-flex min-h-12 items-center px-5">{lang === 'km' ? 'មើលម៉ឺនុយ' : 'View menu'}</span>
        </div>
        <Hero3DShowcase />
      </div>
    </section>
    <section className={`border-t ${themed ? 'relative season-steps' : ''}`} style={themed ? { borderColor: 'var(--bg-border)' } : { borderColor: 'var(--bg-border)', background: 'var(--bg-surface)' }}>{decor && <decor.SectionTopper />}<div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-14"><p className={`label-overline mb-2 ${themed ? 'season-label' : ''}`}>{decor && <decor.LabelMark />}{lang === 'km' ? 'របៀបកម្ម៉ង់' : 'TABLE-SIDE ORDERING'}</p><h2 className={`heading-section ${themed ? 'mb-3' : 'mb-7'}`}>{lang === 'km' ? 'បីជំហានដើម្បីកម្ម៉ង់' : 'Three steps to your cup'}</h2>{decor && <div className="mb-7"><decor.HeadingRule /></div>}<div className="grid gap-4 md:grid-cols-3">{[
      { Icon: QrCode, title: lang === 'km' ? 'ស្កេន QR' : 'Scan the QR', description: lang === 'km' ? 'បើកម៉ឺនុយពីកូដនៅតុ។' : 'Open the menu from your table.' },
      { Icon: UtensilsCrossed, title: lang === 'km' ? 'ជ្រើសរើសម្ហូប' : 'Pick your order', description: lang === 'km' ? 'ជ្រើសកាហ្វេ និងម្ហូបដែលអ្នកចូលចិត្ត។' : 'Choose coffee, food and notes.' },
      { Icon: ArrowRight, title: lang === 'km' ? 'ទទួលម្ហូប' : 'We bring it over', description: lang === 'km' ? 'តាមដានការកម្ម៉ង់របស់អ្នក។' : 'Follow the order to your table.' },
    ].map(({ Icon, title, description }, index) => <article key={title} data-tilt={themed ? '' : undefined} className={`home-step-card relative overflow-hidden rounded-xl border p-6 ${themed ? 'season-step-card' : ''}`} style={themed ? undefined : { borderColor: 'var(--bg-border)', background: 'var(--bg-base)' }}>
      {decor ? <decor.StepArt index={index} /> : <Icon className="mb-5 size-6" style={{ color: 'var(--primary)' }} aria-hidden="true" />}
      <h3 className="relative z-10 mb-2 font-bold">{title}</h3><p className="relative z-10 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>{description}</p>
    </article>)}</div></div></section>
    <section className="mx-auto max-w-6xl px-5 py-10"><h2 className="heading-section">{lang === 'km' ? 'មុខម្ហូបពេញនិយម' : 'Popular menu'}</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{['Coffee', 'Iced drink', 'Dessert'].map((item, index) => <div key={item} data-tilt={themed ? '' : undefined} className={`card overflow-hidden rounded-xl border p-5 ${themed ? 'season-menu-card' : ''}`} style={{ borderColor: themed ? undefined : 'var(--bg-border)' }}><div className="mb-4 aspect-[4/3] rounded-lg" style={{ background: 'var(--primary-glow)' }} />{decor && <decor.MenuTag index={index} />}<p className="font-semibold">{item}</p><p className="mt-1 text-sm" style={{ color: 'var(--primary)' }}>$3.00</p></div>)}</div></section>
  </main>
}
