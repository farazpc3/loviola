# Lovyola

A Persian, RTL storefront built with Next.js, shadcn/ui, and Prisma ORM 8 for PostgreSQL.

## Run locally

1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Set `SITE_URL` to the public HTTPS origin before building for production. This
   enables canonical URLs and the sitemap's absolute links.
3. Install dependencies with `pnpm install`.
4. Check that the database is up to date:

   ```bash
   pnpm exec prisma migration status
   pnpm exec prisma db verify
   ```

5. Start the storefront:

   ```bash
   pnpm dev
   ```

## Add catalog items

Run the local catalog manager from the project directory:

```bash
pnpm run catalog
```

Choose **Add category** first if the catalog has no categories, then choose **Add product**. Product prices are entered in toman. Product images can be an `https://` URL or an existing file in `public` (for example, copy an image to `public/products/item.jpg` and enter `/products/item.jpg`). The tool checks the image path and slug before saving to PostgreSQL. New items appear on the storefront immediately; no demo products are seeded.

The catalog manager runs only from a local terminal and does not add a public, unauthenticated product-editing route.

To preview the named products extracted from the Telegram export and then import
them into the configured database:

```bash
pnpm run catalog:import
pnpm run catalog:import:apply
```

The importer is idempotent and only adds missing products. Vercel runs it after
database migrations during each deployment, using the same `DATABASE_URL` as
the app, so the manifest is present in the database that deployment reads. It
does not import the 776 uncaptioned photos. Telegram captions label the
extracted prices as wholesale/cooperation prices, so imported products start
with an unconfirmed price. The storefront asks customers to confirm prices with
support instead of showing a wholesale price or a misleading zero. Review
retail prices, then use the catalog manager's **Edit product price** option to
publish the confirmed price. The source manifest remains in
`data/telegram-products.json`; the raw export is kept outside `public` in the
ignored `data/telegram-export` folder.

## Storefront behavior

The catalog, categories, search, and product pages read from the configured database. The cart and wishlist are stored in the visitor's browser. Orders and availability questions go to customer support at `https://t.me/hscustomersupport`; the storefront links to the product channel for browsing items. Adding items to the cart does not submit an order. Customers do not pay in advance: they receive the product at their address and can inspect and test it before paying. Delivery details are confirmed with support.

The header theme button switches between light and dark mode. The selection is
saved in the browser, and new visitors initially follow their system preference.

## Search and privacy

Set `SITE_URL` to the public origin so canonical links, the sitemap, and local
product images in social previews use public absolute URLs. Product pages emit
basic product structured data; they do not claim a price or availability
because those must be confirmed with support. Search engines do not guarantee
rich results.

Responses include framing and content-type protections and a `no-referrer`
policy, so outbound links do not disclose the visitor's current page to other
sites. Review these headers before embedding the storefront in another site or
adding features that require browser permissions.
