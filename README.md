# Owner public website

The customer-facing website for shop owners: menus, table QR ordering, carts, order tracking, shop details, and guest Wi-Fi. General service advertising and pricing live in ../public-website.

## Routes

- / redirects to /order, preserving table and token parameters from legacy QR codes.
- /order?table=...&token=... validates the restaurant/table and loads its live menu and cart.
- /tracking/[id] shows an authorized order's status.
- /about, /contact, and /map show the verified shop's public information.
- Without a valid QR, guests are prompted to scan their table code.

## Local setup

Use Node.js 22. Run npm ci, copy .env.example to .env.local, configure your shared Supabase project and server-only secrets, then run npm run dev. The default port is 3003. npm start also uses port 3003.

Set NEXT_PUBLIC_SITE_URL to this owner's ordering website origin. The admin dashboard must set NEXT_PUBLIC_OWNER_SITE_URL to the same origin before generating QR codes. Use the same restaurant-owned data as the admin dashboard and kitchen; no database copy is needed.

Existing tenant isolation, GPS verification, browser cart storage, checkout request IDs, tracking authorization, restaurant-specific Telegram notifications, and Wi-Fi access checks are retained. See [tenant rollout](database/TENANT-ROLLOUT.md).

## Verification

Run node --test tests/*.test.cjs, node --test scripts/test-telegram.mjs, npx tsc --noEmit, and npm run build.

No real environment secrets were copied when this app was created. Configure them in .env.local or your deployment service. See [website separation and deployment](../WEBSITES-SETUP.md).
