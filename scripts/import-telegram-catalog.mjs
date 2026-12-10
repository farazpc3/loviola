import { access, readFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDirectory = resolve(projectRoot, 'public');
const manifestPath = resolve(projectRoot, 'data/telegram-products.json');
const categoryDetails = {
  dildo: { name: 'دیلدو', slug: 'dildo' },
  vibrator: { name: 'ویبراتور', slug: 'vibrator' },
  'butt-plug': { name: 'بات پلاگ', slug: 'butt-plug' },
  bdsm: { name: 'BDSM', slug: 'bdsm' },
  vagina: { name: 'واژن مصنوعی', slug: 'wearable' },
  other: { name: 'سایر محصولات', slug: 'other' },
};

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set; catalog import cannot continue.');
}

const contractJson = JSON.parse(
  await readFile(
    new URL('../src/prisma/contract.json', import.meta.url),
    'utf8',
  ),
);
const db = postgres({
  contract: contractFromJson(contractJson),
  url: process.env.DATABASE_URL,
});

function slugify(value) {
  return value
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

async function prepareProducts() {
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  if (!Array.isArray(manifest.products) || manifest.products.length === 0) {
    throw new Error('The Telegram manifest does not contain any named products.');
  }

  const products = [];
  const slugs = new Set();
  for (const source of manifest.products) {
    const category = categoryDetails[source.category];
    if (!category) {
      throw new Error(`Unknown source category: ${source.category}`);
    }
    if (!source.name || !Array.isArray(source.images) || !source.images[0]) {
      throw new Error(`Product "${source.name ?? 'unknown'}" has no name or image.`);
    }

    const code = source.code ? String(source.code).trim() : '';
    const baseSlug = slugify(source.name);
    const slug = code ? `${baseSlug}-${slugify(code)}` : baseSlug;
    if (!slug || slugs.has(slug)) {
      throw new Error(`The product slug is empty or duplicated: ${slug}`);
    }
    slugs.add(slug);

    const image = source.images[0];
    const imagePath = resolve(publicDirectory, `.${image}`);
    if (
      !image.startsWith('/products/telegram-import/') ||
      !imagePath.startsWith(`${publicDirectory}${sep}`)
    ) {
      throw new Error(`Invalid product image path: ${image}`);
    }
    await access(imagePath);

    products.push({
      category,
      name: code ? `${source.name} (کد ${code})` : source.name,
      slug,
      image,
      price: 0,
      details: source.details ?? undefined,
    });
  }

  return { manifest, products };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.some((argument) => argument !== '--apply')) {
    throw new Error('Usage: node scripts/import-telegram-catalog.mjs [--apply]');
  }
  const apply = args.includes('--apply');
  const { manifest, products } = await prepareProducts();
  const [existingCategories, existingProducts] = await Promise.all([
    db.orm.public.Category.all(),
    db.orm.public.Product.select('slug').all(),
  ]);
  const existingSlugs = new Set(existingProducts.map((product) => product.slug));
  const categoriesToCreate = Object.values(categoryDetails).filter(
    (category, index, categories) =>
      categories.findIndex((item) => item.slug === category.slug) === index &&
      !existingCategories.some((existing) => existing.slug === category.slug),
  );
  const productsToCreate = products.filter(
    (product) => !existingSlugs.has(product.slug),
  );

  if (!apply) {
    console.log(
      JSON.stringify(
        {
          mode: 'dry-run',
          categoriesToCreate: categoriesToCreate.map((category) => category.slug),
          productsInManifest: products.length,
          productsToCreate: productsToCreate.length,
          alreadyPresent: products.length - productsToCreate.length,
          productsWithoutRetailPrices: productsToCreate.length,
          sourcePriceWarning: manifest.note,
          nextStep: 'Run with --apply to import these products.',
        },
        null,
        2,
      ),
    );
    return;
  }

  if (categoriesToCreate.length > 0) {
    await db.orm.public.Category.createAll(categoriesToCreate, {
      onConflict: 'skip',
    });
  }

  const categories = await db.orm.public.Category.all();
  const categoryBySlug = new Map(
    categories.map((category) => [category.slug, category]),
  );
  const productRows = productsToCreate.map((product) => {
    const category = categoryBySlug.get(product.category.slug);
    if (!category) {
      throw new Error(`Database category not found: ${product.category.slug}`);
    }

    return {
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      details: product.details,
      isBestseller: false,
      categoryId: category.id,
    };
  });
  if (productRows.length > 0) {
    await db.orm.public.Product.createAll(productRows, {
      onConflict: 'skip',
    });
  }

  for (const product of products) {
    if (!product.details) continue;
    await db.orm.public.Product.where({ slug: product.slug }).update({
      details: product.details,
    });
  }

  const importedSlugs = products.map((product) => product.slug);
  const verifiedProducts = await db.orm.public.Product.where((product) =>
    product.slug.in(importedSlugs),
  )
    .select('slug', 'price')
    .all();

  if (verifiedProducts.length !== products.length) {
    throw new Error(
      `Import verification failed: expected ${products.length} products, found ${verifiedProducts.length}.`,
    );
  }

  console.log(
    JSON.stringify(
      {
        mode: 'applied',
        categoriesAvailable: categoryBySlug.size,
        productsSubmitted: productRows.length,
        alreadyPresentAtStart: products.length - productsToCreate.length,
        importedProductsVerified: verifiedProducts.length,
        pricesAssignedAsUnconfirmed: verifiedProducts.filter(
          (product) => product.price === 0,
        ).length,
        note: 'Source Telegram prices were kept out of the public price field until retail prices are confirmed.',
      },
      null,
      2,
    ),
  );
}

try {
  await main();
} catch (error) {
  const causes = [];
  let current = error;
  while (current instanceof Error) {
    causes.push(`${current.name}: ${current.message}`);
    current = current.cause;
  }
  console.error(
    `Telegram catalog import failed: ${causes
      .join(' <- ')
      .replace(/postgres(?:ql)?:\/\/[^@\s]+@/gi, 'postgresql://<redacted>@')}`,
  );
  process.exitCode = 1;
} finally {
  await db.close();
}
