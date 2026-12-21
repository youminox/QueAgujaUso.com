#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueAgujaUso.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `queagujauso-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/queagujauso-images";
const TOKEN = process.env.QAU_IMG_TOKEN || "qau-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level tailor workbench framing",
  "50mm shallow depth-of-field close-up highlighting metallic needle steel and weave texture",
  "three-quarter wide bright sewing studio table perspective",
  "clean 45-degree diagonal oak cutting table composition",
  "85mm crisp detail shot focusing on presser foot, bobbin case, and neat stitch line",
  "overhead flat-lay organized dressmaking tools arrangement on pale birch wood",
  "low-angle shot looking across a modern sewing machine throat plate and fabric drape",
  "side-profile framing emphasizing heavy-duty dial controls and thread spool cones",
  "candid three-quarter sunlit craft corner view with neatly folded fabrics",
  "tight horizontal editorial framing next to tailor chalk and folded linen swatches",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through a tall atelier window",
  "crisp neutral 5000K daylight illuminating authentic steel and linen textures",
  "warm late-afternoon golden-hour light raking across solid oak table grain",
  "bright Scandinavian natural skylight illumination inside a tidy tailoring studio",
  "balanced soft directional studio fill showing true matte and brushed finishes",
  "warm 3200K evening sewing lamp glow blended with gentle ambient daylight",
  "fresh overcast window light casting soft realistic shadows",
];

const SETTINGS = [
  "bright Scandinavian home sewing studio with natural oak worktable",
  "modern garment maker workshop with organized pegboard and linen drapes",
  "sunlit craft room corner with wooden thread rack and folded denim rolls",
  "minimalist tailoring cutting table beside natural cotton fabric bolts",
  "contemporary dressmaker desk with cork pattern board and brass ruler",
  "warm sunlit atelier surface cleared for precision patchwork and quilting",
  "airy loft sewing nook overlooking green foliage with tidy tool tray",
  "clean white laminate quilting station with neatly stacked pastel fabrics",
  "classic European dressmaking bench with matte slate cutting mat",
  "cozy wooden craft table with natural linen curtains and bright window",
];

const PALETTES = [
  "warm linen cream, terracotta clay accent, brushed steel, indigo denim",
  "sage green, crisp off-white, pale birch wood, charcoal metal",
  "deep navy, chalk white, honey oak wood, satin silver",
  "muted olive, warm sandstone, matte black, soft ivory",
  "burgundy thread accent, warm greige, brushed steel, cream canvas",
  "nordic pale blue, pure white, light maple, graphite",
  "warm brass accent, soft oatmeal, dark walnut, polished chrome",
  "eucalyptus mist, travertine beige, matte charcoal, crisp white",
  "rust sienna accent, natural raw linen, warm ash wood, silver",
  "soft slate blue, porcelain white, copper pin detail, espresso wood",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 200; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 199) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action =
    "authentically staged for realistic editorial sewing, needlecraft, and garment workshop photography";
  const prompt = `${subject}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 24) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return { buffer: out, width: meta.width || width, height: meta.height || 560, bytes: out.length };
}

async function generateOne(item, index, usedPrompts) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`SKIP (already exists < 100 KB): ${item.slug}.webp`);
    if (!usedPrompts.some((u) => u.slug === item.slug)) {
      const parts = buildUniquePromptParts(item, index, usedPrompts);
      usedPrompts.push({ ...parts, bytes: fs.statSync(outPath).size, createdAt: new Date().toISOString() });
      saveUsedPrompts(usedPrompts);
    }
    return { skipped: true };
  }

  // HARD SAFETY COUNTER
  const currentDiskCount = countExistingImagesOnDisk();
  if (currentDiskCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${currentDiskCount}/${MAX_TOTAL_IMAGES} images already exist on disk. Refusing additional API calls.`
    );
  }
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);
  console.log(`Generating [${currentDiskCount + 1}/${MAX_TOTAL_IMAGES}]: ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qau-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug} (HTTP ${res.status}): ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const optimized = await optimizeWebpUnder100KB(rawBuf);
  if (optimized.bytes >= MAX_BYTES) {
    throw new Error(`Failed to compress ${item.slug} under 100 KB (${optimized.bytes} bytes)`);
  }

  fs.writeFileSync(outPath, optimized.buffer);

  // Sync article JSON if it exists on disk
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(artPath)) {
    try {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.image = `/images/articles/${item.slug}.webp`;
      art.imageWidth = optimized.width;
      art.imageHeight = optimized.height;
      art.imageAlt = art.imageAlt || `${item.title} — fotografía editorial de costura`;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    } catch {
      // ignore if article not yet written
    }
  }

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  const record = {
    ...parts,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width: optimized.width,
    height: optimized.height,
    bytes: optimized.bytes,
    createdAt: new Date().toISOString(),
  };
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);
  saveUsedPrompts(usedPrompts);

  console.log(
    `OK: ${item.slug}.webp -> ${(optimized.bytes / 1024).toFixed(1)} KB (${optimized.width}x${optimized.height})`
  );
  return { skipped: false, bytes: optimized.bytes };
}

async function main() {
  if (!fs.existsSync(SEO_PLAN_PATH)) {
    console.error("Missing data/seo-plan.json");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const imageItems = plan.filter((x) => x.type === "transactional" && x.requiresImage === true);

  if (imageItems.length > MAX_TOTAL_IMAGES) {
    console.error(`Plan has ${imageItems.length} requiresImage=true items (max allowed: ${MAX_TOTAL_IMAGES})`);
    process.exit(1);
  }

  const requestedSlugs = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const targets =
    requestedSlugs.length > 0
      ? imageItems.filter((x) => requestedSlugs.includes(x.slug))
      : imageItems;

  if (requestedSlugs.length > 0 && targets.length === 0) {
    console.error("None of the requested slugs are marked requiresImage=true transactional.");
    process.exit(1);
  }

  const usedPrompts = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const planIdx = imageItems.findIndex((x) => x.slug === item.slug);
    await generateOne(item, planIdx >= 0 ? planIdx : i, usedPrompts);
  }

  console.log(
    `\nImage pipeline finished. Total on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}.`
  );
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message || err);
  process.exit(1);
});
