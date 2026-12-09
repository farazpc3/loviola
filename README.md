# Lovyola

Lovyola is a Persian, right-to-left storefront for adult products. It is built
with Next.js 16, React 19, Tailwind CSS, shadcn/ui, and Prisma ORM 8 on
PostgreSQL.

The app provides a responsive catalog, category and product pages, search,
browser-persisted cart and wishlist, light/dark themes, Telegram support links,
SEO metadata, and sitemap generation. Orders are confirmed through Telegram;
the app does not submit an order or collect payment.

## Features

- Persian (`fa`) interface with RTL layout and Vazirmatn typography
- Database-backed categories, products, prices, images, and bestsellers
- Category, collection, search, and product routes
- Cart and wishlist stored locally in the visitor's browser
- Light, dark, and system theme modes
- Telegram support and channel links
- Canonical URLs, Open Graph metadata, JSON-LD, and dynamic sitemap
- Responsive product cards and category navigation
- Local terminal catalog manager and Telegram catalog import tools

## Requirements

- Node.js 20.9 or newer
- pnpm 12.23.0 or newer
- PostgreSQL 15 or newer

## Local setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

   Installation automatically emits the generated Prisma contract files.

2. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, use:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Set `DATABASE_URL` in `.env` to a PostgreSQL connection string:

   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
   ```

4. Apply the database migrations:

   ```bash
   pnpm prisma db migrate
   ```

   Check migration status at any time with:

   ```bash
   pnpm prisma migration status
   ```

5. Start the development server:

   ```bash
   pnpm dev
   ```

   Open `http://localhost:3000`.

`SITE_URL` is optional in local development. Set it to the public HTTPS origin
before a production build, for example `https://lovyola.example.com`, so
canonical links, social previews, and the sitemap use absolute URLs.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by the app and scripts |
| `SITE_URL` | Production | Public HTTPS origin without a path, query, or credentials |

Keep `.env`, `.env.local`, and database credentials out of source control.
Only `.env.example` should be committed.

## Managing the catalog

Run the interactive catalog manager from a terminal:

```bash
pnpm catalog
```

The manager can:

- add categories
- add products
- edit product names and prices
- mark or unmark products as bestsellers
- remove products

Prices are entered in toman. A product image can be an HTTPS URL or a local
path under `public`, such as `/products/item.jpg`. The manager validates image
paths and slugs before writing to PostgreSQL.

This is a local administrative tool: it does not create a public, unauthenticated
catalog-editing route.

## Telegram catalog import

Preview named products in the Telegram manifest:

```bash
pnpm catalog:import
```

Import missing categories and products:

```bash
pnpm catalog:import:apply
```

The importer is idempotent and verifies that the manifest products exist after
applying. It does not import uncaptioned Telegram photos. Source captions may
contain wholesale/cooperation prices, so the importer creates imported products
with an unconfirmed price of `0`.

Review each imported product and publish its retail price through
`pnpm catalog`. The storefront then shows:

- a support prompt instead of an unconfirmed wholesale price
- no misleading zero price
- no availability claim until support confirms it

The source manifest is `data/telegram-products.json`. The raw Telegram export
belongs under `data/telegram-export/`, which is intentionally excluded from
Git and `public`.

## Available scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm catalog` | Open the interactive catalog manager |
| `pnpm catalog:import` | Preview Telegram catalog changes |
| `pnpm catalog:import:apply` | Apply Telegram catalog imports |
| `pnpm contract:emit` | Regenerate the Prisma contract and TypeScript types |

## Database and Prisma

The data contract is defined in
[`src/prisma/contract.prisma`](src/prisma/contract.prisma). Generated application
files are:

- [`src/prisma/contract.json`](src/prisma/contract.json)
- [`src/prisma/contract.d.ts`](src/prisma/contract.d.ts)

After changing the Prisma contract:

```bash
pnpm contract:emit
pnpm prisma db migrate
```

Commit the contract source and generated contract files together.

## Production build

Run the same migration and catalog sequence used by the deployment build:

```bash
pnpm contract:emit
pnpm prisma db migrate
pnpm catalog:import:apply
pnpm build
```

Set both `DATABASE_URL` and `SITE_URL` in the hosting environment. The
`vercel-build` package script already runs contract emission, migrations,
Telegram import, and the Next.js build:

```bash
pnpm vercel-build
```

Because `pnpm prisma db migrate` writes to `DATABASE_URL`, use a protected
database and deployment credential rather than a development or disposable
database.

## Project structure

```text
src/
  app/          Next.js routes, layouts, metadata, sitemap, and robots
  components/   Storefront, layout, catalog, cart, and UI components
  hooks/        React hooks
  lib/          Brand, catalog, database, image, money, and site helpers
  prisma/       Prisma contract and generated database client files
  store/        Client-side state
scripts/        Catalog and Telegram import tools
migrations/     Prisma database migrations
public/         Static images and assets
data/           Telegram catalog manifest and local source export
```

## Storefront behavior

- Customers browse the catalog and add items to a browser-persisted cart.
- Adding an item to the cart does not place an order.
- The cart and checkout flow guide customers to Telegram support.
- Final price, availability, delivery cost, and delivery time are confirmed
  directly with support.
- Customers can inspect and test the delivered item before paying, subject to
  the shipping terms shown in the app.

Review the FAQ, privacy, shipping, and terms routes before changing this
checkout or delivery behavior.

## Security headers and SEO

The Next.js configuration disables the `X-Powered-By` header and adds:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: no-referrer`
- `Permissions-Policy` for camera, microphone, and geolocation

The site emits canonical metadata and sitemap entries when `SITE_URL` is valid.
Product structured data intentionally omits unconfirmed price and availability
claims.
