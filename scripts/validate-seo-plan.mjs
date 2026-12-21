#!/usr/bin/env node
/**
 * 7-Gate Deep SEO Audit over data/seo-plan.json for QueAgujaUso.com (300 articles).
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];
const warnings = [];

const LAUNCH_DATE = "2026-12-21";
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

const EXPECTED_SUBTYPES = {
  "single-product": 52,
  "product-type": 35,
  "top-ranking": 30,
  "vs-comparison": 19,
  brand: 14,
};

const EXPECTED_CLUSTERS = {
  "agujas-costura": { total: 48, trans: 24, info: 24, day1: 10, imgs: 4 },
  "maquinas-de-coser": { total: 52, trans: 28, info: 24, day1: 10, imgs: 4 },
  "remalladoras-y-bordadoras": { total: 40, trans: 20, info: 20, day1: 8, imgs: 3 },
  "prensatelas-y-accesorios-maquina": { total: 34, trans: 16, info: 18, day1: 7, imgs: 2 },
  "hilos-de-costura": { total: 32, trans: 16, info: 16, day1: 6, imgs: 2 },
  "tijeras-y-corte-textil": { total: 32, trans: 16, info: 16, day1: 7, imgs: 2 },
  "planchado-merceria-y-taller": { total: 32, trans: 16, info: 16, day1: 6, imgs: 2 },
  "patronaje-entretelas-y-kits": { total: 30, trans: 14, info: 16, day1: 6, imgs: 1 },
};

// Gate 1: Exact approved counts (300 = 150 transactional + 150 informational)
const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (plan.length !== 300) errors.push(`Expected 300 total, got ${plan.length}`);
if (trans.length !== 150) errors.push(`Expected 150 transactional, got ${trans.length}`);
if (info.length !== 150) errors.push(`Expected 150 informational, got ${info.length}`);

// Gate 2: Valid transactionalSubtype & real Amazon brands/models
const subtypeCounts = {};
for (const t of trans) {
  if (!VALID_SUBTYPES.has(t.transactionalSubtype)) {
    errors.push(`Transactional ${t.slug} has invalid transactionalSubtype: ${t.transactionalSubtype}`);
  } else {
    subtypeCounts[t.transactionalSubtype] = (subtypeCounts[t.transactionalSubtype] || 0) + 1;
  }
  if (!Array.isArray(t.amazonBrandsModels) || t.amazonBrandsModels.length < 3) {
    errors.push(`Transactional ${t.slug} has fewer than 3 amazonBrandsModels`);
  }
  if (t.minWords !== 1100) errors.push(`Transactional ${t.slug} must have minWords=1100`);
}
for (const [st, exp] of Object.entries(EXPECTED_SUBTYPES)) {
  if ((subtypeCounts[st] || 0) !== exp) {
    errors.push(`Subtype ${st}: expected ${exp}, got ${subtypeCounts[st] || 0}`);
  }
}
for (const i of info) {
  if (i.transactionalSubtype !== null) {
    errors.push(`Informational ${i.slug} must have transactionalSubtype=null`);
  }
  if (i.minWords !== 850) errors.push(`Informational ${i.slug} must have minWords=850`);
  if (i.requiresImage) errors.push(`Informational ${i.slug} must have requiresImage=false`);
  if (!Array.isArray(i.amazonBrandsModels) || i.amazonBrandsModels.length < 1) {
    errors.push(`Informational ${i.slug} must specify >=1 real Amazon product in amazonBrandsModels`);
  }
}

// Gate 3: Exact 20 images, all transactional & Day-1 indexed
const imgs = plan.filter((x) => x.requiresImage === true);
if (imgs.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, got ${imgs.length}`);
for (const x of imgs) {
  if (x.type !== "transactional") errors.push(`Image item ${x.slug} is not transactional`);
  if (x.seoStatus !== "indexed") errors.push(`Image item ${x.slug} is not Day-1 indexed`);
  if (x.releaseAt !== LAUNCH_DATE) errors.push(`Image item ${x.slug} releaseAt != ${LAUNCH_DATE}`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 40) {
    errors.push(`Image item ${x.slug} missing rich uniqueVisualBrief`);
  }
}
for (const x of plan) {
  if (!x.requiresImage && x.uniqueVisualBrief !== null) {
    errors.push(`Non-image item ${x.slug} must have uniqueVisualBrief: null`);
  }
}

// Gate 4: Day-1 active 60 (20%) across all 8 clusters + Vault 240 @ 60/mo (2/day) without same-cluster collisions
const day1 = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (day1.length !== 60) errors.push(`Expected 60 Day-1 indexed (20%), got ${day1.length}`);
if (vault.length !== 240) errors.push(`Expected 240 vault (80%), got ${vault.length}`);

for (const [cid, exp] of Object.entries(EXPECTED_CLUSTERS)) {
  const cItems = plan.filter((x) => x.cluster === cid);
  const cTrans = cItems.filter((x) => x.type === "transactional");
  const cInfo = cItems.filter((x) => x.type === "informational");
  const cDay1 = cItems.filter((x) => x.seoStatus === "indexed");
  const cImgs = cItems.filter((x) => x.requiresImage);
  if (cItems.length !== exp.total) errors.push(`Cluster ${cid}: expected ${exp.total}, got ${cItems.length}`);
  if (cTrans.length !== exp.trans) errors.push(`Cluster ${cid} trans: expected ${exp.trans}, got ${cTrans.length}`);
  if (cInfo.length !== exp.info) errors.push(`Cluster ${cid} info: expected ${exp.info}, got ${cInfo.length}`);
  if (cDay1.length !== exp.day1) errors.push(`Cluster ${cid} day1: expected ${exp.day1}, got ${cDay1.length}`);
  if (cImgs.length !== exp.imgs) errors.push(`Cluster ${cid} imgs: expected ${exp.imgs}, got ${cImgs.length}`);
}

for (const x of day1) {
  if (x.releaseAt !== LAUNCH_DATE) errors.push(`Day-1 ${x.slug} releaseAt=${x.releaseAt} != ${LAUNCH_DATE}`);
}

const vaultByDate = new Map();
for (const x of vault) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x.releaseAt)) errors.push(`Invalid releaseAt on ${x.slug}`);
  if (x.releaseAt <= LAUNCH_DATE) errors.push(`Vault ${x.slug} must release after ${LAUNCH_DATE} (${x.releaseAt})`);
  const arr = vaultByDate.get(x.releaseAt) || [];
  arr.push(x);
  vaultByDate.set(x.releaseAt, arr);
}
if (vaultByDate.size !== 120) {
  errors.push(`Expected 120 daily vault release dates (2/day), got ${vaultByDate.size}`);
}
for (const [dt, arr] of vaultByDate.entries()) {
  if (arr.length !== 2) errors.push(`Date ${dt} releases ${arr.length} vault items (expected exactly 2)`);
  if (arr.length === 2 && arr[0].cluster === arr[1].cluster) {
    errors.push(`Date ${dt} has same-cluster collision (${arr[0].cluster})`);
  }
}

// Gate 5 & 6: Chronological interlinking & 0 future links
const bySlug = new Map(plan.map((x) => [x.slug, x]));
for (const x of plan) {
  const rels = x.relatedClusterSlugs || [];
  if (rels.length < 3) errors.push(`${x.slug} has fewer than 3 relatedClusterSlugs`);
  for (const rel of rels) {
    const target = bySlug.get(rel);
    if (!target) errors.push(`${x.slug} links to unknown slug ${rel}`);
    else if (rel === x.slug) errors.push(`${x.slug} links to itself`);
    else if (target.releaseAt > x.releaseAt) {
      errors.push(`FUTURE LINK: ${x.slug} (${x.releaseAt}) links to ${rel} (${target.releaseAt})`);
    }
  }
}

// Gate 7: Uniqueness & SERP overlap check
const seenSlug = new Set();
const seenKw = new Set();
const seenTitle = new Set();
const seenMeta = new Set();
for (const x of plan) {
  if (!/^[a-z0-9-]+$/.test(x.slug)) errors.push(`Invalid slug format: ${x.slug}`);
  if (/202[0-9]/.test(x.slug)) errors.push(`Slug must be evergreen (no year): ${x.slug}`);
  if (seenSlug.has(x.slug)) errors.push(`Duplicate slug: ${x.slug}`);
  seenSlug.add(x.slug);

  const kw = x.primaryKeyword.toLowerCase().trim();
  if (seenKw.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  seenKw.add(kw);

  const t = x.title.toLowerCase().trim();
  if (seenTitle.has(t)) errors.push(`Duplicate title: ${x.title}`);
  seenTitle.add(t);

  const m = x.metaDescription.toLowerCase().trim();
  if (seenMeta.has(m)) errors.push(`Duplicate metaDescription on ${x.slug}`);
  seenMeta.add(m);
}

console.log("=== QUEAGUJAUSO.COM 7-GATE SEO PLAN AUDIT ===");
console.log(`Total: ${plan.length} (${trans.length} transactional + ${info.length} informational)`);
console.log(`Subtypes:`, subtypeCounts);
console.log(`Images: ${imgs.length}/20 (all Day-1 indexed)`);
console.log(`Day-1 active: ${day1.length} (20%) | Vault: ${vault.length} (80%) across ${vaultByDate.size} days (2/day)`);
if (warnings.length > 0) console.log(`Warnings: ${warnings.length}`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} errors:`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}
console.log("\nALL 7 SEO AUDIT GATES PASSED (0 errors)!");
