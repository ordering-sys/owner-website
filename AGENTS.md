<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Owner public website

This app serves restaurant-specific menus, table QR ordering, tracking, public shop details, and verified guest Wi-Fi. It runs on port 3003 locally. The general service and pricing website lives in ../public-website.

- Root shows a scan prompt within the site layout until a table QR is present, then shows the animated restaurant home page; preserve table and token parameters in its navigation links.
- Preserve tenant scoping: resolve the restaurant by the table number and secret token; never trust a restaurant ID from a URL as authorization.
- Preserve location validation, cart storage, idempotent checkout, tracking authorization, and restaurant-specific Telegram notifications.
- Keep service-role keys, private Wi-Fi details, and staff contacts off unauthenticated browser reads.
- Use Server Components by default; use client components for interaction.
- Support Khmer and English, light and dark themes, responsive layouts, and accessible touch targets.
- Run node --test tests/*.test.cjs and npm run build for relevant changes.
