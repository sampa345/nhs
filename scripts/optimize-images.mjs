#!/usr/bin/env node
/**
 * Pre-build & Pre-upload Image Optimizer
 *
 * Usage:
 *   npm run optimize:images                   # Optimize all site images in public/images and icons in public/
 *   npm run optimize:images -- path/to/img    # Convert/compress specific file(s) or folder(s) to WebP
 *   npm run optimize:images -- --keep-originals path/to/img
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PUBLIC_IMAGES_DIR = path.join(PUBLIC_DIR, 'images');
const PUBLIC_OG_DIR = path.join(PUBLIC_IMAGES_DIR, 'og');
const BRAND_LOGO_SRC = path.join(PUBLIC_DIR, 'android-chrome-192x192.png');
const BRAND_LOGO_WEBP = path.join(PUBLIC_IMAGES_DIR, 'brand', 'logo-192.webp');

const CONVERTIBLE_EXTS = new Set(['.jpg', '.jpeg', '.png']);
const MAX_CONTENT_WIDTH = 1200;
const WEBP_QUALITY = 78;
const WEBP_EFFORT = 6;
const OG_MIN_BYTES = 10_500; // Preserve SEO integrity test threshold (> 10,000 bytes)

const ICON_PNGS = [
  'android-chrome-512x512.png',
  'android-chrome-192x192.png',
  'apple-touch-icon.png',
  'favicon-144x144.png',
  'favicon-96x96.png',
  'favicon-48x48.png',
  'favicon-32x32.png',
  'favicon-16x16.png',
];

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function walkFiles(dir) {
  if (!(await fileExists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkFiles(fullPath)));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

async function convertToWebp(filePath, { keepOriginals = false, maxWidth = MAX_CONTENT_WIDTH } = {}) {
  const ext = path.extname(filePath).toLowerCase();
  const relPath = path.relative(ROOT_DIR, filePath);
  const originalBuffer = await fs.readFile(filePath);
  const originalSize = originalBuffer.length;

  const isOg = filePath.startsWith(PUBLIC_OG_DIR + path.sep);
  const meta = await sharp(originalBuffer).metadata();

  let pipeline = sharp(originalBuffer).rotate();
  if (!isOg && meta.width && meta.width > maxWidth) {
    pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
  }

  const webpBuffer = await pipeline
    .webp({
      quality: WEBP_QUALITY,
      effort: WEBP_EFFORT,
      smartSubsample: true,
    })
    .toBuffer();

  if (ext === '.webp') {
    // Only overwrite existing .webp if it's meaningfully smaller (at least 2% and 512B saved)
    // and respects OG minimum size constraint
    const saved = originalSize - webpBuffer.length;
    const minOk = !isOg || webpBuffer.length >= OG_MIN_BYTES;
    if (saved >= 512 && saved / originalSize >= 0.02 && minOk) {
      await fs.writeFile(filePath, webpBuffer);
      return {
        action: 'compressed',
        relPath,
        before: originalSize,
        after: webpBuffer.length,
      };
    }
    return { action: 'skipped', relPath, before: originalSize, after: originalSize };
  }

  const targetPath = filePath.slice(0, -ext.length) + '.webp';
  await fs.writeFile(targetPath, webpBuffer);

  if (!keepOriginals) {
    await fs.unlink(filePath);
  }

  return {
    action: 'converted',
    relPath: `${relPath} -> ${path.relative(ROOT_DIR, targetPath)}`,
    before: originalSize,
    after: webpBuffer.length,
  };
}

async function optimizeIconPng(filePath) {
  if (!(await fileExists(filePath))) return null;
  const relPath = path.relative(ROOT_DIR, filePath);
  const originalBuffer = await fs.readFile(filePath);
  const originalSize = originalBuffer.length;

  const optimizedBuffer = await sharp(originalBuffer)
    .png({
      palette: true,
      quality: 85,
      compressionLevel: 9,
      effort: 10,
    })
    .toBuffer();

  const saved = originalSize - optimizedBuffer.length;
  if (saved >= 256 && saved / originalSize >= 0.02) {
    await fs.writeFile(filePath, optimizedBuffer);
    return {
      action: 'compressed-png',
      relPath,
      before: originalSize,
      after: optimizedBuffer.length,
    };
  }
  return { action: 'skipped', relPath, before: originalSize, after: originalSize };
}

async function ensureBrandLogoWebp() {
  if (!(await fileExists(BRAND_LOGO_SRC))) return null;
  await fs.mkdir(path.dirname(BRAND_LOGO_WEBP), { recursive: true });

  const srcStat = await fs.stat(BRAND_LOGO_SRC);
  if (await fileExists(BRAND_LOGO_WEBP)) {
    const destStat = await fs.stat(BRAND_LOGO_WEBP);
    if (destStat.mtimeMs >= srcStat.mtimeMs && destStat.size > 0) {
      return null;
    }
  }

  const webpBuffer = await sharp(BRAND_LOGO_SRC)
    .webp({ quality: 82, effort: WEBP_EFFORT })
    .toBuffer();
  await fs.writeFile(BRAND_LOGO_WEBP, webpBuffer);

  return {
    action: 'generated-webp',
    relPath: path.relative(ROOT_DIR, BRAND_LOGO_WEBP),
    before: srcStat.size,
    after: webpBuffer.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const keepOriginals = args.includes('--keep-originals');
  const recompress = args.includes('--recompress');
  const targets = args.filter((arg) => !arg.startsWith('--'));

  const results = [];

  if (targets.length > 0) {
    // Custom target mode: convert/optimize specific paths before upload or commit
    for (const target of targets) {
      const resolved = path.resolve(ROOT_DIR, target);
      if (!(await fileExists(resolved))) {
        console.warn(`[optimize-images] Skipped missing path: ${target}`);
        continue;
      }
      const stat = await fs.stat(resolved);
      const files = stat.isDirectory() ? await walkFiles(resolved) : [resolved];
      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        if (CONVERTIBLE_EXTS.has(ext) || (ext === '.webp' && recompress)) {
          results.push(await convertToWebp(file, { keepOriginals }));
        }
      }
    }
  } else {
    // Default pre-build mode: convert any new JPG/PNG in public/images/** to WebP
    // Existing WebP files are only re-compressed when --recompress is explicitly passed
    const imageFiles = await walkFiles(PUBLIC_IMAGES_DIR);
    for (const file of imageFiles) {
      const ext = path.extname(file).toLowerCase();
      if (CONVERTIBLE_EXTS.has(ext) || (ext === '.webp' && recompress)) {
        results.push(await convertToWebp(file, { keepOriginals }));
      }
    }

    if (recompress) {
      for (const iconName of ICON_PNGS) {
        const iconResult = await optimizeIconPng(path.join(PUBLIC_DIR, iconName));
        if (iconResult) results.push(iconResult);
      }
    }

    const brandResult = await ensureBrandLogoWebp();
    if (brandResult) results.push(brandResult);
  }

  const changed = results.filter((r) => r.action !== 'skipped');
  if (changed.length === 0) {
    console.log('[optimize-images] All images are already optimized.');
    return;
  }

  let totalBefore = 0;
  let totalAfter = 0;
  for (const item of changed) {
    totalBefore += item.before;
    totalAfter += item.after;
    const pct = item.before > 0 ? (((item.before - item.after) / item.before) * 100).toFixed(1) : '0.0';
    console.log(
      `[optimize-images] ${item.action}: ${item.relPath} (${formatKb(item.before)} -> ${formatKb(item.after)}, -${pct}%)`
    );
  }

  const totalPct = totalBefore > 0 ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1) : '0.0';
  console.log(
    `[optimize-images] Done: ${changed.length} file(s) optimized (${formatKb(totalBefore)} -> ${formatKb(totalAfter)}, saved ${formatKb(totalBefore - totalAfter)} / -${totalPct}%).`
  );
}

main().catch((err) => {
  console.error('[optimize-images] Failed:', err);
  process.exit(1);
});
