const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

function load(file, mocks = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), {
    fileName: file, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
  })
  const loaded = { exports: {} }
  new Function('require', 'module', 'exports', outputText)(name => {
    if (name === 'react/jsx-runtime') return require('react/jsx-runtime')
    if (name === '@/lib/rate-limit' && !(name in mocks)) return { allow: () => true, clientIp: async () => 'test', limits: {}, RATE_LIMITED_MESSAGE: 'rate limited' }
    if (!(name in mocks)) throw new Error(`Unexpected import: ${name}`)
    return mocks[name]
  }, loaded, loaded.exports)
  return loaded.exports
}
const routes = load('lib/public-routes.ts')

test('owner home remains accessible and carries QR credentials into its links', () => {
  assert.equal(routes.orderEntryHref({}), '/order')
  const table = 'តុ 1 & 2', token = 'abc+/?#&='
  const url = new URL(routes.orderEntryHref({ table, token }), 'https://orders.example')
  assert.equal(url.pathname, '/order')
  assert.equal(url.searchParams.get('table'), table)
  assert.equal(url.searchParams.get('token'), token)
  assert.equal(routes.orderEntryHref({ token: ['one', 'two'], next: 'https://other.example' }), '/order?token=one')
  const Page = load('app/(site)/page.tsx', {
    'next/image': { default: 'Image' },
    'next/link': { default: 'Link' },
    'lucide-react': Object.fromEntries(['ArrowRight', 'MapPin', 'QrCode', 'UtensilsCrossed'].map(name => [name, name])),
    '@/components/site/CoffeeBeanRain': { CoffeeBeanRain: 'CoffeeBeanRain' },
    '@/components/site/Hero3DShowcase': { Hero3DShowcase: 'Hero3DShowcase' },
    '@/components/site/SeasonalIcon': { SeasonalIcon: 'SeasonalIcon' },
    '@/components/site/ChristmasIcon': { ChristmasIcon: 'ChristmasIcon', ChristmasStepDecoration: 'ChristmasStepDecoration' },
    '@/components/site/TemplatePreviewContent': { TemplatePreviewContent: 'TemplatePreviewContent' },
    '@/components/site/MenuImage': { MenuImage: 'MenuImage' },
    '@/components/site/RestaurantProvider': { useRestaurant: () => ({ visit: { restaurant: { name: 'Test cafe', description: 'Hello' } }, table, token }) },
    '@/lib/use-guest-menu': { useGuestMenu: () => ({ items: [{ id: 'one', available: true, name_en: 'Coffee', name_km: 'កាហ្វេ', category: 'Drinks', price: 2 }], loading: false }) },
    '@/lib/theme-context': { useTheme: () => ({ lang: 'en' }) },
    '@/lib/table-qs': { tableQs: (table, token) => `?${new URLSearchParams({ table, token })}` },
    '@/lib/i18n': { t: key => key },
    '@/lib/seasonal-template': { seasonalTemplates: {} },
  }).default
  const page = Page()
  assert.equal(page.type, 'main')
  const links = []
  function visit(element) {
    if (Array.isArray(element)) return element.forEach(visit)
    if (!React.isValidElement(element)) return
    if (element.type === 'Link') links.push(element.props.href)
    visit(element.props.children)
  }
  visit(page)
  assert.deepEqual(links.map(href => new URL(href, 'https://orders.example').pathname), ['/order', '/map', '/order', '/order', '/about', '/map'])
  for (const href of links) {
    const destination = new URL(href, 'https://orders.example')
    assert.equal(destination.searchParams.get('table'), table)
    assert.equal(destination.searchParams.get('token'), token)
  }
})

