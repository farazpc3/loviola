import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import sharp from 'sharp';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceDirectory = resolve(
  projectRoot,
  process.argv[2] ?? 'data/telegram-export',
);
const outputDirectory = resolve(
  projectRoot,
  process.argv[3] ?? 'public/products/telegram-import',
);
const manifestPath = resolve(
  projectRoot,
  process.argv[4] ?? 'data/telegram-products.json',
);
const concurrency = 4;

const categoryRules = [
  {
    slug: 'bdsm',
    matches:
      /\bbdsm\b|باندج|باندج|دستبند|شلاق|چشم.?بند|پدل|قلاده|دم.?پوش|دست.?بند/iu,
  },
  {
    slug: 'butt-plug',
    matches: /بات.?پلاگ|پلاگ.?مقعد|پلاگ/iu,
  },
  {
    slug: 'vagina',
    matches: /واژن.?مصنوعی|کس.?مصنوعی|واژنی/iu,
  },
  {
    slug: 'vibrator',
    matches: /ویبراتور|ویبره|ساکشن|ماساژور|رابیت/iu,
  },
  {
    slug: 'dildo',
    matches: /دیلدو|استرپ.?آن|استرپان|strap.?on|dildo/iu,
  },
];

function getAttribute(node, name) {
  return node.attrs?.find((attribute) => attribute.name === name)?.value;
}

function hasClass(node, className) {
  return (getAttribute(node, 'class') ?? '').split(/\s+/).includes(className);
}

function textContent(node) {
  if (node.nodeName === '#text') return node.value;
  if (node.tagName === 'br') return '\n';
  return (node.childNodes ?? []).map(textContent).join('');
}

function walk(node, visit) {
  visit(node);
  for (const child of node.childNodes ?? []) walk(child, visit);
}

function descendants(node, predicate) {
  const found = [];
  walk(node, (child) => {
    if (predicate(child)) found.push(child);
  });
  return found;
}

function normalizeDigits(value) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String(digit.charCodeAt(0) - '۰'.charCodeAt(0)),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - '٠'.charCodeAt(0)),
    );
}

function slugify(value) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function extractProduct(caption) {
  const nameMatch = caption.match(/نام\s*محصول\s*[:：]\s*([^\r\n]+)/u);
  const codeMatch = caption.match(/کد\s*محصول\s*[:：]\s*#?([\p{L}\p{N}-]+)/u);
  const priceMatch = caption.match(
    /قیمت(?:\s*همکاری)?\s*[:：]?\s*([\d۰-۹٠-٩][\d۰-۹٠-٩٬,.\s]*)\s*تومان/u,
  );
  const name = nameMatch?.[1]?.trim().replace(/[*_]+$/g, '');

  if (!name) return undefined;

  const normalizedName = slugify(name);
  const category =
    categoryRules.find((rule) => rule.matches.test(name))?.slug ?? 'other';
  const code = codeMatch ? normalizeDigits(codeMatch[1]) : undefined;
  const sourcePriceToman = priceMatch
    ? Number(normalizeDigits(priceMatch[1]).replace(/[٬,.\s]/g, ''))
    : undefined;

  return {
    name,
    code,
    category,
    sourcePriceToman:
      Number.isSafeInteger(sourcePriceToman) && sourcePriceToman > 0
        ? sourcePriceToman
        : undefined,
    fileKey: code ? `${category}-${code}` : `${category}-${normalizedName}`,
  };
}

function resolveSourceFile(relativePath) {
  if (!relativePath || isAbsolute(relativePath)) {
    throw new Error(`Invalid Telegram media path: ${relativePath}`);
  }

  const sourcePath = resolve(sourceDirectory, relativePath);
  if (!sourcePath.startsWith(`${sourceDirectory}${sep}`)) {
    throw new Error(`Telegram media path escapes its source folder: ${relativePath}`);
  }

  return sourcePath;
}

function mediaMessages(document) {
  const messages = descendants(
    document,
    (node) =>
      node.tagName === 'div' &&
      hasClass(node, 'message') &&
      getAttribute(node, 'id')?.startsWith('message'),
  );

  return messages.flatMap((message) => {
    const messageId = getAttribute(message, 'id');
    const nodes = descendants(
      message,
      (node) =>
        node.tagName === 'a' &&
        (hasClass(node, 'photo_wrap') ||
          hasClass(node, 'video_file_wrap')),
    );
    const caption = descendants(
      message,
      (node) => node.tagName === 'div' && hasClass(node, 'text'),
    )
      .map(textContent)
      .join('\n')
      .replace(/\u00a0/g, ' ')
      .trim();

    return nodes.map((node) => ({
      messageId,
      type: hasClass(node, 'photo_wrap') ? 'photo' : 'video',
      path: getAttribute(node, 'href'),
      caption,
    }));
  });
}

async function optimizeImage(item, destination, sequence) {
  const sourcePath = resolveSourceFile(item.path);
  const extension = extname(sourcePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(extension)) {
    throw new Error(`Unsupported photo format in export: ${item.path}`);
  }
  await stat(sourcePath);

  const messageNumber = normalizeDigits(
    item.messageId.replace(/^message/u, ''),
  );
  const fileName = `${item.product?.fileKey ?? `unlisted-${messageNumber}`}-${String(sequence).padStart(2, '0')}.webp`;
  const outputPath = resolve(destination, item.product?.category ?? 'other', fileName);
  const publicPath = `/products/telegram-import/${item.product?.category ?? 'other'}/${fileName}`;

  await mkdir(dirname(outputPath), { recursive: true });
  const result = await sharp(sourcePath, { failOn: 'error' })
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: 82, effort: 5 })
    .toFile(outputPath);

  return {
    source: item.path,
    path: publicPath,
    width: result.width,
    height: result.height,
    bytes: result.size,
  };
}

