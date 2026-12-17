import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const JPG_MIN_BYTES = 150 * 1024;
const PNG_MIN_BYTES = 50 * 1024;
const MAX_WIDTH = 1600;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function processJpg(filePath) {
  const stat = await fs.stat(filePath);
  const before = stat.size;
  if (before < JPG_MIN_BYTES) {
    return { skipped: true, before, after: before };
  }

  const input = await fs.readFile(filePath);
  const output = await sharp(input)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 75, mozjpeg: true })
    .toBuffer();

  if (output.length < before) {
    await fs.writeFile(filePath, output);
    console.log(
      `[JPG] ${path.relative(ROOT, filePath)}: ${formatKB(before)} -> ${formatKB(output.length)} (-${(((before - output.length) / before) * 100).toFixed(1)}%)`
    );
    return { skipped: false, before, after: output.length };
  }

  console.log(
    `[JPG] ${path.relative(ROOT, filePath)}: kept original (${formatKB(before)}, compressed was ${formatKB(output.length)})`
  );
  return { skipped: false, before, after: before };
}

async function processPng(filePath) {
  const stat = await fs.stat(filePath);
  const before = stat.size;
  if (before < PNG_MIN_BYTES) {
    return { skipped: true, before, after: before };
  }

  const input = await fs.readFile(filePath);
  const output = await sharp(input)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .png({ palette: true, compressionLevel: 9 })
    .toBuffer();

  if (output.length < before) {
    await fs.writeFile(filePath, output);
    console.log(
      `[PNG] ${path.relative(ROOT, filePath)}: ${formatKB(before)} -> ${formatKB(output.length)} (-${(((before - output.length) / before) * 100).toFixed(1)}%)`
    );
    return { skipped: false, before, after: output.length };
  }

  console.log(
    `[PNG] ${path.relative(ROOT, filePath)}: kept original (${formatKB(before)}, compressed was ${formatKB(output.length)})`
  );
  return { skipped: false, before, after: before };
}

async function main() {
  const dirs = [
    path.join(ROOT, "public", "images"),
    path.join(ROOT, "public", "logos"),
  ];

  let totalBefore = 0;
  let totalAfter = 0;
  let processed = 0;
  let skipped = 0;

  for (const dir of dirs) {
    let files = [];
    try {
      files = await walk(dir);
    } catch {
      continue;
    }

    const isImagesDir = dir.endsWith(`${path.sep}images`);

    for (const filePath of files) {
      const ext = path.extname(filePath).toLowerCase();
      if (isImagesDir && (ext === ".jpg" || ext === ".jpeg")) {
        const res = await processJpg(filePath);
        totalBefore += res.before;
        totalAfter += res.after;
        if (res.skipped) skipped++;
        else processed++;
      } else if (ext === ".png") {
        const res = await processPng(filePath);
        totalBefore += res.before;
        totalAfter += res.after;
        if (res.skipped) skipped++;
        else processed++;
      }
    }
  }

  console.log("\nSummary:");
  console.log(`Processed: ${processed} files, Skipped: ${skipped} files`);
  console.log(
    `Total targeted images: ${(totalBefore / (1024 * 1024)).toFixed(2)} MB -> ${(totalAfter / (1024 * 1024)).toFixed(2)} MB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
