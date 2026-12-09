// normalize_images.mjs
import fs from "node:fs";
import path from "node:path";

const IMG_DIR = path.join("public", "images", "outfits");
const WEB_PREFIX = "/images/outfits";
const VALID_EXTS = new Set([".webp", ".png", ".jpg", ".jpeg"]);

if (!fs.existsSync(IMG_DIR)) {
  console.error(`Folder not found: ${IMG_DIR}`);
  process.exit(1);
}

const files = fs.readdirSync(IMG_DIR);
const manifest = [];
const seenSlugs = new Set();

for (const file of files) {
  const fullPath = path.join(IMG_DIR, file);
  const stat = fs.statSync(fullPath);
  if (!stat.isFile()) continue;

  const ext = path.extname(file).toLowerCase();
  if (!VALID_EXTS.has(ext) || stat.size === 0) {
    console.warn(`Skipping empty or non-image file: ${file}`);
    continue;
  }

  const rawBase = path.basename(file, ext);

  // Strip trailing -<digits> (e.g. "aabha-lavender-achkan-168" -> "aabha-lavender-achkan")
  let cleanSlug = rawBase.replace(/-\d+$/, "");
  if (seenSlugs.has(cleanSlug)) {
    let n = 2;
    while (seenSlugs.has(`${cleanSlug}-${n}`)) n++;
    cleanSlug = `${cleanSlug}-${n}`;
  }
  seenSlugs.add(cleanSlug);

  const newFile = `${cleanSlug}${ext}`;
  if (newFile !== file) {
    fs.renameSync(fullPath, path.join(IMG_DIR, newFile));
  }

  manifest.push({
    id: manifest.length + 1,
    slug: cleanSlug,
    image: `${WEB_PREFIX}/${newFile}`,
  });
}

fs.writeFileSync("image-catalog-manifest.json", JSON.stringify(manifest, null, 2));
console.log(`Normalized ${manifest.length} outfit images in ${IMG_DIR}`);