async function runWorkers(items, worker) {
  let nextIndex = 0;
  const results = new Array(items.length);
  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    async () => {
      while (nextIndex < items.length) {
        const index = nextIndex++;
        results[index] = await worker(items[index], index);
        if ((index + 1) % 100 === 0 || index + 1 === items.length) {
          console.log(`Optimized ${index + 1}/${items.length} photos`);
        }
      }
    },
  );

  await Promise.all(workers);
  return results;
}

async function main() {
  const htmlPath = resolve(sourceDirectory, 'messages.html');
  const html = await readFile(htmlPath, 'utf8');
  const document = parse(html);
  const media = mediaMessages(document);
  const photos = media.filter((item) => item.type === 'photo');

  if (photos.length === 0) {
    throw new Error(`No Telegram product photos were found in ${htmlPath}`);
  }

  const occurrences = new Map();
  for (const item of photos) {
    item.product = extractProduct(item.caption);
    const key = item.product?.fileKey ?? `unlisted-${item.messageId}`;
    const sequence = (occurrences.get(key) ?? 0) + 1;
    occurrences.set(key, sequence);
    item.sequence = sequence;
  }

  await mkdir(outputDirectory, { recursive: true });
  const assets = await runWorkers(photos, (item) =>
    optimizeImage(item, outputDirectory, item.sequence),
  );
  const products = new Map();
  const unlisted = [];

  photos.forEach((item, index) => {
    const asset = assets[index];
    if (!item.product) {
      unlisted.push({
        sourceMessageId: item.messageId,
        image: asset.path,
      });
      return;
    }

    const key = item.product.code
      ? `${item.product.category}:${item.product.code}`
      : `${item.product.category}:${item.product.name}`;
    const product = products.get(key) ?? {
      name: item.product.name,
      code: item.product.code,
      category: item.product.category,
      sourceMessageIds: [],
      images: [],
      sourcePriceToman: item.product.sourcePriceToman,
      retailPriceNeedsReview: true,
    };

    if (!product.sourceMessageIds.includes(item.messageId)) {
      product.sourceMessageIds.push(item.messageId);
    }
    product.images.push(asset.path);
    products.set(key, product);
  });

  const manifest = {
    source: 'Telegram HTML export',
    generatedAt: new Date().toISOString(),
    imageFormat: 'WebP',
    imageQuality: 82,
    maxImageDimensions: '1600x1600',
    note:
      'Review product categories and retail prices before importing. Any extracted source price may be a wholesale price.',
    products: [...products.values()],
    unlistedImages: unlisted,
    videos: media
      .filter((item) => item.type === 'video')
      .map((item) => ({
        sourceMessageId: item.messageId,
        source: item.path,
        note: 'Original video is preserved in the private Telegram export archive.',
      })),
  };

  await mkdir(dirname(manifestPath), { recursive: true });
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  const sourceBytes = await Promise.all(
    photos.map((item) => stat(resolveSourceFile(item.path))),
  ).then((stats) => stats.reduce((total, item) => total + item.size, 0));
  const outputBytes = assets.reduce((total, item) => total + item.bytes, 0);
  const categoryCounts = Object.fromEntries(
    [...products.values()].reduce((counts, product) => {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
      return counts;
    }, new Map()),
  );

  console.log(
    JSON.stringify(
      {
        photosOptimized: assets.length,
        productsListed: products.size,
        unlistedImages: unlisted.length,
        videosPreservedInArchive: manifest.videos.length,
        categoryCounts,
        sourcePhotoBytes: sourceBytes,
        webpPhotoBytes: outputBytes,
        sizeReductionPercent: Math.round(
          (1 - outputBytes / sourceBytes) * 100,
        ),
        outputDirectory: outputDirectory.replace(`${projectRoot}${sep}`, ''),
        manifestPath: manifestPath.replace(`${projectRoot}${sep}`, ''),
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(
    `Telegram media organization failed: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
