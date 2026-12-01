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
    // Pure helper with no imports: tests use the real one unless they mock it.
    if (name === '@/lib/category' && !(name in mocks)) return load('lib/category.ts')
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
    '@/components/site/seasonal/registry': { seasonalDecorFor: () => null },
    '@/components/site/SiteSkeleton': { HOME_MENU_GRID: '', MenuCardBones: 'MenuCardBones', SkeletonRegion: 'SkeletonRegion' },
    '@/components/site/SiteSplash': { useSplashHold: () => {} },
    '@/components/site/TemplatePreviewContent': { TemplatePreviewContent: 'TemplatePreviewContent' },
    '@/components/site/MenuImage': { MenuImage: 'MenuImage' },
    '@/components/site/ShopPhoto': { ShopPhoto: 'ShopPhoto' },
    '@/lib/shop-images': load('lib/shop-images.ts'),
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
    '@/components/site/SiteSplash': { markRestaurantReady: () => {}, rememberSplash: () => {} },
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
      '@/components/site/seasonal/registry': { seasonalDecorFor: () => null },
      '@/components/site/SiteSkeleton': { HOME_MENU_GRID: '', MenuCardBones: 'MenuCardBones', SkeletonRegion: 'SkeletonRegion' },
      '@/components/site/SiteSplash': { useSplashHold: () => {} },
      '@/components/site/TemplatePreviewContent': { TemplatePreviewContent: () => null },
      '@/components/site/MenuImage': { MenuImage: () => { throw new Error('No menu before scan') } },
      '@/components/site/ShopPhoto': { ShopPhoto: () => { throw new Error('No shop photo before scan') } },
      '@/lib/shop-images': load('lib/shop-images.ts'),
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
    '@/components/site/seasonal/TiltCards': { SeasonalTiltCards: 'SeasonalTiltCards' },
    '@/components/site/seasonal/registry': { seasonalDecorFor: () => null },
    '@/components/site/SiteSplash': { SiteSplash: 'SiteSplash', PageHoldFallback: 'PageHoldFallback' },
    '@/components/site/seasonal/ScrollEffects': { SeasonalScrollEffects: 'SeasonalScrollEffects' },
  }).default
  const result = Layout({ children: 'Shop content' })
  // The first-load splash is mounted once, outside every Suspense boundary, so it never restarts.
  const [splash, boundary] = result.props.children
  assert.equal(splash.type, 'SiteSplash')
  assert.equal(boundary.type, React.Suspense)
  assert.equal(boundary.props.children.type, 'RestaurantProvider')
})

test('Christmas snowfall uses custom SVG flakes, and coffee beans stay for other templates', () => {
  const art = load('components/site/christmas/ChristmasArt.tsx', { react: React })
  const { Snowfall } = load('components/site/christmas/Snowfall.tsx', { react: React, '@/components/site/christmas/ChristmasArt': art })
  const snow = renderToStaticMarkup(React.createElement(Snowfall))
  assert.equal((snow.match(/class="xmas-flake is-(far|mid|near)"/g) ?? []).length, 24)
  for (const depth of ['far', 'mid', 'near']) assert.match(snow, new RegExp(`xmas-flake is-${depth}`))
  assert.equal((snow.match(/<svg/g) ?? []).length, 24)
  assert.match(snow, /^<div class="xmas-snowfall" aria-hidden="true">/)
  assert.doesNotMatch(snow, /<img/)

  const { CoffeeBeanRain } = load('components/site/CoffeeBeanRain.tsx', {
    react: React,
    'next/image': { default: props => React.createElement('img', { src: props.src, alt: props.alt }) },
    '@/components/site/RestaurantProvider': { useRestaurant: () => ({ template: null }) },
    '@/components/site/SeasonalIcon': { SeasonalIcon: () => null },
  })
  assert.match(renderToStaticMarkup(React.createElement(CoffeeBeanRain)), /coffee-bean-3d.png/)
})

test('Christmas artwork never uses an icon library', () => {
  const dir = path.join(__dirname, '..', 'components/site/christmas')
  for (const file of fs.readdirSync(dir)) assert.doesNotMatch(fs.readFileSync(path.join(dir, file), 'utf8'), /lucide-react|react-icons|@heroicons/, file)
  const art = load('components/site/christmas/ChristmasArt.tsx', { react: React })
  for (const [name, Art] of Object.entries(art)) {
    const html = renderToStaticMarkup(React.createElement(Art, {}))
    assert.match(html, /aria-hidden="true"/, name)
    assert.match(html, /focusable="false"/, name)
  }
})