test('without a table QR, the site layout remains and Home shows its own scan prompt', () => {
  const Provider = load('components/site/RestaurantProvider.tsx', {
    react: React,
    'next/navigation': { useSearchParams: () => new URLSearchParams(), usePathname: () => '/' },
    'lucide-react': { LoaderCircle: () => null, QrCode: () => null },
    '@/types/restaurant-actions': { getRestaurantVisit: () => { throw new Error('Should not fetch without QR') } },
    '@/lib/theme-context': { useTheme: () => ({ lang: 'en' }) },
      '@/lib/dedupe-guest-request': { dedupeGuestRequest: (_key, load) => load() },
    '@/lib/public-appearance': { publicAppearanceStyle: () => ({}) },
    '@/lib/seasonal-template': { activeSeasonalTemplate: () => null, isSeasonalTemplateKey: () => false, seasonalTemplates: {} },
  }).RestaurantProvider
  const layout = renderToStaticMarkup(React.createElement(Provider, null, React.createElement('span', null, 'Site navigation')))
  assert.match(layout, /Site navigation/)

  for (const [table, token] of [['', ''], ['12', ''], ['', 'secret']]) {
    const Page = load('app/(site)/page.tsx', {
      'next/image': { default: 'Image' },
      'next/link': { default: 'Link' },
      'lucide-react': Object.fromEntries(['ArrowRight', 'MapPin', 'QrCode', 'UtensilsCrossed'].map(name => [name, () => null])),
      '@/components/site/CoffeeBeanRain': { CoffeeBeanRain: () => { throw new Error('No animation before scan') } },
      '@/components/site/Hero3DShowcase': { Hero3DShowcase: () => { throw new Error('No animation before scan') } },
      '@/components/site/SeasonalIcon': { SeasonalIcon: () => null },
      '@/components/site/ChristmasIcon': { ChristmasIcon: () => null, ChristmasStepDecoration: () => null },
      '@/components/site/TemplatePreviewContent': { TemplatePreviewContent: () => null },
      '@/components/site/MenuImage': { MenuImage: () => { throw new Error('No menu before scan') } },
      '@/components/site/RestaurantProvider': { useRestaurant: () => ({ visit: null, table, token }) },
      '@/lib/use-guest-menu': { useGuestMenu: () => ({ items: [], loading: false }) },
      '@/lib/theme-context': { useTheme: () => ({ lang: 'en' }) },
      '@/lib/table-qs': { tableQs: () => '' },
      '@/lib/i18n': { t: key => key },
      '@/lib/seasonal-template': { seasonalTemplates: {} },
    }).default
    const html = renderToStaticMarkup(React.createElement(Page))
    assert.match(html, /Scan your table QR to open Home/)
    assert.doesNotMatch(html, /hero-section/)
  }
})

test('owner website always mounts restaurant verification and the shop layout', () => {
  const Layout = load('app/(site)/layout.tsx', {
    react: React,
    ...Object.fromEntries(['TableLocationGate', 'TableCartProvider', 'SiteFooter', 'SiteHeader', 'MobileBottomNav', 'RestaurantProvider'].map(name => [`@/components/site/${name}`, { [name]: name }])),
    '@/components/site/CoffeeBeanRain': { CoffeeBeanRain: 'CoffeeBeanRain' },
  }).default
  const result = Layout({ children: 'Shop content' })
  assert.equal(result.type, React.Suspense)
  assert.equal(result.props.children.type, 'RestaurantProvider')
})

test('Christmas replaces every falling coffee bean with a festive icon', () => {
  const particles = ['tree', 'snowman', 'santa-hat', 'bell', 'star', 'bauble', 'wreath', 'gift', 'snowflake', 'candy-cane', 'holly', 'gingerbread', 'bow', 'candle', 'stocking', 'sleigh']
  function renderParticles(template) {
    const { CoffeeBeanRain } = load('components/site/CoffeeBeanRain.tsx', {
      react: React,
      'next/image': { default: props => React.createElement('img', { src: props.src, alt: props.alt }) },
      '@/components/site/RestaurantProvider': { useRestaurant: () => ({ template }) },
      '@/components/site/SeasonalIcon': { SeasonalIcon: () => null },
      '@/components/site/ChristmasOrnament': {
        christmasOrnaments: particles,
        ChristmasOrnament: ({ name }) => React.createElement('span', { 'data-icon': name }),
      },
    })
    return renderToStaticMarkup(React.createElement(CoffeeBeanRain))
  }
  const christmas = renderParticles('christmas')
  assert.equal((christmas.match(/data-icon=/g) ?? []).length, 16)
  assert.doesNotMatch(christmas, /coffee-bean-3d\.png/)
  assert.match(christmas, /data-icon="tree"/)
  assert.match(renderParticles(null), /coffee-bean-3d\.png/)
})
