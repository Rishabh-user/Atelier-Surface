# Trade portal

Customer sign-in, tier pricing, ordering, stock and order tracking at `/portal`.

## Before it can go live

- **Hosting.** The data is in Turso when `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` are set, which also
  lets the portal run on Vercel. Without them it is a local file in `data/`. See [ADMIN.md](ADMIN.md).
- **Prices.** Retail (MSRP) is from the December 14, 2026 retail collection. Fabricator net is from the December 10 list, confirmed on December 30, 2026 as still applying.
- **Email.** Without `RESEND_API_KEY` and `LEAD_FROM`, messages and password links wait under Messages in the back office.
- **QuickBooks.** Dry run only; nothing connects to QuickBooks.
- **Confidential.** `data/` holds net prices and account data. It is ignored by git. Never commit it.

## Setup

```powershell
node scripts/portal.mjs prices data/price-list.csv
```

```powershell
node scripts/portal.mjs manager you@example.com "Your Name"
```

For a demonstration (never on the live server):

```powershell
node scripts/portal.mjs demo
```

This writes one account per tier, a manager and a warehouse user to `data/demo-accounts.txt`, with made-up stock and QuickBooks item names.

## Demo walkthrough

1. Sign in as each of the six customers. Open Order slabs and compare the price of one article.
2. As the fabricator, submit a purchase order for two slabs, delivery, with a requested date.
3. As the manager, open the order, confirm it with a date. Show Inventory: the two slabs are reserved.
4. As the warehouse user, mark it ready, dispatched, completed. Stock goes down; prices are hidden.
5. As the manager, open QuickBooks, check the order and download the CSV.
6. Submit a trade application at `/trade/apply`, approve it under Accounts, and use the link under Messages to set a password.
7. Add a pricing exception to that account and show that other accounts are unaffected.

## Tiers

| Tier | Price |
| --- | --- |
| Retail | MSRP |
| Registered Trade | MSRP less 10% |
| Preferred Trade | MSRP less 15% |
| Fabricator | Fabricator net |
| Preferred Fabricator | Net less 3% |
| Strategic Distributor | Net less 5% |

Discounted prices are calculated to the cent.