test('Christmas hero scene renders 3D ornaments as hidden decoration', () => {
  const art = load('components/site/christmas/ChristmasArt.tsx', { react: React })
  const pointer = load('components/site/seasonal/useFinePointerMotion.ts', { react: React })
  const motion = load('components/site/seasonal/useHeroSceneMotion.ts', { react: React, '@/components/site/seasonal/useFinePointerMotion': pointer })
  const ornaments = load('components/site/seasonal/Ornaments3D.tsx', { react: React })
  const bough = load('components/site/christmas/PineBough.tsx', { react: React })
  const characters = load('components/site/christmas/Characters.tsx', { react: React })
  const { ChristmasHeroScene } = load('components/site/christmas/ChristmasHeroScene.tsx', {
    react: React,
    '@/components/site/christmas/ChristmasArt': art,
    '@/components/site/seasonal/Ornaments3D': ornaments,
    '@/components/site/christmas/Characters': characters,
    '@/components/site/christmas/PineBough': bough,
    '@/components/site/seasonal/useHeroSceneMotion': motion,
  })
  const render = () => renderToStaticMarkup(React.createElement(ChristmasHeroScene))
  const html = render()
  assert.match(html, /^<div class="xmas-hero" aria-hidden="true">/)
  assert.equal((html.match(/class="orn-orb orn-orb-/g) ?? []).length, 4)
  assert.equal((html.match(/class="orn-star3d-face"/g) ?? []).length, 5)
  assert.equal((html.match(/class="orn-gift-face /g) ?? []).length, 12)
  assert.match(html, /class="xmas-character xmas-sleigh /)
  assert.match(html, /class="xmas-bough xmas-hero-branch"/)
  assert.doesNotMatch(html, /NaN|Infinity/, 'bough geometry must be finite')
  assert.match(html, /class="xmas-character xmas-snowman xmas-hero-snowman"/)
  assert.doesNotMatch(html, /<img|<button|<a /)
  assert.equal(render(), html, 'server markup must be deterministic to avoid hydration mismatches')
})

test('Christmas characters are decorative SVG with stable, unique gradient ids', () => {
  const characters = load('components/site/christmas/Characters.tsx', { react: React })
  for (const [name, Character] of Object.entries(characters)) {
    const html = renderToStaticMarkup(React.createElement(Character, { className: 'extra' }))
    assert.match(html, /^<svg viewBox="[-\d ]+" class="xmas-character /, name)
    assert.match(html, /focusable="false"/, name)
    assert.match(html, / extra"/, name)
    assert.doesNotMatch(html, /<img|<text|<a /, name)
    for (const [, id] of html.matchAll(/url\(#([^)]+)\)/g)) assert.match(html, new RegExp(`id="${id}"`), `${name} references a missing id ${id}`)
  }
  const pair = renderToStaticMarkup(React.createElement(React.Fragment, null, React.createElement(characters.ChristmasSnowman), React.createElement(characters.ChristmasSnowman)))
  const ids = [...pair.matchAll(/ id="([^"]+)"/g)].map(match => match[1])
  assert.equal(new Set(ids).size, ids.length, 'two snowmen on one page must not share gradient ids')
})

test('every Christmas page scene is unique, decorative and hydration-safe', () => {
  const scenes = load('components/site/christmas/PageScenes.tsx', { react: React })
  const names = Object.keys(scenes)
  assert.deepEqual(names.sort(), ['CocoaMug', 'GingerbreadHouse', 'GingerbreadMan', 'RobinSignpost', 'SnowyMailbox', 'SwingingLantern', 'TwinkleTree', 'WingedLetter'])
  const seen = new Set()
  for (const [name, Scene] of Object.entries(scenes)) {
    const render = () => renderToStaticMarkup(React.createElement(Scene, { className: 'extra' }))
    const html = render()
    assert.match(html, /^<svg viewBox="[-\d ]+" class="xmas-scene xmas-scene-[a-z]+ extra" focusable="false">/, name)
    assert.doesNotMatch(html, /<img|<text|<a |NaN/, name)
    // Animated groups must not carry a transform attribute: the CSS animation would replace it.
    assert.doesNotMatch(html, /<[a-z]+ class="xmas-[a-z-]+[^"]*"[^>]*transform=/, name)
    for (const [, id] of html.matchAll(/url\(#([^)]+)\)/g)) assert.match(html, new RegExp(`id="${id}"`), `${name} references a missing id ${id}`)
    assert.equal(render(), html, `${name} markup must be deterministic`)
    const kind = html.match(/xmas-scene-([a-z]+)/)[1]
    assert(!seen.has(kind), `${name} reuses the scene class ${kind}`)
    seen.add(kind)
  }
})

test('Christmas section decor and footer village are hidden, deterministic and self-contained', () => {
  const decor = load('components/site/christmas/SectionDecor.tsx', { react: React })
  for (const [name, Piece] of Object.entries(decor)) {
    const render = () => renderToStaticMarkup(React.createElement(Piece, {}))
    const html = render()
    assert.match(html, /^<(svg|span|div)[^>]* aria-hidden="true"/, name)
    assert.doesNotMatch(html, /<img|<a |<button|NaN|Infinity/, name)
    assert.doesNotMatch(html, /<[a-z]+ class="xmas-[a-z-]+[^"]*"[^>]*transform=/, name + ' animated part carries a transform attribute')
    for (const [, id] of html.matchAll(/url\(#([^)]+)\)/g)) assert.match(html, new RegExp('id="' + id + '"'), name + ' references a missing id')
    assert.equal(render(), html, name + ' markup must be deterministic')
  }
})

test('Christmas footer village has depth layers, lights and a sleigh, rendered deterministically', () => {
  const characters = load('components/site/christmas/Characters.tsx', { react: React })
  const { ChristmasVillage } = load('components/site/christmas/Village.tsx', { react: React, '@/components/site/christmas/Characters': characters })
  const render = () => renderToStaticMarkup(React.createElement(ChristmasVillage, { className: 'season-footer-scene' }))
  const village = render()
  assert.match(village, /^<svg viewBox="0 0 1800 160" preserveAspectRatio="xMidYMax slice" class="xmas-scene xmas-village season-footer-scene" data-scroll-scene="" aria-hidden="true"/)
  for (const layer of ['sky', 'snowfall', 'far', 'mid', 'near']) assert.match(village, new RegExp(`<g class="xmas-village-${layer}">`), layer)
  assert(village.match(/class="xmas-village-window"/g).length >= 16, 'houses and lamps have windows that light up')
  assert.match(village, /class="xmas-village-sleigh"/)
  assert(village.match(/class="xmas-village-flake"/g).length >= 30, 'snow falls over the town')
  assert.match(village, /class="xmas-village-shooting"/)
  assert.match(village, /class="xmas-village-star"/)
  assert.doesNotMatch(village, /NaN|Infinity|<a |<button/)
  assert.doesNotMatch(village, /<[a-z]+ class="xmas-[a-z-]+[^"]*"[^>]*transform=/, 'animated parts must not carry a transform attribute')
  assert.equal(render(), village, 'village markup must be deterministic')
})

test('seasonal scroll effects render nothing on the server', () => {
  const { SeasonalScrollEffects } = load('components/site/seasonal/ScrollEffects.tsx', { react: React })
  assert.equal(renderToStaticMarkup(React.createElement(SeasonalScrollEffects)), '')
})

test('seasonal motion is shared: no template-specific motion hooks remain in markup or Christmas CSS', () => {
  const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
  const sources = ['app/(site)/page.tsx', 'app/(site)/about/page.tsx', 'app/(site)/contact/page.tsx', 'app/(site)/map/page.tsx', 'components/site/order/OrderContent.tsx', 'components/site/TemplatePreviewContent.tsx', 'app/christmas.css']
  for (const file of sources) assert.doesNotMatch(read(file), /data-xmas-(reveal|tilt)|xmas-reveal-ready/, file)
  const shared = read('app/seasonal.css')
  for (const hook of ['[data-tilt]', '[data-reveal]', '[data-reveal-ready]', 'prefers-reduced-motion']) assert(shared.includes(hook), `seasonal.css covers ${hook}`)
  assert.match(read('app/layout.tsx'), /import '\.\/seasonal\.css'\s+import '\.\/christmas\.css'/, 'shared styles load before template styles')
})
