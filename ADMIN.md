# Website admin

Sign in at `/portal/login`, then open `/admin`. Managers see everything; a
"Content editor" account can change the website only (no prices, orders or accounts).

## Database

Set both values in `.env.local`, and in the host's environment variables:

```
TURSO_DATABASE_URL=libsql://ateliersurfaces-atelier.aws-ap-south-1.turso.io
TURSO_AUTH_TOKEN=<token for this database>
```

Leave `TURSO_AUTH_TOKEN` empty to work on the local file `data/portal.db`.
A wrong token makes pages and `npm run build` fail.

First-time setup, once the token works:

1. `npm run db:push` copies the price list and real accounts from this computer
   (demo accounts, test orders and made-up stock are left behind).
2. `node scripts/portal.mjs manager you@example.com "Your Name"` prints a
   one-time link to set your password.
3. Open `/admin` and press **Import content**.

Create other accounts under `/portal/admin`.

## What can be edited

Products, palette collections, origin groups, brands, applications, blog
articles, the wording and search titles of each fixed page, new pages, banner
photos, images, contact details, menus, footer and the closing call to action.

In the code only: form labels and options, the small headings on product,
application and brand pages, the format/thickness/origin/showroom strip under
each banner, portal screens, and the downloadable PDFs.

Figures written inside text (for example "28 designs") do not update themselves.

Saving refreshes the website at once. If you change rows in Turso by another
route, allow up to an hour.
