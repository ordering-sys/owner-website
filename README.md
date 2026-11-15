# Owner public website

The customer-facing website for shop owners: menus, table QR ordering, carts, order tracking, shop details, and guest Wi-Fi. General service advertising and pricing live in ../public-website.

## Routes

- / shows a scan prompt within the site layout until a table QR is present, then shows the animated restaurant home page; its links preserve table and token parameters.
- /order?table=...&token=... validates the restaurant/table and loads its live menu and cart.
- /tracking/[id] shows an authorized order's status.
- /about, /contact, and /map show the verified shop's public information.
- Without a valid QR, guests are prompted to scan their table code.

## Local setup

Use Node.js 22. Run npm ci, copy .env.example to .env.local, configure your shared Supabase project and server-only secrets, then run npm run dev. The default port is 3003. npm start also uses port 3003.

Set NEXT_PUBLIC_SITE_URL to this owner's ordering website origin. The admin dashboard must set NEXT_PUBLIC_OWNER_SITE_URL to the same origin before generating QR codes. Use the same restaurant-owned data as the admin dashboard and kitchen; no database copy is needed.

Existing tenant isolation, GPS verification, browser cart storage, checkout request IDs, tracking authorization, restaurant-specific Telegram notifications, and Wi-Fi access checks are retained. See [tenant rollout](database/TENANT-ROLLOUT.md).

## Telegram settings from admin

Configure each restaurant once in **Admin → Telegram alerts**. The owner website
reads that restaurant's saved bot, chat, and pause setting from the same Supabase
project. New-order and waiter-request alerts use that connection automatically;
no token or restaurant ID is accepted from a guest as alert authorization.

Apply `../admin-dashboard/database/TELEGRAM-SETUP.sql` once. Set the same
`TELEGRAM_ENCRYPTION_KEY` in both server environments and restart the apps. If the
admin originally encrypted tokens using its `NEXTAUTH_SECRET` fallback, use that
exact value as the owner's `TELEGRAM_ENCRYPTION_KEY`, or set a new shared key in
both apps and reconnect the bots. Mounted `TELEGRAM_ENCRYPTION_KEY_FILE` secrets
are supported by this website. Never prefix this secret with `NEXT_PUBLIC_`.

Flow: **admin saves bot/chat → guest places a verified table order → owner website
loads that restaurant's settings → Telegram alerts that restaurant's chat**.
Pause/resume changes in admin apply on the next alert without rebuilding.
Telegram failures do not roll back a saved order. Legacy restaurant chat IDs are
used only when no saved connection exists or its migration has not been applied;
paused connections, unreadable credentials, and database outages never fall back.

## Verification commands

Run node --test tests/*.test.cjs, node --test scripts/test-telegram.mjs, npx tsc --noEmit, and npm run build.

No real environment secrets were copied when this app was created. Configure them in .env.local or your deployment service. See [website separation and deployment](../WEBSITES-SETUP.md).
