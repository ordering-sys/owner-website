# Owner public website tenant rollout

The owner-public-website and admin-dashboard use the same restaurant-owned records.
The restaurant is resolved from the table QR's number AND secret token. A query
parameter such as restaurant_id is never accepted as authorization.

## Database and deployment steps

1. In the shared Supabase project, apply admin-dashboard's `PLATFORM-SETUP.sql`
   and `TENANT-PREPARE.sql`. Run each migration separately. Map every legacy menu
   item, table, order, and staff account to its actual restaurant. The admin
   `TENANT-BACKFILL.sql` helper is only for one explicitly confirmed legacy owner.
2. Optionally apply `PUBLIC-TENANT-SETUP.sql` from this directory. It adds public
   description/address/phone/email/hours and private per-restaurant Wi-Fi fields.
   It preserves ownership and data, enables RLS, and denies direct browser access
   to the restaurant table. Core ordering works without these optional profile
   fields; profile fields stay blank and Wi-Fi is unavailable until configured.
3. Configure each restaurant's public profile, Wi-Fi, and `telegram_chat_id` through
   a trusted database operator. These fields do not yet have an editor in the
   admin-dashboard. Do not use the client's private contact_email as public_email.
   Do not put Wi-Fi passwords or the service-role key in NEXT_PUBLIC variables.
4. Deploy the updated admin-dashboard and this public website using the shared
   Supabase project. The public server requires SUPABASE_SERVICE_ROLE_KEY (or a
   SUPABASE_SERVICE_ROLE_KEY_FILE secret mount) for all protected reads/writes.
5. Update/deploy the standalone kitchen separately: it still needs tenant-aware
   access. That app was not changed by this public-website implementation.
6. Apply admin-dashboard's `TENANT-ENFORCE.sql` in the coordinated maintenance
   window. It checks ownership/backfill, requires tenant columns, scopes table-name
   uniqueness, and revokes anonymous operational table access. Review existing
   security-definer SQL functions and their grants separately.
7. Test two restaurants. Only then activate each approved restaurant's workspace
   through the reviewed deployment process (`operations_enabled = true`). No
   migration, production deployment, backfill, activation, or live messaging is
   executed automatically by this source change.

The public site rejects pending, suspended, unassigned, or unready restaurants,
inactive tables, and invalid/rotated QR codes. No fallback restaurant is selected.

## Customer flow

1. Guest scans `/?table=T1&token=<secret>` from a restaurant's table.
2. The server resolves that table's restaurant and verifies its lifecycle/readiness.
   The client shows the verified restaurant name and its public profile.
3. Menu and featured-item actions select only available items from that restaurant,
   including the sugar-column compatibility fallback. Menu lists cap at 1,000 items.
4. The location gate verifies the configured table radius. Browser verification
   memory is UI-only. Every checkout, waiter call, and Wi-Fi request revalidates
   QR, restaurant status/readiness, and GPS on the server.
5. Checkout fetches current menu prices and options for the verified restaurant,
   rejects foreign item IDs, calculates totals, and inserts restaurant_id itself.
   Durable request IDs remain idempotent; conflicting IDs never disclose foreign
   orders. Cart/request storage is keyed by table AND unique QR token.
6. Tracking links retain table/token parameters, e.g.
   `/tracking/<order-uuid>?table=T1&token=<secret>`. The server requires the matching
   restaurant AND table for each order read. Guessing an order ID is insufficient.
   Legacy links can restore their saved table access from session storage; missing
   access does not trigger an unprotected order lookup.
7. Tracking refreshes through protected server polling every five seconds, plus
   focus/online events. No anonymous Supabase Realtime subscription is used.
   No new GPS permission is required just to view an existing tracking link.
8. Staff notifications route only to the verified restaurant's chat. Wi-Fi requests
   read only that restaurant's credentials after authorization; shared environment
   Wi-Fi/chat settings are not customer-flow fallbacks.

Table QR tokens are access capabilities and should be treated as secrets. Tracking
is scoped to the restaurant/table capability, not an individual diner identity.
Rotating a token or disabling a restaurant/table also blocks old tracking links.
The site preserves no-referrer headers/metadata so QR tokens are not forwarded to
external maps or image hosts.

## Restaurant details

The header/footer, menu heading, about/contact pages, and map use the verified
restaurant context. Owner contact information and private settings are not included
in the public-profile result. Missing profile values ask the guest to contact staff.
The map uses the scanned table's configured coordinates; the old example floor
plan and shared sample address/phone/hours are no longer displayed as real data.

## Verification

Run `node --test tests/*.test.cjs scripts/test-telegram.mjs` and `npm run build`.
Tests use mocked databases and message transports, including two restaurants with
the same T1 label. No test sends live Telegram messages. Verify grants/migrations,
real mobile GPS, restaurant switching, tracking reloads with blocked browser
storage, notifications, and suspended/rotated QR behavior on staging before release.
Browser/device QA and execution of the SQL against the live database were not
performed in the local implementation environment.

## Shared rate limits

Apply `RATE-LIMIT-SETUP.sql` from this directory in the shared Supabase project before
deploying to Vercel or any host with several instances. It creates the service-role-only
`guest_rate_limits` table and `guest_rate_limit_allow` function, so order, tracking,
menu, waiter, and Wi-Fi limits hold across all instances. Keys are SHA-256 hashes; no
client IPs or table tokens are stored. Until it is applied, the site logs one warning
and falls back to per-instance memory limits.
