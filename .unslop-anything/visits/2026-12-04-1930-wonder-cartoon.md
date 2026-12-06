# Visit — Wonderful Cartoon theme (review only)

Scope: components/site/wonder-cartoon/*, app/wonder-cartoon.css. Home hero (live, 1440×900 and 390×844, dark), plus banner, steps, story photo, menu card and footer as static renders (light and dark).

Verdict: A storybook theme that looks hand-made, not like a template. The valley, cottage and mushrooms belong to this theme, and the night version reads as an enchanted forest instead of the "purple SaaS" look.

Score: 19/24 (estimated; motion was not profiled).

## Fixed before this review
- The hero's entrance animations stayed frozen at opacity 0 when the scene loaded off screen, because the pause rule paused every animation. The cottage, mushrooms and ground were invisible. Now only the looping motion pauses.
- `wcRise` animated `transform`, and its `both` fill overrode the parallax transform on the hills and ground for good. It now animates `translate`.
- The ground's grass horizon covered the hill trees, and the hill trees were tiny. The horizon is lower and the trees are 1.5× larger. A floating waterfall was removed. The cottage and mushrooms are no longer cut at the edges.

## Detector (15 hits, all checked in context)
- slop-gradient ×4 (night sky, banner, dark step badge, rainbow header line). Kept: the indigo night sky is the theme's subject (the enchanted night forest reference), not a decoration on an app surface. Only applies to the seasonal theme.
- glow-shadow ×11 (the toy button's coloured lip, glowing mushrooms, fireflies, butterflies). Kept: the glow is the subject matter (fireflies, glowing mushrooms). The toy button uses a solid offset lip, not a halo.

## Open
- On phones, the hero valley sits below the first screen, under the drink photo. This is acceptable, but the scene is mostly seen on desktop.
- Static renders of the footer use a 1px viewport unit, so the hill trees look clipped there. At real widths (768–1920) the maths keeps the canopies inside the footer. Not checked in a browser at 1024.
- Not checked: largest text size, 200% zoom, performance profile.

## Follow-up 2026-12-05 — 3D, smoothness and button feel (review only)
- Art now uses colour-free gradient overlays: sphere shading on tree crowns, mushroom caps, wings and bushes; cylinder shading on stems, chimney, door and pagoda storeys; lit and shaded mountain faces with haze; light catching the hill crests. Day: a glossy sun with slow rays. Night: twinkling stars.
- Smoothness: the night butterflies' drop-shadow filters (re-painted on every wing beat) were replaced by a static gradient halo that moves with them. The hero has `contain: layout paint`. Parallax layers are promoted only on fine-pointer devices with motion allowed. In lite mode the sun rays and star twinkle stay still.
- Buttons: lift 2px on hover and press 3px onto their lip when tapped. Keyboard focus ring added (coral by day, gold by night).
- Detector: the same 4 gradients and 11 glows as before, all kept for the reasons above. New: hover-scale ×1 on the toy-button lift. Kept: it is a 2px translate that matches the button's solid lip (a press metaphor), not a scale-up.
- Not checked: real hover/press in a browser (headless only), performance profile, a real phone.
