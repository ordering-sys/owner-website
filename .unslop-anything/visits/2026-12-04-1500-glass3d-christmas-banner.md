Dr. Unslopovich's diagnosis
Verdict: The Christmas banner finally looks like a shop at Christmas; Glass 3D is handsome, but its violet aurora is the one palette every generated app already owns.
Stack: Next.js owner website (web, phones and desktop), seasonal template system
Reviewed: Glass 3D theme (hero, banner, step cards, photo decor, footer, marks) and the new Christmas menu banner + logo Santa hat; running app at 1440 and 390 (dark), static renders of the pieces in light and dark
Score: 18/24 Outpatient  Task path 4 · Truth 4 · Native fit ~3 · States ~3 · Access ~3 · Specificity 1 (Glass 3D) / 4 (Christmas banner)
Performance: Not profiled. Static leads: backdrop-filter blur on every card, pill, ribbon and outline button (app/glass-3d.css:94, 81, 133) is the heaviest cost; the lite motion profile turns it off on phones (app/glass-3d.css:305). Three full-hero radial blobs and a perspective grid animate continuously while the hero is on screen.

Noticeable
- app/glass-3d.css:70-119 (20 slop-gradient hits, 17 glow-shadow) Violet/indigo/pink gradients and violet glows are the theme's whole identity, and they are the default generated palette. -> Kept on purpose: the owner asked for a "Glass 3D" theme. If it should feel less generic, warm the aurora (cyan + amber instead of violet + pink) or take the accent from the shop's own brand colour.
- components/site/glass-3d/HeroScene.tsx:33-43 On phones only the orb and ring remain and sit at the edges; the first screen reads plain next to desktop. -> Consider one small shape near the photo on phones.

Ask first
- app/glass-3d.css:72-74 Primary buttons become violet gradients under this theme, replacing the shop's own accent while it is active. That is how every seasonal theme behaves, but it changes the shop's look; confirm owners expect it.

Worth keeping
- components/site/christmas/FestiveBanner.tsx: hand-drawn tree, gifts, snowy pine and waving snowman on festive red; specific, cheerful, and the white heading keeps 7:1 contrast on the red.
- Glass shapes are drawn, not icons: lit spot, rim, hidden back edges through the glass. Hero parallax by depth reads as real 3D.
- Reduced motion and the lite profile are handled in both changes; everything decorative is aria-hidden.

Not checked
- Performance (not profiled).
- Light mode of the live hero, 768/1920 widths and 200% zoom (only static piece renders in light).
- The live menu page banner (needs a real table QR); checked as a static render.
- Screen reader pass.
