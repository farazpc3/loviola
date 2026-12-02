import { existsSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { resolve, sep } from 'node:path';
import { config } from 'dotenv';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';

const nodeEnv = process.env.NODE_ENV ?? 'development';
const envFiles = [
  `.env.${nodeEnv}.local`,
  ...(nodeEnv === 'test' ? [] : ['.env.local']),
  `.env.${nodeEnv}`,
  '.env',
];

for (const path of envFiles) {
  const { error } = config({ path, quiet: true });
  if (error && error.code !== 'ENOENT') throw error;
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error(
    'DATABASE_URL is not set. Add it to your project environment before managing the catalog.',
  );
}

const contractJson = JSON.parse(
  await readFile(
    new URL('../src/prisma/contract.json', import.meta.url),
    'utf8',
  ),
);
const db = postgres({
  contract: contractFromJson(contractJson),
  url: connectionString,
});
const prompt = createInterface({ input: stdin, output: stdout });
const lines = prompt[Symbol.asyncIterator]();

async function ask(label) {
  stdout.write(label);
  const line = await lines.next();
  return line.done ? undefined : line.value;
}

function normalizeDigits(value) {
  return value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
}

function slugify(value) {
  return value
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

function validateSlug(value) {
  if (!/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(value)) {
    throw new Error('نشانی باید فقط شامل حروف، عدد و خط تیره باشد.');
  }
}

function validateImage(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    url = undefined;
  }

  if (url) {
    if (
      url.protocol !== 'https:' ||
      url.username.length > 0 ||
      url.password.length > 0
    ) {
      throw new Error('نشانی تصویر خارجی باید URL امن https باشد.');
    }
    return value;
  }

  if (!value.startsWith('/') || value.startsWith('//')) {
    throw new Error(
      'مسیر تصویر باید URL کامل یا مسیری مانند /products/item.jpg باشد.',
    );
  }

  let localPath;
  try {
    localPath = decodeURIComponent(value.split(/[?#]/, 1)[0]);
  } catch {
    throw new Error('مسیر تصویر معتبر نیست.');
  }

  const publicDirectory = resolve(process.cwd(), 'public');
  const imagePath = resolve(publicDirectory, `.${localPath}`);
  if (!imagePath.startsWith(`${publicDirectory}${sep}`)) {
    throw new Error('مسیر تصویر باید داخل پوشه public باشد.');
  }
  if (!existsSync(imagePath) || !statSync(imagePath).isFile()) {
    throw new Error(
      `تصویر ${value} پیدا نشد. ابتدا فایل را داخل پوشه public قرار دهید.`,
    );
  }

  return value;
}

async function requiredAnswer(label) {
  const answer = await ask(label);
  if (answer === undefined) {
    throw new Error('ورودی پیش از پایان عملیات بسته شد.');
  }
  const value = answer.trim();
  if (!value) throw new Error('این مقدار نمی‌تواند خالی باشد.');
  return value;
}

async function answerSlug(name) {
  const suggested = slugify(name);
  const rawAnswer = await ask(`نشانی محصول در سایت [${suggested}]: `);
  if (rawAnswer === undefined) {
    throw new Error('ورودی پیش از پایان عملیات بسته شد.');
  }
  const answer = rawAnswer.trim();
  const slug = answer || suggested;
  validateSlug(slug);
  return slug;
}

async function addCategory() {
  const name = await requiredAnswer('نام دسته‌بندی: ');
  const slug = await answerSlug(name);
  if (await db.orm.public.Category.first({ slug })) {
    throw new Error('این نشانی برای یک دسته‌بندی دیگر استفاده شده است.');
  }

  const category = await db.orm.public.Category.create({ name, slug });
  console.log(`دسته‌بندی «${category.name}» با نشانی ${category.slug} ثبت شد.`);
  return category;
}

async function addProduct() {
  let categories = await db.orm.public.Category.orderBy((category) =>
    category.name.asc(),
  ).all();

  if (categories.length === 0) {
    console.log('برای ثبت محصول ابتدا یک دسته‌بندی بسازید.');
    const category = await addCategory();
    categories = [category];
  }

  console.log('\nدسته‌بندی‌ها:');
  categories.forEach((category, index) => {
    console.log(`${index + 1}. ${category.name}`);
  });
  const categoryAnswer = normalizeDigits(
    await requiredAnswer('شماره دسته‌بندی: '),
  );
  const categoryIndex = Number(categoryAnswer) - 1;
  if (
    !Number.isInteger(categoryIndex) ||
    categoryIndex < 0 ||
    categoryIndex >= categories.length
  ) {
    throw new Error('شماره دسته‌بندی معتبر نیست.');
  }

  const name = await requiredAnswer('نام محصول: ');
  const slug = await answerSlug(name);
  if (await db.orm.public.Product.first({ slug })) {
    throw new Error('این نشانی برای یک محصول دیگر استفاده شده است.');
  }

  const rawPrice = normalizeDigits(
    await requiredAnswer('قیمت به تومان: '),
  ).replace(/[٬,،\s]/g, '');
  const price = Number(rawPrice);
  if (
    !Number.isSafeInteger(price) ||
    price <= 0 ||
    price > 2_147_483_647
  ) {
    throw new Error('قیمت باید عدد صحیح مثبت و حداکثر ۲٬۱۴۷٬۴۸۳٬۶۴۷ باشد.');
  }

  const image = validateImage(await requiredAnswer('URL یا مسیر تصویر: '));
  const bestsellerResponse = await ask('محصول پرفروش باشد؟ (y/N): ');
  if (bestsellerResponse === undefined) {
    throw new Error('ورودی پیش از پایان عملیات بسته شد.');
  }
  const bestsellerAnswer = normalizeDigits(
    bestsellerResponse.trim().toLowerCase(),
  );
  const isBestseller = ['y', 'yes', 'بله', 'ب'].includes(bestsellerAnswer);

  const product = await db.orm.public.Product.create({
    name,
    slug,
    price,
    image,
    isBestseller,
    categoryId: categories[categoryIndex].id,
  });
  console.log(`محصول «${product.name}» با نشانی ${product.slug} ثبت شد.`);
}

async function editProductPrice() {
  const products = await db.orm.public.Product.include('category')
    .orderBy((product) => product.createdAt.desc())
    .limit(100)
    .all();

  if (products.length === 0) {
    console.log('هنوز محصولی برای ویرایش قیمت ثبت نشده است.');
    return;
  }

  console.log('\nمحصولات:');
  products.forEach((product, index) => {
    const price =
      product.price > 0
        ? `${product.price.toLocaleString('fa-IR')} تومان`
        : 'قیمت نیازمند تأیید';
    console.log(`${index + 1}. ${product.name} | ${price}`);
  });

  const rawIndex = normalizeDigits(
    await requiredAnswer('شماره محصول: '),
  );
  const index = Number(rawIndex) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= products.length) {
    throw new Error('شماره محصول معتبر نیست.');
  }

  const rawPrice = normalizeDigits(
    await requiredAnswer('قیمت فروش نهایی به تومان: '),
  ).replace(/[٬,،\s]/g, '');
  const price = Number(rawPrice);
  if (
    !Number.isSafeInteger(price) ||
    price <= 0 ||
    price > 2_147_483_647
  ) {
    throw new Error('قیمت باید عدد صحیح مثبت و حداکثر ۲٬۱۴۷٬۴۸۳٬۶۴۷ باشد.');
  }

  const product = products[index];
  await db.orm.public.Product.where({ id: product.id }).update({ price });
  console.log(`قیمت «${product.name}» به‌روزرسانی شد.`);
}

async function showProducts() {
  const products = await db.orm.public.Product.include('category')
    .orderBy((product) => product.createdAt.desc())
    .limit(50)
    .all();

  if (products.length === 0) {
    console.log('هنوز محصولی در کاتالوگ ثبت نشده است.');
    return;
  }

  console.log('\nمحصولات اخیر:');
  for (const product of products) {
    console.log(
      `- ${product.name} | ${product.category.name} | ${product.price > 0 ? `${product.price.toLocaleString('fa-IR')} تومان` : 'قیمت نیازمند تأیید'} | /product/${product.slug}`,
    );
  }
}

async function main() {
  while (true) {
    console.log('\nمدیریت کاتالوگ Shop Horny');
    console.log('1. افزودن محصول');
    console.log('2. افزودن دسته‌بندی');
    console.log('3. نمایش محصولات اخیر');
    console.log('4. ویرایش قیمت فروش محصول');
    console.log('0. خروج');

    const response = await ask('انتخاب شما: ');
    if (response === undefined) return;
    const choice = normalizeDigits(response.trim());
    if (choice === '0') return;
    if (choice === '1') await addProduct();
    else if (choice === '2') await addCategory();
    else if (choice === '3') await showProducts();
    else if (choice === '4') await editProductPrice();
    else console.log('گزینه معتبر نیست.');
  }
}

try {
  await main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(
    `\nمدیریت کاتالوگ انجام نشد: ${message.replace(/postgres(?:ql)?:\/\/[^@\s]+@/gi, 'postgresql://<redacted>@')}`,
  );
  process.exitCode = 1;
} finally {
  prompt.close();
  await db.close();
}
