# Shop Horny

A Persian, RTL storefront built with Next.js, shadcn/ui, and Prisma ORM 8 for PostgreSQL.

## Run locally

1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Install dependencies with `pnpm install`.
3. Check that the database is up to date:

   ```bash
   pnpm exec prisma migration status
   pnpm exec prisma db verify
   ```

4. Start the storefront:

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

## Storefront behavior

The catalog, categories, search, and product pages read from the configured database. The cart and wishlist are stored in the visitor's browser. Online order submission, payment, and customer accounts are not enabled; checkout clearly directs customers to coordinate availability, shipping, and payment with support.
