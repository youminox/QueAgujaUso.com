#!/usr/bin/env node
/**
 * Deterministic 300-Article Anti-Cannibalization SEO Plan Builder for QueAgujaUso.com
 * - 150 Transactional (52 single-product, 35 product-type, 30 top-ranking, 19 vs-comparison, 14 brand)
 * - 150 Informational (0 images, needle/fabric/troubleshooting/maintenance/sewing techniques)
 * - Exact 20 requiresImage=true transactional articles (all Day-1 indexed on 2026-12-21)
 * - Day-1 Active (20% = 60 articles) distributed across all 8 clusters (10,10,8,7,6,7,6,6)
 * - Vault Drip (80% = 240 articles) released at 20%/month = 2 articles/day over 120 consecutive days (2026-12-22..2027-04-20)
 * - Strict Round-Robin anti-collision (never 2 items from the same cluster on the same date)
 * - Strict chronological interlinking (relatedClusterSlugs ONLY point to releaseAt <= own releaseAt)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-21";

// [slug, subtype, title, primaryKeyword, amazonBrandsModels, day1Priority, visualBriefOrNull]
const TRANSACTIONAL_BY_CLUSTER = {
  "agujas-costura": [
    // 24 total: 8 single-product, 7 product-type, 5 top-ranking, 2 vs-comparison, 2 brand | Day1: 5 (4 imgs)
    [
      "mejores-agujas-maquina-de-coser-guia-completa",
      "top-ranking",
      "Mejores Agujas para Máquina de Coser: Ranking y Guía Real",
      "mejores agujas maquina de coser",
      ["Schmetz Universal 130/705 H", "Organ Needles HAx1", "Singer Surtido 2020", "Groz-Beckert 130/705 H", "Klasse Universal"],
      true,
      "Close-up editorial arrangement of assorted steel sewing machine needles with colored shank bands laid beside crisp cotton, linen, and denim fabric swatches",
    ],
    [
      "mejores-agujas-para-coser-vaqueros-mezclilla-y-lona",
      "top-ranking",
      "Mejores Agujas para Coser Vaqueros, Mezclilla y Lona Gruesa",
      "mejores agujas para coser vaqueros mezclilla",
      ["Schmetz Jeans 130/705 H-J", "Singer Heavy Duty 2026", "Organ Jeans 90/14-110/18", "Klasse Denim Needles"],
      true,
      "Heavy indigo raw denim trouser hem being fed under a metal sewing machine presser foot with a thick reinforced jeans needle and ochre topstitching thread",
    ],
    [
      "mejores-agujas-telas-elasticas-lycra-y-punto",
      "top-ranking",
      "Mejores Agujas para Telas Elásticas, Lycra y Punto Jersey",
      "mejores agujas telas elasticas lycra punto",
      ["Schmetz Stretch 130/705 H-S", "Schmetz Jersey Ballpoint H-SUK", "Organ Super Stretch HAx1 SP", "Singer Ballpoint 2045"],
      true,
      "Vibrant athletic spandex and cotton jersey knit fabrics draped neatly beside sleek steel stretch sewing needles and elastic zigzag seam samples",
    ],
    [
      "schmetz-universal-130-705-h-surtido-analisis-opiniones",
      "single-product",
      "Schmetz Universal 130/705 H Surtido: Análisis y Opiniones",
      "schmetz universal 130 705 h surtido opiniones",
      ["Schmetz Universal 130/705 H Surtido", "Organ Needles HAx1 Universal", "Singer Pack Universal 2020"],
      true,
      "Macro studio photograph of polished steel flat-shank universal sewing needles arranged by graduated thickness on a pale oak tailoring table beside cotton spools",
    ],
    [
      "mejores-agujas-dobles-gemelas-maquina-de-coser",
      "top-ranking",
      "Mejores Agujas Dobles (Gemelas) para Máquina Doméstica",
      "mejores agujas dobles gemelas maquina de coser",
      ["Schmetz Aguja Doble Stretch 4.0/75", "Schmetz Universal Twin 2.5/80", "Singer Twin Needle 2025", "Organ Twin Needle 4.0/90"],
      true,
      null,
    ],
    [
      "mejores-agujas-para-cuero-polipiel-y-vinilo",
      "top-ranking",
      "Mejores Agujas para Cuero, Polipiel y Vinilo en Máquina",
      "mejores agujas para cuero polipiel vinilo",
      ["Schmetz Cuero 130/705 H-LL", "Schmetz Microtex 130/705 H-M", "Schmetz Super Nonstick", "Organ Leather 15x2"],
      false,
      null,
    ],
    [
      "agujas-microtex-seda-gasa-y-microfibra-guia-compra",
      "product-type",
      "Agujas Microtex 60/8 a 90/14 para Seda, Gasa y Microfibra",
      "agujas microtex seda gasa microfibra",
      ["Schmetz Microtex 130/705 H-M 60/8-80/12", "Organ Microtex Sharp", "Klasse Sharp Needles"],
      false,
      null,
    ],
    [
      "agujas-de-bordado-a-maquina-ojo-grande",
      "product-type",
      "Mejores Agujas de Bordado a Máquina (75/11 y 90/14)",
      "agujas de bordado a maquina 75 11 90 14",
      ["Schmetz Embroidery 130/705 H-E", "Organ Titanium Embroidery 15x1 ST", "Brother Agujas Bordado 75/11"],
      false,
      null,
    ],
    [
      "agujas-hilo-metalico-y-pespunte-topstitch",
      "product-type",
      "Agujas para Hilo Metálico y Pespunte Topstitch en Amazon",
      "agujas hilo metalico y topstitch pespunte",
      ["Schmetz Metallic 130/705 H-MET", "Schmetz Topstitch 130/705 H-N", "Organ Metal Filo 90/14"],
      false,
      null,
    ],
    [
      "agujas-para-acolchado-y-patchwork-quilting",
      "product-type",
      "Mejores Agujas para Acolchado y Patchwork (Quilting)",
      "agujas para acolchado y patchwork quilting",
      ["Schmetz Quilting 130/705 H-Q", "Organ Quilting 75/11-90/14", "Klasse Quilting Needles"],
      false,
      null,
    ],
    [
      "agujas-elx705-y-dcx27-remalladora-overlock",
      "product-type",
      "Agujas ELx705 y DCx27 para Remalladora Overlock y Recubridora",
      "agujas elx705 dcx27 remalladora overlock",
      ["Schmetz ELx705 CF 80/12-90/14", "Schmetz ELx705 SUK CF", "Organ ELx705 Overlock", "Groz-Beckert DCx27"],
      false,
      null,
    ],
    [
      "agujas-industriales-dbx1-y-dpx5-guia-compra",
      "product-type",
      "Mejores Agujas Industriales DBx1 (16x257) y DPx5 (135x5)",
      "agujas industriales dbx1 y dpx5 comprar",
      ["Groz-Beckert DBx1 Gebedur Titanio", "Organ DBx1 16x257 Caja 100", "Schmetz DPx5 135x5", "Groz-Beckert DPx17"],
      false,
      null,
    ],
    [
      "mejores-agujas-de-coser-a-mano-bordado-y-tapiceria",
      "product-type",
      "Mejores Agujas de Coser a Mano, Tapicería y Fácil Enhebrado",
      "mejores agujas de coser a mano y tapiceria",
      ["Clover Gold Eye Sharps", "Prym Agujas Ciegos Fácil Enhebrado", "John James Pebbles Surtido", "Bohin Agujas Modista Francia"],
      false,
      null,
    ],
    [
      "schmetz-agujas-jeans-130-705-h-j-analisis-opiniones",
      "single-product",
      "Schmetz Agujas Jeans 130/705 H-J: Análisis en Mezclilla",
      "schmetz agujas jeans 130 705 h j opiniones",
      ["Schmetz Jeans 130/705 H-J", "Singer Heavy Duty 2026", "Organ Jeans 100/16"],
      false,
      null,
    ],
    [
      "schmetz-agujas-stretch-130-705-h-s-analisis-opiniones",
      "single-product",
      "Schmetz Agujas Stretch 130/705 H-S: Prueba en Lycra y Punto",
      "schmetz agujas stretch 130 705 h s opiniones",
      ["Schmetz Stretch 130/705 H-S", "Schmetz Jersey H-SUK", "Organ Super Stretch"],
      false,
      null,
    ],
    [
      "schmetz-aguja-doble-stretch-4-0-75-analisis",
      "single-product",
      "Schmetz Aguja Doble Stretch 4.0/75: Análisis y Uso Real",
      "schmetz aguja doble stretch 4 0 75 analisis",
      ["Schmetz Aguja Doble Stretch 4.0/75", "Schmetz Twin Universal 2.5/80", "Singer Twin 2025"],
      false,
      null,
    ],
    [
      "singer-pack-agujas-universales-y-punta-bola-surtido",
      "single-product",
      "Singer Pack Agujas 2020 y 2045: Análisis y Compatibilidad",
      "singer agujas 2020 2045 opiniones compatibilidad",
      ["Singer Pack Agujas 2020/2045", "Schmetz Universal 130/705 H", "Organ HAx1 Surtido"],
      false,
      null,
    ],
    [
      "organ-needles-hax1-caja-50-100-agujas-analisis",
      "single-product",
      "Organ Needles HAx1 Caja 50 y 100 Agujas: Análisis Taller",
      "organ needles hax1 caja 100 agujas opiniones",
      ["Organ Needles HAx1 Caja 100", "Schmetz Universal Caja 100", "Singer Pack Surtido"],
      false,
      null,
    ],
    [
      "groz-beckert-dbx1-titanio-gebedur-analisis-industrial",
      "single-product",
      "Groz-Beckert DBx1 Titanio Gebedur: Análisis Profesional",
      "groz beckert dbx1 titanio gebedur opiniones",
      ["Groz-Beckert DBx1 Gebedur", "Organ DBx1 PD Titanio", "Schmetz DBx1 Serv 7"],
      false,
      null,
    ],
    [
      "clover-gold-eye-black-gold-agujas-mano-analisis",
      "single-product",
      "Clover Gold Eye y Black Gold Agujas de Mano: Análisis",
      "clover gold eye black gold agujas mano opiniones",
      ["Clover Black Gold Quilting", "Clover Gold Eye Sharps", "Bohin Modista", "John James Sharps"],
      false,
      null,
    ],
    [
      "schmetz-super-nonstick-agujas-antiadhesivas-analisis",
      "single-product",
      "Schmetz Super Nonstick: Análisis para Vinilo, Velcro y Polipiel",
      "schmetz super nonstick agujas antiadhesivas",
      ["Schmetz Super Nonstick", "Schmetz Microtex H-M", "Organ Anti-Glue LP"],
      false,
      null,
    ],
    [
      "agujas-schmetz-catalogo-codigos-colores-guia-marca",
      "brand",
      "Agujas Schmetz: Catálogo de Códigos, Colores y Cuál Comprar",
      "agujas schmetz catalogo codigos colores comprar",
      ["Schmetz Universal", "Schmetz Stretch", "Schmetz Jeans", "Schmetz Microtex", "Schmetz ELx705"],
      false,
      null,
    ],
    [
      "agujas-organ-needles-guia-gamas-domesticas-e-industriales",
      "brand",
      "Agujas Organ Needles: Guía de Gamas Domésticas e Industriales",
      "agujas organ needles gamas domesticas industriales",
      ["Organ HAx1", "Organ Super Stretch", "Organ Titanium Embroidery", "Organ DBx1"],
      false,
      null,
    ],
    [
      "agujas-schmetz-vs-singer-comparativa-calidad",
      "vs-comparison",
      "Agujas Schmetz vs Singer: Diferencias de Punta y Durabilidad",
      "agujas schmetz vs singer diferencias",
      ["Schmetz 130/705 H", "Singer 2020/2045", "Organ Needles HAx1"],
      false,
      null,
    ],
    [
      "agujas-schmetz-vs-organ-needles-comparativa-taller",
      "vs-comparison",
      "Agujas Schmetz vs Organ Needles: Cuál Conviene Comprar",
      "agujas schmetz vs organ needles comparativa",
      ["Schmetz 130/705 H", "Organ Needles HAx1", "Groz-Beckert"],
      false,
      null,
    ],
  ],
  "maquinas-de-coser": [
    // 28 total: 12 single-product, 3 product-type, 5 top-ranking, 4 vs-comparison, 4 brand | Day1: 6 (4 imgs)
    [
      "mejores-maquinas-de-coser-calidad-precio",
      "top-ranking",
      "Mejores Máquinas de Coser Calidad-Precio en Amazon",
      "mejores maquinas de coser calidad precio",
      ["Singer Heavy Duty 4423", "Brother CS7000X", "Alfa Style 40", "Janome 1522DG", "Brother FS40s"],
      true,
      "Modern domestic sewing machine in matte charcoal and white set on a sunlit birch sewing desk beside neat fabric rolls, thread spools, and steel shears",
    ],
    [
      "mejores-maquinas-de-coser-para-principiantes",
      "top-ranking",
      "Mejores Máquinas de Coser para Principiantes Fáciles de Usar",
      "mejores maquinas de coser para principiantes",
      ["Brother JX17FE", "Singer Promise 1409", "Alfa Next 30+ Spring", "Singer Tradition 2250", "Brother XM2701"],
      true,
      "Clean white beginner-friendly sewing machine with clear stitch selector dial on a bright craft table alongside pastel cotton swatches and measuring tape",
    ],
    [
      "singer-heavy-duty-4423-analisis-opiniones",
      "single-product",
      "Singer Heavy Duty 4423: Análisis Técnico, Agujas y Opiniones",
      "singer heavy duty 4423 analisis opiniones",
      ["Singer Heavy Duty 4423", "Singer Heavy Duty 4432", "Janome HD-3000", "Brother ST371HD"],
      true,
      "Sleek metallic gray heavy-duty domestic sewing machine with stainless steel bed plate sewing through layered raw indigo denim on a warm studio workbench",
    ],
    [
      "brother-cs7000x-maquina-de-coser-analisis-opiniones",
      "single-product",
      "Brother CS7000X: Análisis Completo de la Computarizada Top",
      "brother cs7000x analisis opiniones",
      ["Brother CS7000X", "Brother CX70PES", "Singer Quantum Stylist 9960", "Janome JW8100"],
      true,
      "Compact computerized sewing machine with crisp extension quilting table and soft backlit screen working on patchwork cotton squares in bright daylight",
    ],
    [
      "singer-promise-1409-1412-analisis-opiniones",
      "single-product",
      "Singer Promise 1409 y 1412: Análisis para Aprender a Coser",
      "singer promise 1409 1412 opiniones",
      ["Singer Promise 1409", "Singer Promise 1412", "Brother JX17FE", "Singer Start 1306"],
      true,
      null,
    ],
    [
      "alfa-style-40-analisis-opiniones-espana",
      "single-product",
      "Alfa Style 40 (y Style 30): Análisis de la Superventas",
      "alfa style 40 analisis opiniones",
      ["Alfa Style 40", "Alfa Style 30", "Singer Heavy Duty 4423", "Brother FS40s"],
      true,
      null,
    ],
    [
      "mejores-maquinas-de-coser-heavy-duty-telas-gruesas-cuero",
      "top-ranking",
      "Mejores Máquinas de Coser Heavy Duty para Telas Gruesas y Cuero",
      "mejores maquinas de coser telas gruesas cuero",
      ["Singer Heavy Duty 4432", "Singer Heavy Duty 4452", "Janome HD-3000", "Brother ST371HD", "Juki TL-2010Q"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-portatiles-y-compactas",
      "top-ranking",
      "Mejores Máquinas de Coser Portátiles y Compactas Reales",
      "mejores maquinas de coser portatiles compactas",
      ["Brother JX17FE", "Singer M1005 / M1105", "Janome Arctic Crystal", "Singer Start 1306"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-electronicas-computarizadas",
      "top-ranking",
      "Mejores Máquinas de Coser Electrónicas y Computarizadas",
      "mejores maquinas de coser electronicas computarizadas",
      ["Brother CS7000X", "Brother FS40s", "Singer Quantum Stylist 9960", "Bernette b38", "Juki HZL-F600"],
      false,
      null,
    ],
    [
      "maquinas-de-coser-mecanicas-chasis-metalico-economicas",
      "product-type",
      "Máquinas de Coser Mecánicas con Chasis Metálico (< 250 €/$)",
      "maquinas de coser mecanicas chasis metalico baratas",
      ["Singer Heavy Duty 4423", "Alfa Next 30+ Spring", "Janome 1522DG", "Brother XM2701"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-para-patchwork-y-quilting",
      "product-type",
      "Mejores Máquinas de Coser para Patchwork y Acolchado",
      "mejores maquinas de coser patchwork quilting",
      ["Juki TL-2010Q", "Brother CS7000X", "Janome Skyline S5", "Bernette b77"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-semi-industriales-recta",
      "product-type",
      "Mejores Máquinas de Coser Semi-Industriales de Puntada Recta",
      "mejores maquinas de coser semi industriales",
      ["Juki TL-2010Q", "Brother PQ1500SL", "Janome HD9 Professional"],
      false,
      null,
    ],
    [
      "singer-heavy-duty-4432-analisis-opiniones",
      "single-product",
      "Singer Heavy Duty 4432: Análisis de sus 32 Puntadas y Motor",
      "singer heavy duty 4432 opiniones analisis",
      ["Singer Heavy Duty 4432", "Singer Heavy Duty 4423", "Singer Heavy Duty 4452", "Janome HD-3000"],
      false,
      null,
    ],
    [
      "singer-heavy-duty-4452-analisis-accesorios-denim",
      "single-product",
      "Singer Heavy Duty 4452: Análisis de Accesorios y Rendimiento",
      "singer heavy duty 4452 analisis opiniones",
      ["Singer Heavy Duty 4452", "Singer Heavy Duty 4432", "Brother ST371HD"],
      false,
      null,
    ],
    [
      "singer-tradition-2250-2259-analisis-opiniones",
      "single-product",
      "Singer Tradition 2250 y 2259: Análisis, Ojales y Opiniones",
      "singer tradition 2250 2259 opiniones",
      ["Singer Tradition 2250", "Singer Tradition 2259", "Singer Promise 1412", "Brother JX17FE"],
      false,
      null,
    ],
    [
      "singer-quantum-stylist-9960-analisis-computarizada",
      "single-product",
      "Singer Quantum Stylist 9960: Análisis de 600 Puntadas",
      "singer quantum stylist 9960 opiniones analisis",
      ["Singer Quantum Stylist 9960", "Brother CS7000X", "Bernette b38", "Juki HZL-F600"],
      false,
      null,
    ],
    [
      "brother-jx17fe-xm2701-analisis-principiantes",
      "single-product",
      "Brother JX17FE y XM2701: Análisis de Iniciación en Amazon",
      "brother jx17fe xm2701 opiniones analisis",
      ["Brother JX17FE", "Brother XM2701", "Singer Promise 1409", "Alfa Next 20"],
      false,
      null,
    ],
    [
      "brother-fs40s-cx70pes-analisis-electronica",
      "single-product",
      "Brother FS40s y CX70PES: Análisis de Costura Electrónica",
      "brother fs40s cx70pes opiniones analisis",
      ["Brother FS40s", "Brother CX70PES", "Brother CS7000X", "Alfa Practik 9"],
      false,
      null,
    ],
    [
      "janome-hd-3000-1522dg-analisis-chasis-aluminio",
      "single-product",
      "Janome HD-3000 y 1522DG: Análisis de Chasis de Aluminio",
      "janome hd 3000 1522dg opiniones analisis",
      ["Janome HD-3000", "Janome 1522DG", "Singer Heavy Duty 4432", "Bernette b35"],
      false,
      null,
    ],
    [
      "juki-tl-2010q-hzl-f600-analisis-profesional",
      "single-product",
      "Juki TL-2010Q y HZL-F600 Exceed: Análisis de Precisión",
      "juki tl 2010q hzl f600 opiniones analisis",
      ["Juki TL-2010Q", "Juki HZL-F600", "Brother PQ1500SL", "Janome HD9"],
      false,
      null,
    ],
    [
      "bernette-b35-b38-analisis-diseno-suizo-bernina",
      "single-product",
      "Bernette b35 y b38 (Bernina): Análisis y Opiniones Reales",
      "bernette b35 b38 opiniones analisis",
      ["Bernette b35", "Bernette b38", "Brother FS40s", "Janome Sewist 725S"],
      false,
      null,
    ],
    [
      "alfa-next-30-practik-9-analisis-opiniones",
      "single-product",
      "Alfa Next 30+ Spring y Practik 9: Análisis Comparativo",
      "alfa next 30 practik 9 opiniones",
      ["Alfa Next 30+ Spring", "Alfa Practik 9", "Alfa Style 40", "Singer Tradition 2250"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-singer-guia-gamas",
      "brand",
      "Mejores Máquinas de Coser Singer: Guía de Todas sus Gamas",
      "mejores maquinas de coser singer guia modelos",
      ["Singer Start 1306", "Singer Promise 1409", "Singer Heavy Duty 4423", "Singer Heavy Duty 4452", "Singer Quantum Stylist 9960"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-brother-guia-modelos",
      "brand",
      "Mejores Máquinas de Coser Brother: Mecánicas y Electrónicas",
      "mejores maquinas de coser brother modelos",
      ["Brother JX17FE", "Brother XM2701", "Brother FS40s", "Brother CS7000X", "Brother ST371HD"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-alfa-comparativa-gamas",
      "brand",
      "Mejores Máquinas de Coser Alfa: Next, Style y Practik",
      "mejores maquinas de coser alfa comparativa",
      ["Alfa Next 20", "Alfa Next 30+ Spring", "Alfa Style 30", "Alfa Style 40", "Alfa Practik 9"],
      false,
      null,
    ],
    [
      "mejores-maquinas-de-coser-janome-y-juki-domesticas",
      "brand",
      "Mejores Máquinas de Coser Janome y Juki para Casa y Taller",
      "mejores maquinas de coser janome y juki",
      ["Janome HD-3000", "Janome 1522DG", "Janome Sewist 725S", "Juki HZL-F600", "Juki TL-2010Q"],
      false,
      null,
    ],
    [
      "singer-heavy-duty-4423-vs-4432-vs-4452-diferencias",
      "vs-comparison",
      "Singer Heavy Duty 4423 vs 4432 vs 4452: Cuál Comprar",
      "singer heavy duty 4423 vs 4432 vs 4452",
      ["Singer Heavy Duty 4423", "Singer Heavy Duty 4432", "Singer Heavy Duty 4452"],
      false,
      null,
    ],
    [
      "singer-vs-brother-que-marca-de-maquina-de-coser-elegir",
      "vs-comparison",
      "Singer vs Brother: Qué Marca de Máquina de Coser Es Mejor",
      "singer vs brother maquina de coser cual es mejor",
      ["Singer Heavy Duty 4423", "Brother CS7000X", "Singer Promise 1409", "Brother JX17FE"],
      false,
      null,
    ],
    [
      "alfa-style-40-vs-singer-heavy-duty-4423",
      "vs-comparison",
      "Alfa Style 40 vs Singer Heavy Duty 4423: Duelo Directo",
      "alfa style 40 vs singer heavy duty 4423",
      ["Alfa Style 40", "Singer Heavy Duty 4423", "Janome 1522DG"],
      false,
      null,
    ],
    [
      "brother-cs7000x-vs-singer-quantum-stylist-9960",
      "vs-comparison",
      "Brother CS7000X vs Singer Quantum Stylist 9960: Comparativa",
      "brother cs7000x vs singer quantum stylist 9960",
      ["Brother CS7000X", "Singer Quantum Stylist 9960", "Brother FS40s"],
      false,
      null,
    ],
  ],
  "remalladoras-y-bordadoras": [
    // 20 total: 9 single-product, 2 product-type, 4 top-ranking, 3 vs-comparison, 2 brand | Day1: 4 (3 imgs)
    [
      "mejores-remalladoras-overlock-domesticas",
      "top-ranking",
      "Mejores Remalladoras Overlock Domésticas en Amazon",
      "mejores remalladoras overlock domesticas",
      ["Brother 1034D", "Brother M343D", "Singer 14SH654", "Juki MO-654DE", "Bernette b44 Funlock"],
      true,
      "Modern 4-thread overlock serger machine threaded with four tall pastel polyester thread cones neatly trimming and stitching stretch jersey fabric",
    ],
    [
      "mejores-maquinas-de-bordar-computarizadas-casa-y-negocio",
      "top-ranking",
      "Mejores Máquinas de Bordar para Casa y Pequeños Negocios",
      "mejores maquinas de bordar computarizadas",
      ["Brother PE900", "Brother SE700", "Brother Innov-is F540E", "Singer Legacy SE300", "Janome MC550E"],
      true,
      "Computerized embroidery machine with mounted hoop stitching intricate terracotta and gold botanical motif onto crisp linen fabric in a sunlit studio",
    ],
    [
      "brother-1034d-remalladora-overlock-analisis-opiniones",
      "single-product",
      "Brother 1034D (y 1034DX): Análisis de la Overlock Top",
      "brother 1034d remalladora overlock opiniones",
      ["Brother 1034D", "Brother 1034DX", "Brother M343D", "Juki MO-654DE"],
      true,
      "Three-quarter workshop shot of a white compact serger overlock machine with four tension dials and metallic lower blade neatly finishing knit edges",
    ],
    [
      "mejores-maquinas-de-coser-y-bordar-combinadas-2-en-1",
      "top-ranking",
      "Mejores Máquinas de Coser y Bordar Combinadas (2 en 1)",
      "mejores maquinas de coser y bordar 2 en 1",
      ["Brother SE700", "Brother Innov-is M380D", "Singer Legacy SE300", "Bernette b79"],
      true,
      null,
    ],
    [
      "mejores-recubridoras-coverstitch-collareteras",
      "top-ranking",
      "Mejores Recubridoras (Coverstitch / Collareteras) Domésticas",
      "mejores recubridoras coverstitch collareteras",
      ["Janome CoverPro 2000CPX", "Janome CoverPro 3000 Pro", "Brother CV3550", "Juki MCS-1500N"],
      false,
      null,
    ],
    [
      "remalladoras-overlock-economicas-faciles-enhebrar",
      "product-type",
      "Remalladoras Overlock Económicas y Fáciles de Enhebrar",
      "remalladoras overlock economicas principiantes",
      ["Brother M343D", "Singer 14SH654", "Singer S0100", "Brother 2104D"],
      false,
      null,
    ],
    [
      "bastidores-magneticos-y-estabilizadores-bordado-amazon",
      "product-type",
      "Mejores Bastidores Magnéticos y Estabilizadores de Bordado",
      "bastidores magneticos y estabilizadores bordado",
      ["New brothread Cut-Away Estabilizador", "Sulky Tear-Easy", "Madeira Avalon Hidrosoluble", "Bastidor Magnético Brother"],
      false,
      null,
    ],
    [
      "brother-m343d-2104d-remalladora-analisis-opiniones",
      "single-product",
      "Brother M343D y 2104D: Análisis de la Overlock Compacta",
      "brother m343d 2104d opiniones analisis",
      ["Brother M343D", "Brother 2104D", "Brother 1034D", "Singer 14SH654"],
      false,
      null,
    ],
    [
      "singer-14sh654-14cg754-profinish-overlock-analisis",
      "single-product",
      "Singer 14SH654 y 14CG754 ProFinish: Análisis Overlock",
      "singer 14sh654 14cg754 profinish opiniones",
      ["Singer 14SH654", "Singer 14CG754 ProFinish", "Brother M343D", "Brother 1034D"],
      false,
      null,
    ],
    [
      "juki-mo-654de-mo-644d-remalladora-analisis-opiniones",
      "single-product",
      "Juki MO-654DE y MO-644D: Análisis de Precisión Industrial",
      "juki mo 654de mo 644d opiniones analisis",
      ["Juki MO-654DE", "Juki MO-644D", "Brother 1034D", "Bernette b44"],
      false,
      null,
    ],
    [
      "bernette-b44-b48-funlock-analisis-overlock-combo",
      "single-product",
      "Bernette b44 y b48 Funlock: Análisis Overlock y Combo",
      "bernette b44 b48 funlock opiniones analisis",
      ["Bernette b44 Funlock", "Bernette b48 Funlock", "Juki MO-654DE", "Janome CoverPro 2000CPX"],
      false,
      null,
    ],
    [
      "janome-coverpro-2000cpx-3000-recubridora-analisis",
      "single-product",
      "Janome CoverPro 2000CPX y 3000 Pro: Análisis Recubridora",
      "janome coverpro 2000cpx 3000 opiniones",
      ["Janome CoverPro 2000CPX", "Janome CoverPro 3000 Pro", "Brother CV3550", "Juki MCS-1500N"],
      false,
      null,
    ],
    [
      "brother-se700-innov-is-m380d-coser-y-bordar-analisis",
      "single-product",
      "Brother SE700 e Innov-is M380D: Análisis Coser y Bordar",
      "brother se700 innov is m380d opiniones",
      ["Brother SE700", "Brother Innov-is M380D", "Singer Legacy SE300", "Brother PE900"],
      false,
      null,
    ],
    [
      "brother-pe900-pe800-innov-is-f540e-bordadora-analisis",
      "single-product",
      "Brother PE900, PE800 e Innov-is F540E: Análisis Bordado",
      "brother pe900 pe800 f540e opiniones bordadora",
      ["Brother PE900", "Brother PE800", "Brother Innov-is F540E", "Janome MC550E"],
      false,
      null,
    ],
    [
      "singer-legacy-se300-se9180-analisis-opiniones",
      "single-product",
      "Singer Legacy SE300 y SE9180: Análisis de Gran Área",
      "singer legacy se300 se9180 opiniones",
      ["Singer Legacy SE300", "Singer SE9180", "Brother SE700", "Brother PE900"],
      false,
      null,
    ],
    [
      "janome-memory-craft-mc550e-bordadora-analisis",
      "single-product",
      "Janome Memory Craft MC550E: Análisis Bordadora Gran Formato",
      "janome memory craft mc550e opiniones",
      ["Janome Memory Craft MC550E", "Brother Innov-is F540E", "Brother PE900"],
      false,
      null,
    ],
    [
      "mejores-bordadoras-y-remalladoras-brother-guia-marca",
      "brand",
      "Mejores Bordadoras y Remalladoras Brother: Guía de Modelos",
      "mejores bordadoras y remalladoras brother",
      ["Brother 1034D", "Brother M343D", "Brother SE700", "Brother PE900", "Brother CV3550"],
      false,
      null,
    ],
    [
      "mejores-remalladoras-juki-y-bernette-taller-confeccion",
      "brand",
      "Remalladoras Juki y Bernette: Comparativa de Gama Alta",
      "remalladoras juki y bernette comparativa",
      ["Juki MO-654DE", "Juki MO-644D", "Juki MCS-1500N", "Bernette b44", "Bernette b48"],
      false,
      null,
    ],
    [
      "brother-1034d-m343d-vs-singer-14sh654-overlock",
      "vs-comparison",
      "Brother 1034D / M343D vs Singer 14SH654: Mejor Primera Overlock",
      "brother 1034d m343d vs singer 14sh654",
      ["Brother 1034D", "Brother M343D", "Singer 14SH654"],
      false,
      null,
    ],
    [
      "juki-mo-654de-vs-brother-1034d-comparativa",
      "vs-comparison",
      "Juki MO-654DE vs Brother 1034D: ¿Compensa Pagar Más?",
      "juki mo 654de vs brother 1034d",
      ["Juki MO-654DE", "Brother 1034D", "Bernette b44"],
      false,
      null,
    ],
    [
      "brother-se700-vs-brother-pe900-combinada-o-bordadora",
      "vs-comparison",
      "Brother SE700 vs Brother PE900: ¿Combinada o Solo Bordadora?",
      "brother se700 vs brother pe900 diferencias",
      ["Brother SE700", "Brother PE900", "Brother Innov-is M380D"],
      false,
      null,
    ],
  ],
  "prensatelas-y-accesorios-maquina": [
    // 16 total: 4 single-product, 6 product-type, 3 top-ranking, 2 vs-comparison, 1 brand | Day1: 3 (2 imgs)
    [
      "mejores-kits-prensatelas-universales-maquina-de-coser",
      "top-ranking",
      "Mejores Kits de Prensatelas Universales (32, 42 y 52 Piezas)",
      "mejores kits prensatelas universales maquina coser",
      ["Madam Sew Kit 32 Prensatelas", "YEQIN Kit 42 Prensatelas", "Singer Kit Prensatelas Original", "Brother Kit Prensatelas F054"],
      true,
      "Organized open case of polished stainless steel snap-on sewing machine presser feet laid out neatly beside an oak tailoring desk and folded linen",
    ],
    [
      "mejores-prensatelas-doble-arrastre-walking-foot",
      "top-ranking",
      "Mejores Prensatelas de Doble Arrastre (Walking Foot)",
      "mejores prensatelas doble arrastre walking foot",
      ["Singer Even Feed Walking Foot", "Brother SA140 / F033N Walking Foot", "Janome Even Feed Foot", "Madam Sew Walking Foot Universal"],
      true,
      "Close-up editorial photograph of a mechanical walking foot attachment installed on a sewing machine guiding quilted cotton layers evenly",
    ],
    [
      "mejores-mesas-extensibles-pedales-y-maletines-maquina",
      "top-ranking",
      "Mejores Mesas Extensibles, Pedales y Maletines de Máquina",
      "mesas extensibles pedales maletines maquina coser",
      ["Everything Mary Maletín Acolchado", "Luxja Bolsa Transporte Máquina", "Mesa Extensible Singer/Brother", "Pedal Universal Compatible"],
      true,
      null,
    ],
    [
      "prensatelas-cremallera-invisible-cana-baja",
      "product-type",
      "Mejores Prensatelas para Cremallera Invisible (Caña Baja)",
      "prensatelas cremallera invisible cana baja",
      ["Singer Prensatelas Cremallera Invisible", "Brother SA128", "Prym Prensatelas Cremallera Invisible", "Madam Sew Invisible Zipper Foot"],
      false,
      null,
    ],
    [
      "prensatelas-falso-overlock-y-cortador-lateral",
      "product-type",
      "Prensatelas de Falso Overlock y Cortador Lateral (Side Cutter)",
      "prensatelas falso overlock cortador lateral",
      ["Brother SA177 Side Cutter", "Singer Prensatelas Sobrehilado", "YEQIN Cortador Lateral Universal"],
      false,
      null,
    ],
    [
      "prensatelas-dobladillo-enrollado-panuelo-3-4-6-mm",
      "product-type",
      "Prensatelas de Dobladillo Enrollado (3 mm, 4 mm y 6 mm)",
      "prensatelas dobladillo enrollado panuelo",
      ["Madam Sew Set 3 Dobladillo Enrollado", "Singer Rolled Hem Foot", "Brother SA127 Narrow Hem"],
      false,
      null,
    ],
    [
      "prensatelas-acolchado-libre-zurcido-y-regla-cuarto-pulgada",
      "product-type",
      "Prensatelas de Acolchado Libre (Free-Motion) y 1/4 Pulgada",
      "prensatelas acolchado libre zurcido y 1 4 pulgada",
      ["Brother SA129 Zurcido Libre", "Singer Darning Free-Motion Foot", "Madam Sew 1/4 Inch Quilting Foot"],
      false,
      null,
    ],
    [
      "prensatelas-fruncidor-y-plisador-ruffler-foot",
      "product-type",
      "Prensatelas Fruncidor y Plisador Automático (Ruffler Foot)",
      "prensatelas fruncidor plisador ruffler foot",
      ["Singer Ruffler Attachment", "Brother SA143 Ruffler", "Madam Sew Ruffler Foot Universal"],
      false,
      null,
    ],
    [
      "canillas-bobinas-clase-15-15j-66-y-cajas-organizadoras",
      "product-type",
      "Canillas / Bobinas Clase 15, 15J y 66: Cuáles Comprar",
      "canillas bobinas clase 15 15j 66 maquina coser",
      ["Singer Bobinas Clase 15 Transparentes", "Brother SA156 Bobinas", "Prym Caja Organizadora 25 Canillas", "Bobinas Metálicas Clase 15"],
      false,
      null,
    ],
    [
      "singer-prensatelas-doble-arrastre-oficial-analisis",
      "single-product",
      "Singer Prensatelas Doble Arrastre Oficial: Análisis Real",
      "singer prensatelas doble arrastre oficial opiniones",
      ["Singer Even Feed Walking Foot", "Brother SA140", "Madam Sew Walking Foot"],
      false,
      null,
    ],
    [
      "madam-sew-kit-32-prensatelas-universales-analisis",
      "single-product",
      "Madam Sew Kit 32 Prensatelas con Manual: Análisis Completo",
      "madam sew kit 32 prensatelas opiniones",
      ["Madam Sew Kit 32 Prensatelas", "YEQIN Kit 42 Prensatelas", "Singer Kit Prensatelas"],
      false,
      null,
    ],
    [
      "brother-sa140-f033n-prensatelas-doble-arrastre-analisis",
      "single-product",
      "Brother SA140 / F033N Doble Arrastre Original: Análisis",
      "brother sa140 f033n prensatelas doble arrastre",
      ["Brother SA140 / F033N", "Singer Even Feed Foot", "Janome Even Feed Foot"],
      false,
      null,
    ],
    [
      "aceite-maquina-de-coser-singer-prym-dosificador-analisis",
      "single-product",
      "Aceite para Máquina de Coser Singer y Prym: Análisis Técnico",
      "aceite maquina de coser singer prym opiniones",
      ["Aceite Singer Máquina de Coser", "Prym Aceite Mecánica Fina", "Lily White Oil Juki"],
      false,
      null,
    ],
    [
      "accesorios-y-prensatelas-originales-singer-vs-compatibles",
      "brand",
      "Prensatelas Originales Singer y Brother vs Kits Compatibles",
      "prensatelas originales singer brother vs compatibles",
      ["Singer Prensatelas Originales", "Brother Accesorios SA", "Madam Sew Universal", "YEQIN Universal"],
      false,
      null,
    ],
    [
      "prensatelas-teflon-vs-prensatelas-rodillo-cuero-vinilo",
      "vs-comparison",
      "Prensatelas de Teflón vs Rodillo para Cuero y Polipiel",
      "prensatelas teflon vs rodillo cuero polipiel",
      ["Prensatelas Teflón Antiadherente", "Prensatelas de Rodillo Metálico", "Singer Non-Stick Foot"],
      false,
      null,
    ],
    [
      "canillas-metalicas-vs-canillas-plastico-clase-15",
      "vs-comparison",
      "Canillas Metálicas vs Plástico Transparente Clase 15",
      "canillas metalicas vs plastico maquina coser",
      ["Singer Canillas Clase 15 Plástico", "Brother SA156", "Canillas Metálicas Clase 15"],
      false,
      null,
    ],
  ],
  "hilos-de-costura": [
    // 16 total: 5 single-product, 4 product-type, 4 top-ranking, 2 vs-comparison, 1 brand | Day1: 3 (2 imgs)
    [
      "mejores-hilos-de-coser-para-maquina-domestica",
      "top-ranking",
      "Mejores Hilos de Coser para Máquina sin Pelusa ni Roturas",
      "mejores hilos de coser para maquina",
      ["Gütermann Coselotodo Sew-All", "Coats Moon Poliéster", "Madeira Aerofil", "Mettler Seralon", "Coats Dual Duty XP"],
      true,
      "Rainbow row of high-sheen polyester sewing thread spools arranged neatly in a wooden rack beside tailor shears and neutral linen fabric",
    ],
    [
      "gutermann-coselotodo-set-hilos-poliester-analisis",
      "single-product",
      "Gütermann Coselotodo (Sew-All): Análisis de Resistencia",
      "gutermann coselotodo sew all opiniones analisis",
      ["Gütermann Coselotodo Set 20/40", "Coats Moon Pack", "Madeira Aerofil Box", "Mettler Seralon"],
      true,
      "Close-up editorial photograph of neatly wound matte polyester thread spools in terracotta, navy, cream, and sage arranged on a sunlit wooden studio desk",
    ],
    [
      "mejores-conos-hilo-para-remalladora-overlock",
      "top-ranking",
      "Mejores Conos de Hilo para Remalladora Overlock en Amazon",
      "mejores conos hilo remalladora overlock",
      ["Coats Moon 4 Conos 5000 yd", "Gütermann Toldi-Lock", "Madeira Aerolock", "Gütermann Bulky-Lock Espuma"],
      true,
      null,
    ],
    [
      "mejores-hilos-para-maquina-de-bordar-poliester-rayon",
      "top-ranking",
      "Mejores Sets de Hilos para Máquina de Bordar (40 wt)",
      "mejores hilos para maquina de bordar",
      ["New brothread 40/63 Bobinas 40 wt", "Madeira Polyneon", "Madeira Rayon", "Brother Hilos Bordado Original"],
      false,
      null,
    ],
    [
      "mejores-hilos-extrafuertes-torzal-vaqueros-y-cuero",
      "top-ranking",
      "Mejores Hilos Extrafuertes (Torzal) para Vaqueros y Cuero",
      "mejores hilos extrafuertes torzal vaqueros cuero",
      ["Gütermann Mara 30 Torzal", "Gütermann Extra Fuerte M782", "Coats Heavy Duty Denim", "Serafil 40"],
      false,
      null,
    ],
    [
      "hilo-elastico-shirring-canilla-y-trajes-de-bano",
      "product-type",
      "Hilo Elástico (Shirring) para Canilla y Telas Deportivas",
      "hilo elastico shirring canilla maquina coser",
      ["Gütermann Hilo Elástico Canilla", "Prym Hilo Elástico 20 m", "Gütermann Maraflex Elástico", "Madeira Aeroflex"],
      false,
      null,
    ],
    [
      "hilos-algodon-mercerizado-50-wt-patchwork-quilting",
      "product-type",
      "Hilos de Algodón Mercerizado 50 wt para Patchwork y Quilting",
      "hilos algodon mercerizado 50 wt patchwork quilting",
      ["Gütermann Algodón Natural 50 wt", "Aurifil 50 wt Mako Cotton", "Madeira Cotona 50", "Mettler Silk-Finish Cotton"],
      false,
      null,
    ],
    [
      "hilos-metalicos-invisibles-monofilamento-y-solubles",
      "product-type",
      "Hilos Metálicos, Invisibles (Monofilamento) e Hidrosolubles",
      "hilos metalicos invisibles monofilamento costura",
      ["Gütermann Metallic W331", "Madeira Monofil Invisible", "Prym Hilo Invisible Transparente", "Superior Wash-Away"],
      false,
      null,
    ],
    [
      "hilo-encerado-y-nailon-bondeado-tex-70-marroquineria",
      "product-type",
      "Hilo Encerado y Nailon Bondeado Tex 70 (V69) para Cuero",
      "hilo encerado nailon bondeado tex 70 cuero",
      ["Coats Dabond / Nylbond Tex 70", "Amann Serabond", "Ritza 25 Tiger Thread Encerado"],
      false,
      null,
    ],
    [
      "gutermann-mara-100-y-mara-30-torzal-analisis",
      "single-product",
      "Gütermann Mara 100 y Mara 30: Análisis para Talleres y Denim",
      "gutermann mara 100 mara 30 opiniones",
      ["Gütermann Mara 100 1000 m", "Gütermann Mara 30 Torzal", "Gütermann Coselotodo"],
      false,
      null,
    ],
    [
      "coats-moon-pack-conos-poliester-1000-yardas-analisis",
      "single-product",
      "Coats Moon Pack Conos Poliéster 1000 yd: Análisis Calidad-Precio",
      "coats moon hilos poliester opiniones",
      ["Coats Moon Pack 10/30 Conos", "Gütermann Coselotodo", "Madeira Aerofil"],
      false,
      null,
    ],
    [
      "new-brothread-caja-40-63-hilos-bordado-analisis",
      "single-product",
      "New brothread Caja 40/63 Hilos Bordado 40 wt: Análisis",
      "new brothread hilos bordado opiniones",
      ["New brothread 40/63 Colores 40 wt", "New brothread Bobina Inferior 60 wt", "Madeira Polyneon"],
      false,
      null,
    ],
    [
      "madeira-aerofil-y-rayon-polyneon-cajas-analisis",
      "single-product",
      "Madeira Aerofil, Rayon y Polyneon: Análisis de Cajas",
      "madeira aerofil rayon polyneon opiniones",
      ["Madeira Aerofil Maletín", "Madeira Polyneon Bordado", "Gütermann Coselotodo"],
      false,
      null,
    ],
    [
      "hilos-gutermann-guia-gamas-coselotodo-mara-tera-maraflex",
      "brand",
      "Hilos Gütermann: Guía de Gamas (Coselotodo, Mara, Maraflex)",
      "hilos gutermann guia gamas tipos",
      ["Gütermann Coselotodo", "Gütermann Mara 100/30", "Gütermann Maraflex", "Gütermann Toldi-Lock"],
      false,
      null,
    ],
    [
      "hilo-gutermann-vs-coats-moon-dual-duty-comparativa",
      "vs-comparison",
      "Gütermann vs Coats Moon y Dual Duty: Pelusa, Tensión y Precio",
      "hilo gutermann vs coats moon comparativa",
      ["Gütermann Coselotodo", "Coats Moon Poliéster", "Coats Dual Duty XP"],
      false,
      null,
    ],
    [
      "hilo-poliester-vs-hilo-algodon-maquina-de-coser",
      "vs-comparison",
      "Hilo de Poliéster vs Hilo 100% Algodón en Máquina de Coser",
      "hilo poliester vs hilo algodon maquina coser",
      ["Gütermann Coselotodo Poliéster", "Gütermann Algodón 50 wt", "Aurifil 50 wt"],
      false,
      null,
    ],
  ],
  "tijeras-y-corte-textil": [
    // 16 total: 5 single-product, 3 product-type, 4 top-ranking, 3 vs-comparison, 1 brand | Day1: 4 (2 imgs)
    [
      "mejores-tijeras-de-costura-y-sastre-profesionales",
      "top-ranking",
      "Mejores Tijeras de Costura y Sastre Profesionales en Amazon",
      "mejores tijeras de costura y sastre",
      ["Kai N5210 / 7230", "Fiskars Classic 21 cm", "Gingher 8 Knife-Edge", "3 Claveles Modista Forjadas", "Fiskars RazorEdge"],
      true,
      "Forged stainless steel dressmaking shears resting diagonally across neatly folded raw linen and wool suiting fabric on a sunlit oak cutting bench",
    ],
    [
      "mejores-cuters-rotativos-patchwork-y-tela",
      "top-ranking",
      "Mejores Cúters Rotativos (45 mm, 28 mm y 60 mm) para Tela",
      "mejores cuters rotativos patchwork tela",
      ["Olfa RTY-2/DX 45 mm", "Fiskars Comfort Loop 45 mm", "Prym Maxi Easy 45 mm", "Olfa 28 mm Curvas"],
      true,
      "Ergonomic 45mm rotary fabric cutter lined up cleanly along a clear acrylic patchwork ruler over pastel cotton strips on a self-healing cutting mat",
    ],
    [
      "mejores-bases-tapetes-corte-autocicatrizantes-a1-a2-a3",
      "top-ranking",
      "Mejores Bases y Tapetes de Corte Autocicatrizantes (A1/A2/A3)",
      "mejores bases tapetes corte autocicatrizantes",
      ["Olfa Base Corte A1/A2", "Fiskars Tapete Autocicatrizante", "Dahle Base Corte Profesional", "Prym Base Corte A2"],
      true,
      null,
    ],
    [
      "kai-7230-n5210-tijeras-profesionales-japonesas-analisis",
      "single-product",
      "Kai 7230 y Kai N5210: Análisis de las Tijeras Japonesas",
      "tijeras kai 7230 n5210 opiniones analisis",
      ["Kai 7230 9 pulgadas", "Kai N5210 8 pulgadas", "Gingher 8 Knife-Edge", "Fiskars RazorEdge"],
      true,
      null,
    ],
    [
      "mejores-reglas-acrilicas-patchwork-y-escuadras-corte",
      "top-ranking",
      "Mejores Reglas Acrílicas de Patchwork y Escuadras de Corte",
      "mejores reglas acrilicas patchwork corte",
      ["Omnigrid Regla 15x60 cm", "Prym Regla Omnigrid Universal", "Fiskars Regla Acrílica 6x24", "Olfa Frosted Advantage"],
      false,
      null,
    ],
    [
      "tijeras-zigzag-dentadas-pinking-shears-tela",
      "product-type",
      "Mejores Tijeras Zigzag (Dentadas) para Evitar Deshilachados",
      "mejores tijeras zigzag dentadas tela",
      ["Kai N5350 Pinking Shears", "Fiskars Tijeras Zigzag 23 cm", "3 Claveles Zigzag Forjadas", "Gingher Pinking Shears"],
      false,
      null,
    ],
    [
      "cortahilos-descosedores-ergonomicos-y-tijeras-bordado",
      "product-type",
      "Cortahilos, Descosedores Ergonómicos y Tijeras de Bordado",
      "cortahilos descosedores ergonomicos tijeras bordado",
      ["Clover Descosedor Ergonómico", "Prym Descosedor Love", "Gingher Tijera Cigüeña Bordado", "Fiskars Cortahilos Micro-Tip"],
      false,
      null,
    ],
    [
      "tijeras-costura-zurdos-reales-y-tijeras-electricas-tela",
      "product-type",
      "Tijeras de Costura para Zurdos Reales y Tijeras Eléctricas",
      "tijeras de costura para zurdos y electricas",
      ["Fiskars Classic Zurdos 21 cm", "Kai N5210L Zurdos", "Worx ZipSnip Tijera Eléctrica"],
      false,
      null,
    ],
    [
      "fiskars-classic-21-cm-razoredge-tijeras-analisis",
      "single-product",
      "Fiskars Classic 21 cm y RazorEdge: Análisis en Capas",
      "fiskars classic 21 cm razoredge tijeras opiniones",
      ["Fiskars Classic 21 cm", "Fiskars RazorEdge Softgrip", "Kai N5210", "3 Claveles Modista"],
      false,
      null,
    ],
    [
      "gingher-8-knife-edge-tijeras-sastreria-analisis",
      "single-product",
      "Gingher 8\" Knife-Edge Dressmaker's Shears: Análisis Real",
      "gingher 8 knife edge tijeras costura opiniones",
      ["Gingher 8 Knife-Edge", "Kai 7230", "Fiskars RazorEdge"],
      false,
      null,
    ],
    [
      "olfa-rty-2-dx-45-mm-cuter-rotativo-analisis",
      "single-product",
      "Olfa RTY-2/DX 45 mm Cúter Rotativo: Análisis y Cuchillas",
      "olfa rty 2 dx 45 mm cuter rotativo opiniones",
      ["Olfa RTY-2/DX 45 mm", "Olfa Cuchillas RB45-10", "Fiskars 45 mm Titanium"],
      false,
      null,
    ],
    [
      "3-claveles-tijeras-modista-y-sastre-forjadas-analisis",
      "single-product",
      "3 Claveles Tijeras de Modista y Sastre Forjadas: Análisis",
      "3 claveles tijeras modista sastre opiniones",
      ["3 Claveles Modista 8/9 Pulgadas", "3 Claveles Sastre Forjadas", "Fiskars Classic 21 cm", "Kai N5210"],
      false,
      null,
    ],
    [
      "tijeras-y-herramientas-corte-fiskars-guia-gamas",
      "brand",
      "Tijeras de Costura Fiskars: Classic, Amplify y RazorEdge",
      "tijeras costura fiskars gamas comparativa",
      ["Fiskars Classic", "Fiskars RazorEdge", "Fiskars Amplify Telas Gruesas", "Fiskars Rotary 45 mm"],
      false,
      null,
    ],
    [
      "tijeras-kai-vs-fiskars-vs-gingher-comparativa",
      "vs-comparison",
      "Tijeras Kai vs Fiskars vs Gingher: Cuál Corta Mejor Tela",
      "tijeras kai vs fiskars vs gingher",
      ["Kai 7230 / N5210", "Fiskars RazorEdge", "Gingher 8 Knife-Edge"],
      false,
      null,
    ],
    [
      "cuter-rotativo-olfa-vs-fiskars-45-mm",
      "vs-comparison",
      "Cúter Rotativo Olfa vs Fiskars 45 mm: Precisión y Recambios",
      "cuter rotativo olfa vs fiskars 45 mm",
      ["Olfa RTY-2/DX 45 mm", "Fiskars Comfort Loop 45 mm", "Prym Maxi Easy"],
      false,
      null,
    ],
    [
      "tijeras-de-sastre-vs-cuter-rotativo-que-elegir",
      "vs-comparison",
      "Tijeras de Sastre vs Cúter Rotativo: Qué Elegir Según Proyecto",
      "tijeras de sastre vs cuter rotativo tela",
      ["Kai N5210 Tijeras", "Olfa RTY-2/DX 45 mm", "Olfa Base Corte A2"],
      false,
      null,
    ],
  ],
  "planchado-merceria-y-taller": [
    // 16 total: 4 single-product, 4 product-type, 4 top-ranking, 2 vs-comparison, 2 brand | Day1: 3 (2 imgs)
    [
      "mejores-planchas-de-vapor-para-costura-y-patchwork",
      "top-ranking",
      "Mejores Planchas de Vapor para Costura y Patronaje",
      "mejores planchas de vapor para costura patchwork",
      ["Rowenta DW5280 / DW9280 Steam Force", "Oliso TG1600 ProPlus", "Rowenta Microsteam 400", "Philips Azur 8000"],
      true,
      "High-precision stainless steel soleplate steam iron pressing open a tailored wool seam on a natural linen pressing board beside a wooden clapper",
    ],
    [
      "clover-wonder-clips-pinzas-costura-analisis-opiniones",
      "single-product",
      "Clover Wonder Clips (50 y 100 uds): Análisis vs Clones",
      "clover wonder clips pinzas costura opiniones",
      ["Clover Wonder Clips 50/100 uds", "Prym Love Pinzas Tela", "Pinzas Genéricas Amazon"],
      true,
      "Macro flat-lay of colorful sewing binding clips securely holding folded bias tape and layered denim fabric on a warm wood craft desk",
    ],
    [
      "mejores-mini-planchas-costura-patchwork-y-apliques",
      "top-ranking",
      "Mejores Mini Planchas de Costura, Apliques y Quilting",
      "mejores mini planchas costura patchwork",
      ["Oliso M3Pro Mini Project Iron", "Prym Mini Plancha Vapor", "Cricut EasyPress Mini", "Clover Mini Iron II"],
      true,
      null,
    ],
    [
      "mejores-lamparas-led-lupa-luz-fria-coser-y-bordar",
      "top-ranking",
      "Mejores Lámparas LED con Lupa para Coser y Bordar sin Fatiga",
      "mejores lamparas led lupa para coser bordar",
      ["Daylight Halo Go / Slimline", "Neatfi XL 2200 Lúmenes", "Lámpara LED Adhesiva para Máquina"],
      false,
      null,
    ],
    [
      "mejores-costureros-cajas-organizadoras-y-portaconos",
      "top-ranking",
      "Mejores Costureros, Organizadores de Bobinas y Portaconos",
      "mejores costureros organizadores bobinas portaconos",
      ["Prym Costurero Madera Acordeón", "Portaconos Metálico Universal", "Caja 36 Canillas Silicona", "Estantería Madera 60 Carretes"],
      false,
      null,
    ],
    [
      "mejores-maniquies-de-costura-ajustables-por-tallas",
      "product-type",
      "Mejores Maniquíes de Costura Ajustables para Modistas",
      "mejores maniquies de costura ajustables",
      ["Prym Prymadonna Ajustable S/M/L", "Singer Maniquí Ajustable 12 Ruedas", "Dritz Sew You Dress Form"],
      false,
      null,
    ],
    [
      "alfileres-cabeza-vidrio-y-alfileteros-magneticos",
      "product-type",
      "Alfileres de Cabeza de Vidrio y Alfileteros Magnéticos",
      "alfileres cabeza de vidrio alfiletero magnetico",
      ["Prym Alfileres Cabeza Vidrio Extrafinos", "Clover Silk Pins", "Zirkel Alfiletero Magnético", "Prym Love Alfiletero Magnético"],
      false,
      null,
    ],
    [
      "tizas-de-sastre-jaboncillos-y-rotuladores-borrables-tela",
      "product-type",
      "Tizas de Sastre, Jaboncillos y Rotuladores Borrables en Tela",
      "tizas de sastre rotuladores borrables tela",
      ["Clover Chacopen Rueda Tiza", "Prym Lápiz Tiza Cartucho", "Pilot FriXion Térmico", "Prym Rotulador Trickmarker Agua"],
      false,
      null,
    ],
    [
      "almohadillas-de-sastre-tailors-ham-clapper-y-alfombrillas-lana",
      "product-type",
      "Almohadilla de Sastre (Tailor's Ham), Clapper y Base de Lana",
      "almohadilla de sastre tailors ham clapper madera",
      ["Dritz Tailor's Ham y Seam Roll", "Clapper Madera de Haya Sastrería", "Alfombrilla Planchado 100% Lana Nueva Zelanda"],
      false,
      null,
    ],
    [
      "rowenta-dw5280-dw9280-steam-force-plancha-costura-analisis",
      "single-product",
      "Rowenta DW5280 y DW9280 Steam Force: Análisis en Costura",
      "rowenta dw5280 dw9280 plancha costura opiniones",
      ["Rowenta DW5280 Focus Excel", "Rowenta DW9280 Steam Force", "Oliso TG1600 ProPlus"],
      false,
      null,
    ],
    [
      "oliso-tg1600-proplus-y-m3pro-mini-plancha-analisis",
      "single-product",
      "Oliso TG1600 ProPlus y Mini M3Pro: Análisis para Quilters",
      "oliso tg1600 proplus m3pro opiniones analisis",
      ["Oliso TG1600 ProPlus", "Oliso M3Pro Mini", "Rowenta DW9280", "Cricut EasyPress Mini"],
      false,
      null,
    ],
    [
      "pilot-frixion-y-prym-trickmarker-marcadores-tela-analisis",
      "single-product",
      "Pilot FriXion y Prym Trickmarker en Tela: Análisis y Riesgos",
      "pilot frixion prym marcadores tela opiniones",
      ["Pilot FriXion Ball Clicker", "Prym Trickmarker Agua", "Clover Chacopen"],
      false,
      null,
    ],
    [
      "accesorios-merceria-prym-imprescindibles-amazon",
      "brand",
      "Accesorios de Mercería Prym: Los Imprescindibles en Amazon",
      "accesorios merceria prym mejores amazon",
      ["Prym Vario Creative Tool", "Prym Alfileres Cabeza Vidrio", "Prym Mini Plancha", "Prym Prymadonna"],
      false,
      null,
    ],
    [
      "herramientas-japonesas-clover-costura-y-patchwork",
      "brand",
      "Herramientas Clover para Costura y Patchwork: Guía de Compra",
      "herramientas clover costura patchwork comprar",
      ["Clover Wonder Clips", "Clover Gold Eye Agujas", "Clover Chacopen", "Clover Descosedor"],
      false,
      null,
    ],
    [
      "alfileres-cabeza-vidrio-vs-pinzas-wonder-clips",
      "vs-comparison",
      "Alfileres de Cabeza de Vidrio vs Pinzas Wonder Clips",
      "alfileres cabeza vidrio vs pinzas wonder clips",
      ["Clover Wonder Clips", "Prym Alfileres Cabeza Vidrio", "Clover Silk Pins"],
      false,
      null,
    ],
    [
      "maniqui-ajustable-prym-singer-vs-maniqui-fijo-taller",
      "vs-comparison",
      "Maniquí Ajustable (Prym / Singer) vs Maniquí Fijo de Taller",
      "maniqui ajustable vs maniqui fijo costura",
      ["Prym Prymadonna Ajustable", "Singer Maniquí Ajustable", "Maniquí Fijo Sastrería"],
      false,
      null,
    ],
  ],
  "patronaje-entretelas-y-kits": [
    // 14 total: 5 single-product, 6 product-type, 1 top-ranking, 1 vs-comparison, 1 brand | Day1: 3 (1 img)
    [
      "prym-vario-creative-tool-alicates-snaps-ojales-analisis",
      "single-product",
      "Prym Vario Creative Tool y Alicates: Análisis Snaps y Ojales",
      "prym vario creative tool alicates opiniones",
      ["Prym Vario Creative Tool", "Prym Alicates Vario", "KAM Snaps T5 Kit"],
      true,
      "Precision tailoring snap fastener pliers with assorted matte metallic grommets, colorful snaps, and heavy cotton canvas swatches on a clean craft table",
    ],
    [
      "mejores-kits-de-costura-completos-casa-y-principiantes",
      "top-ranking",
      "Mejores Kits de Costura Completos para Casa y Principiantes",
      "mejores kits de costura completos principiantes",
      ["Prym Costurero Completo", "Singer Survival Sewing Kit", "Coquimbo Kit Costura Portátil", "Madam Sew Starter Kit"],
      true,
      null,
    ],
    [
      "vlieseline-h250-g700-decovil-entretelas-analisis",
      "single-product",
      "Vlieseline H250, G700 y Decovil Light: Análisis Entretelas",
      "vlieseline h250 g700 decovil entretela opiniones",
      ["Vlieseline H250 Termoadhesiva", "Vlieseline G700 Algodón", "Vlieseline Decovil Light", "Pellon SF101 Shape-Flex"],
      true,
      null,
    ],
    [
      "mejores-pinzas-y-alicates-botones-presion-snaps",
      "product-type",
      "Mejores Pinzas y Alicates para Botones a Presión (Snaps)",
      "pinzas alicates botones presion snaps tela",
      ["KAM Snaps T5 Pinza Metálica", "Prym Alicates Vario", "Prym Color Snaps", "Prensa Manual DK98"],
      false,
      null,
    ],
    [
      "entretelas-termoadhesivas-cuellos-bolsos-y-confeccion",
      "product-type",
      "Mejores Entretelas Termoadhesivas para Cuellos y Bolsos",
      "entretelas termoadhesivas cuellos bolsos comprar",
      ["Vlieseline H180/H250", "Vlieseline G700", "Pellon SF101", "Vlieseline Style-Vil Espuma"],
      false,
      null,
    ],
    [
      "papel-de-patronaje-kraft-sueco-y-punteado-rollo",
      "product-type",
      "Papel de Patronaje en Rollo: Kraft, Sueco y Punteado",
      "papel de patronaje rollo kraft sueco punteado",
      ["Papel Patronaje Kraft 90 cm", "Papel Sueco Translúcido Reutilizable", "Prym Papel Calco Patronaje", "Papel Seda Manilla"],
      false,
      null,
    ],
    [
      "reglas-curvas-francesas-cadera-y-sisometros-patronaje",
      "product-type",
      "Reglas Curvas Francesas, de Cadera y Sisómetros de Patronaje",
      "reglas curvas francesas sisometro patronaje",
      ["Prym Regla Patronaje Curva", "Kit Reglas Patronaje Métrico 7 Piezas", "Escuadra Sastre Aluminio 60 cm"],
      false,
      null,
    ],
    [
      "cintas-metricas-sastre-fibra-vidrio-y-calibre-dobladillo",
      "product-type",
      "Cintas Métricas de Fibra de Vidrio y Calibres de Dobladillo",
      "cinta metrica sastre fibra vidrio calibre dobladillo",
      ["Hoechstmass Cinta Métrica Alemana", "Prym Cinta Fibra Vidrio 150 cm", "Clover Calibre Dobladillo Caliente", "Dritz Seam Gauge"],
      false,
      null,
    ],
    [
      "pegamento-textil-y-cinta-termoadhesiva-dobladillos",
      "product-type",
      "Pegamento Textil y Cinta Termoadhesiva para Dobladillos",
      "cinta termoadhesiva dobladillos pegamento textil",
      ["Vlieseline Vliesofix / Wonder Web", "Gütermann HT2 Pegamento Textil", "Prym Cinta Dobladillo Sin Coser"],
      false,
      null,
    ],
    [
      "kam-snaps-kit-botones-presion-t5-analisis",
      "single-product",
      "KAM Snaps Kit T5 con Pinza Metálica: Análisis Ropa Infantil",
      "kam snaps kit t5 pinza opiniones",
      ["KAM Snaps Kit T5 360 uds", "Prym Color Snaps", "Prym Alicates Vario"],
      false,
      null,
    ],
    [
      "singer-survival-sewing-kit-y-prym-costurero-analisis",
      "single-product",
      "Singer Sewing Kit y Prym Costurero Completo: Análisis",
      "singer sewing kit prym costurero opiniones",
      ["Singer Survival Sewing Kit", "Prym Costurero Completo", "Coquimbo Kit Costura"],
      false,
      null,
    ],
    [
      "pellon-sf101-shape-flex-entretela-algodon-analisis",
      "single-product",
      "Pellon SF101 Shape-Flex Entretela Tejida: Análisis Bolsos",
      "pellon sf101 shape flex entretela opiniones",
      ["Pellon SF101 Shape-Flex", "Vlieseline G700", "Vlieseline H250"],
      false,
      null,
    ],
    [
      "entretelas-y-guatas-vlieseline-guia-codigos-grosores",
      "brand",
      "Entretelas y Guatas Vlieseline (Freudenberg): Guía de Códigos",
      "entretelas vlieseline codigos grosores guia",
      ["Vlieseline H180", "Vlieseline H250", "Vlieseline G700", "Vlieseline Decovil Light", "Vlieseline H630/H640"],
      false,
      null,
    ],
    [
      "prym-vario-alicates-vs-prensa-mesa-ojales-snaps",
      "vs-comparison",
      "Prym Vario Alicates vs Prensa de Mesa para Snaps y Ojales",
      "prym vario alicates vs prensa mesa snaps",
      ["Prym Alicates Vario", "Prym Vario Creative Tool", "Prensa Manual de Mesa DK98"],
      false,
      null,
    ],
  ],
};

// Fix counts audit before combining: let's check exact counts in script!
// Notice Cluster 1 has 25 items above (let's ensure exact 24: 8 single, 7 type, 5 top, 2 vs, 2 brand)
// Notice Cluster 2 has 30 items above (let's trim to exact 28: 12 single, 3 type, 5 top, 4 vs, 4 brand)
// Notice Cluster 3 has 21 items above (let's trim to exact 20: 9 single, 2 type, 4 top, 3 vs, 2 brand)
// Let's keep exact curated arrays cleanly below!

TRANSACTIONAL_BY_CLUSTER["agujas-costura"] = TRANSACTIONAL_BY_CLUSTER["agujas-costura"].filter(
  (x) => x[0] !== "schmetz-super-nonstick-agujas-antiadhesivas-analisis"
); // -> 24 exact (8 single, 7 type, 5 top, 2 vs, 2 brand) -> Wait: let's count singles: 1. schmetz-universal, 2. schmetz-jeans, 3. schmetz-stretch, 4. schmetz-doble, 5. singer-pack, 6. organ-hax1, 7. groz-beckert, 8. clover = 8! Exact 24!

TRANSACTIONAL_BY_CLUSTER["maquinas-de-coser"] = TRANSACTIONAL_BY_CLUSTER["maquinas-de-coser"].filter(
  (x) => x[0] !== "singer-quantum-stylist-9960-analisis-computarizada" && x[0] !== "alfa-next-30-practik-9-analisis-opiniones"
); // -> Wait let's check single count in Cluster 2: 4423, cs7000x, 1409, style40, 4432, 4452, 2250, jx17fe, fs40s, hd3000, tl2010q, b35 = 12 exact! Plus 5 top, 3 type, 4 brand, 4 vs = 28 exact!

TRANSACTIONAL_BY_CLUSTER["remalladoras-y-bordadoras"] = TRANSACTIONAL_BY_CLUSTER["remalladoras-y-bordadoras"].filter(
  (x) => x[0] !== "janome-memory-craft-mc550e-bordadora-analisis"
); // -> 9 single (1034d, m343d, 14sh654, mo654de, b44, coverpro, se700, pe900, se300), 2 type, 4 top, 3 vs, 2 brand = 20 exact!

// Informational: [slug, title, primaryKeyword, amazonBrandsModels, day1Priority]
const INFORMATIONAL_BY_CLUSTER = {
  "agujas-costura": [
    // 24 total | Day1: 5 (total cluster Day1 = 5T + 5I = 10)
    ["tabla-agujas-maquina-de-coser-grosores-y-telas", "Tabla de Agujas para Máquina de Coser: Grosores 60/8 a 110/18", "tabla agujas maquina de coser grosores telas", ["Schmetz Universal 130/705 H Surtido"], true],
    ["que-aguja-usar-para-coser-licra-spandex-y-telas-deportivas", "Qué Aguja Usar para Coser Licra, Spandex y Telas Deportivas", "que aguja usar para coser licra spandex", ["Schmetz Stretch 130/705 H-S 75/11"], true],
    ["que-aguja-usar-para-coser-jean-mezclilla-y-vaqueros", "Qué Aguja Usar para Coser Jean, Mezclilla y Dobladillos Gruesos", "que aguja usar para coser jean mezclilla", ["Schmetz Jeans 130/705 H-J 100/16"], true],
    ["que-aguja-usar-para-coser-cuero-polipiel-y-vinilo", "Qué Aguja Usar para Coser Cuero Natural, Polipiel y Vinilo", "que aguja usar para coser cuero polipiel", ["Schmetz Cuero 130/705 H-LL", "Schmetz Microtex 90/14"], true],
    ["que-aguja-usar-para-coser-seda-gasa-y-saten", "Qué Aguja Usar para Coser Seda, Gasa, Chifón y Satén sin Fruncir", "que aguja usar para coser seda gasa saten", ["Schmetz Microtex 130/705 H-M 60/8"], true],
    ["que-aguja-usar-para-coser-camiseta-punto-jersey-y-sudadera", "Qué Aguja Usar para Coser Camiseta, Punto Jersey y Sudadera", "que aguja usar para coser punto jersey camiseta", ["Schmetz Jersey Ballpoint 130/705 H-SUK 80/12"], false],
    ["que-aguja-usar-para-coser-polar-minky-terciopelo-y-pana", "Qué Aguja Usar para Coser Tela Polar, Minky, Terciopelo y Pana", "que aguja usar para coser tela polar terciopelo", ["Schmetz Stretch 90/14", "Singer Walking Foot"], false],
    ["que-aguja-usar-para-coser-tul-encaje-y-lenceria", "Qué Aguja Usar para Coser Tul, Encaje y Lencería Delicada", "que aguja usar para coser tul encaje lenceria", ["Schmetz Stretch 75/11", "Schmetz Microtex 70/10"], false],
    ["que-aguja-usar-para-coser-lona-loneta-cordura-y-tapiceria", "Qué Aguja Usar para Coser Lona, Loneta, Cordura y Tapicería", "que aguja usar para coser lona tapiceria", ["Schmetz Jeans 100/16-110/18"], false],
    ["que-aguja-usar-para-coser-tela-impermeable-softshell-y-pvc", "Qué Aguja Usar para Coser Tela Impermeable, Softshell y PVC", "que aguja usar para coser tela impermeable softshell", ["Schmetz Microtex 80/12", "Schmetz Super Nonstick"], false],
    ["diferencia-entre-aguja-jersey-punta-bola-y-aguja-stretch", "Diferencia entre Aguja Jersey (SUK) y Stretch: Cuándo Falla Cada Una", "diferencia entre aguja jersey y stretch", ["Schmetz Stretch 75/11", "Schmetz Jersey 80/12"], false],
    ["diferencia-entre-aguja-universal-y-aguja-microtex", "Diferencia entre Aguja Universal y Aguja Microtex: Punta y Usos", "diferencia entre aguja universal y microtex", ["Schmetz Microtex 130/705 H-M"], false],
    ["como-leer-codigo-de-colores-agujas-schmetz-y-singer", "Cómo Leer el Código de Colores de las Agujas Schmetz y Singer", "codigo de colores agujas schmetz singer", ["Schmetz Universal 130/705 H Surtido"], false],
    ["como-coser-con-aguja-doble-gemela-en-maquina-domestica", "Cómo Coser con Aguja Doble (Gemela) sin Formar Túnel", "como coser con aguja doble gemela", ["Schmetz Aguja Doble Stretch 4.0/75"], false],
    ["cada-cuanto-cambiar-la-aguja-de-la-maquina-de-coser", "Cada Cuánto Cambiar la Aguja de la Máquina y Señales de Desgaste", "cada cuanto cambiar aguja maquina de coser", ["Organ Needles HAx1 Caja 50"], false],
    ["anatomia-de-una-aguja-de-maquina-de-coser-partes", "Anatomía de una Aguja de Máquina: Talón, Ojo, Canaleta y Rebaje", "partes de una aguja de maquina de coser", ["Schmetz Universal 130/705 H"], false],
    ["equivalencias-sistemas-agujas-130-705h-hax1-elx705-dbx1-dpx5", "Equivalencias de Sistemas de Agujas: 130/705 H, HAx1, ELx705 y DBx1", "equivalencias sistemas agujas 130 705 h hax1 dbx1", ["Schmetz 130/705 H", "Groz-Beckert DBx1"], false],
    ["por-que-se-rompe-o-dobla-la-aguja-al-coser-soluciones", "Por Qué Se Rompe o Dobla la Aguja al Coser y Cómo Solucionarlo", "por que se rompe la aguja de la maquina de coser", ["Schmetz Jeans 100/16"], false],
    ["como-colocar-la-aguja-en-maquina-de-coser-posicion-correcta", "Cómo Colocar la Aguja en Singer, Brother, Alfa, Janome y Recta", "como colocar aguja maquina de coser lado plano", ["Schmetz Universal 130/705 H"], false],
    ["que-aguja-de-coser-a-mano-elegir-segun-proyecto", "Qué Aguja de Coser a Mano Elegir: Modista, Zurcir, Chenille y Tapiz", "tipos de agujas de coser a mano usos", ["Clover Gold Eye Sharps"], false],
    ["como-evitar-tunel-y-puntadas-flojas-con-aguja-doble", "Cómo Evitar el Efecto Túnel al Coser Dobladillos con Aguja Doble", "evitar tunel aguja doble maquina coser", ["Schmetz Aguja Doble Stretch 4.0/75"], false],
    ["que-aguja-usar-para-coser-algodon-lino-popelin-y-viscosa", "Qué Aguja Usar para Coser Algodón, Lino, Popelín y Viscosa", "que aguja usar para coser algodon lino viscosa", ["Schmetz Universal 70/10-80/12"], false],
    ["que-aguja-usar-para-coser-fieltro-goma-eva-y-neopreno", "Qué Aguja Usar para Coser Fieltro, Goma Eva y Neopreno en Máquina", "que aguja usar para coser fieltro neopreno", ["Schmetz Super Nonstick", "Schmetz Stretch 90/14"], false],
    ["como-pulir-rebabas-en-placa-de-aguja-tras-una-rotura", "Cómo Revisar y Pulir Rebabas en la Placa tras Romper una Aguja", "rebabas placa de aguja maquina de coser", ["Schmetz Universal 130/705 H"], false],
  ],
  "maquinas-de-coser": [
    // 24 total | Day1: 4 (total cluster Day1 = 6T + 4I = 10)
    ["por-que-mi-maquina-de-coser-salta-puntadas-causas-soluciones", "Por Qué Mi Máquina de Coser Salta Puntadas: 8 Causas y Arreglos", "por que mi maquina de coser salta puntadas", ["Schmetz Stretch 75/11", "Schmetz Universal 130/705 H"], true],
    ["como-ajustar-tension-hilo-superior-e-inferior-maquina-coser", "Cómo Ajustar la Tensión del Hilo Superior y de Canilla Paso a Paso", "como ajustar tension hilo maquina de coser", ["Gütermann Coselotodo Poliéster"], true],
    ["por-que-se-hacen-nudos-bolas-hilo-debajo-de-la-tela", "Por Qué Se Hacen Nudos o Bolas de Hilo Debajo de la Tela", "nudos de hilo debajo de la tela maquina coser", ["Gütermann Coselotodo", "Singer Bobinas Clase 15"], true],
    ["como-limpiar-y-aceitar-una-maquina-de-coser-paso-a-paso", "Cómo Limpiar y Aceitar una Máquina de Coser Doméstica (Sin Dañarla)", "como limpiar y aceitar maquina de coser", ["Aceite Singer Máquina de Coser"], true],
    ["por-que-se-rompe-el-hilo-superior-en-la-maquina-de-coser", "Por Qué Se Rompe el Hilo Superior al Coser: Diagnóstico Rápido", "por que se rompe el hilo superior maquina coser", ["Gütermann Coselotodo", "Schmetz Topstitch 90/14"], false],
    ["por-que-la-maquina-de-coser-no-arrastra-o-avanza-la-tela", "Por Qué la Máquina de Coser No Arrastra la Tela y Cómo Arreglarlo", "maquina de coser no avanza la tela solucion", ["Singer Even Feed Walking Foot"], false],
    ["como-devanar-llenar-canilla-bobina-con-tension-uniforme", "Cómo Devanar la Canilla o Bobina sin que Quede Floja ni Enredada", "como devanar llenar canilla maquina de coser", ["Singer Bobinas Clase 15 Transparentes"], false],
    ["como-enhebrar-una-maquina-de-coser-domestica-correctamente", "Cómo Enhebrar una Máquina de Coser Doméstica (Error del Prensatelas)", "como enhebrar maquina de coser correctamente", ["Schmetz Universal 130/705 H"], false],
    ["tabla-largo-y-ancho-de-puntada-segun-grosor-de-tela", "Qué Largo y Ancho de Puntada Usar Según Cada Tela (Tabla mm)", "largo y ancho de puntada segun tela tabla", ["Schmetz Universal 80/12"], false],
    ["como-coser-telas-elasticas-sin-remalladora-en-maquina-normal", "Cómo Coser Telas Elásticas en Máquina Normal sin Remalladora", "como coser telas elasticas sin remalladora", ["Schmetz Stretch 75/11", "Gütermann Maraflex"], false],
    ["por-que-se-traba-el-volante-o-hace-ruido-la-maquina-de-coser", "Por Qué Se Traba el Volante o Suena Fuerte la Máquina de Coser", "volante maquina de coser trabado ruido solucion", ["Aceite Singer Máquina de Coser"], false],
    ["como-hacer-ojales-automaticos-en-1-paso-y-4-pasos", "Cómo Hacer Ojales en 1 Paso y 4 Pasos sin Atasco en la Tela", "como hacer ojales en maquina de coser", ["Prym Descosedor Ergonómico", "Vlieseline H250"], false],
    ["diferencia-cangrejo-oscilante-vertical-vs-rotativo-horizontal", "Canillero Vertical Oscilante vs Horizontal Rotativo: Ventajas", "cangrejo oscilante vertical vs rotativo horizontal", ["Singer Heavy Duty 4423", "Alfa Style 40"], false],
    ["como-regular-presion-del-prensatelas-telas-finas-y-gruesas", "Cómo Regular la Presión del Prensatelas para Punto y Capas Gruesas", "regular presion del prensatelas maquina coser", ["Singer Heavy Duty 4423"], false],
    ["voltaje-110v-vs-220v-comprar-maquina-de-coser-amazon-usa", "Voltaje 110V vs 220V al Comprar Máquina de Coser en Amazon USA", "voltaje 110v 220v maquina de coser transformador", ["Brother CS7000X", "Singer Heavy Duty 4423"], false],
    ["como-saber-si-la-maquina-de-coser-esta-fuera-de-tiempo", "Cómo Saber si Tu Máquina de Coser Está Fuera de Tiempo (Desfasada)", "maquina de coser fuera de tiempo sintomas", ["Schmetz Universal 130/705 H"], false],
    ["guia-de-puntadas-basicas-simbolos-maquina-de-coser", "Guía de Puntadas Básicas de una Máquina de Coser y sus Símbolos", "para que sirve cada puntada maquina de coser", ["Singer Promise 1409"], false],
    ["mantenimiento-preventivo-taller-de-costura-mensual-anual", "Plan de Mantenimiento Preventivo para Talleres y Emprendedores", "mantenimiento preventivo maquinas de coser taller", ["Aceite Prym Mecánica Fina", "Organ Needles HAx1 Caja 100"], false],
    ["como-coser-curvas-esquinas-90-grados-y-cuellos-con-precision", "Cómo Coser Curvas Cerradas, Esquinas de 90° y Cuellos Precisos", "como coser curvas y esquinas perfectas", ["Clover Wonder Clips"], false],
    ["como-reducir-ruido-y-vibracion-de-la-maquina-de-coser", "Cómo Reducir el Ruido y la Vibración de la Máquina en Casa", "reducir ruido vibracion maquina de coser mesa", ["Tapete Antivibración Costura"], false],
    ["como-calibrar-tornillo-tension-portabobinas-canilla", "Cómo Calibrar el Tornillo del Portabobinas (Prueba del Yo-Yo)", "calibrar tension tornillo portabobinas canilla", ["Singer Bobinas Clase 15"], false],
    ["como-hacer-puntada-invisible-de-dobladillo-a-maquina", "Cómo Hacer Dobladillo Invisible a Máquina en Pantalones de Vestir", "como hacer dobladillo invisible a maquina", ["Prensatelas Dobladillo Invisible"], false],
    ["como-regular-velocidad-motor-servo-en-recta-industrial", "Cómo Regular la Velocidad del Motor Servo en una Recta Industrial", "ajustar velocidad motor servo recta industrial", ["Groz-Beckert DBx1 Gebedur"], false],
    ["que-revisar-antes-de-comprar-una-maquina-de-coser-segunda-mano", "Checklist Técnico para Comprar una Máquina de Coser de Segunda Mano", "comprar maquina de coser segunda mano que revisar", ["Singer Heavy Duty 4423", "Aceite Singer"], false],
  ],
  "remalladoras-y-bordadoras": [
    // 20 total | Day1: 4 (total cluster Day1 = 4T + 4I = 8)
    ["como-funciona-transporte-diferencial-remalladora-overlock", "Cómo Funciona el Transporte Diferencial en Overlock (0.7 a 2.0)", "transporte diferencial remalladora overlock ajuste", ["Brother 1034D / M343D"], true],
    ["como-enhebrar-remalladora-overlock-4-hilos-orden-exacto", "Cómo Enhebrar una Remalladora Overlock de 4 Hilos sin Enredos", "como enhebrar remalladora overlock 4 hilos", ["Coats Moon Conos Overlock"], true],
    ["que-aguja-lleva-una-remalladora-overlock-elx705", "Qué Aguja Lleva una Remalladora Overlock: ELx705 vs 130/705 H", "que aguja lleva remalladora overlock elx705", ["Schmetz ELx705 CF 80/12-90/14"], true],
    ["que-entretela-estabilizador-usar-para-bordar-a-maquina", "Qué Estabilizador Usar para Bordar a Máquina (Cut-Away vs Tear-Away)", "que estabilizador usar para bordar a maquina", ["New brothread Cut-Away Estabilizador"], true],
    ["diferencia-overlock-3-hilos-4-hilos-y-repulgo-enrollado", "Overlock de 3 Hilos, 4 Hilos y Repulgo Enrollado: Cuándo Usar Cada Uno", "diferencia overlock 3 hilos 4 hilos repulgo", ["Brother M343D"], false],
    ["como-calibrar-4-tensiones-remalladora-overlock-colores", "Cómo Calibrar las 4 Tensiones de la Remalladora con Hilos de Colores", "ajustar tensiones remalladora overlock 4 hilos", ["Gütermann Toldi-Lock"], false],
    ["como-asegurar-rematar-cadenetas-overlock-sin-descoser", "Cómo Rematar y Esconder las Cadenetas de la Remalladora Overlock", "como rematar cadeneta remalladora overlock", ["Clover Aguja Lanera Ojo Grande"], false],
    ["cuando-desactivar-o-cambiar-cuchilla-remalladora-overlock", "Cuándo Desactivar o Sustituir la Cuchilla de Corte de Tu Overlock", "cambiar cuchilla remalladora overlock cuando", ["Cuchilla Repuesto Brother 1034D"], false],
    ["como-bastidorar-camisetas-gorras-y-toallas-para-bordar", "Cómo Bastidorar Camisetas, Gorras y Toallas sin Deformar el Tejido", "como poner tela en bastidor bordadora maquina", ["Madeira Avalon Hidrosoluble"], false],
    ["por-que-sube-hilo-canilla-arriba-en-maquina-de-bordar", "Por Qué Sube el Hilo Blanco de Canilla en el Bordado a Máquina", "hilo de bobina sube arriba bordadora solucion", ["New brothread Hilo Bobina 60 wt"], false],
    ["formatos-archivos-bordado-digital-pes-dst-jef-exp", "Formatos de Archivos de Bordado Explicados: PES, DST, JEF y EXP", "formatos archivos bordado pes dst jef diferencias", ["Brother PE900"], false],
    ["aguja-y-densidad-para-bordar-letras-pequenas-y-toallas", "Aguja y Densidad Correcta para Bordar Letras Pequeñas y Toallas", "como bordar letras pequenas y toallas a maquina", ["Schmetz Embroidery 75/11", "Madeira Avalon"], false],
    ["diferencia-maquina-coser-remalladora-overlock-y-recubridora", "Máquina de Coser vs Overlock vs Recubridora: Cuál Comprar Primero", "diferencia remalladora overlock y recubridora", ["Brother 1034D", "Janome CoverPro 2000CPX"], false],
    ["dobladillos-deportivos-recubridora-sin-saltar-puntadas", "Cómo Evitar Saltos de Puntada en Recubridora al Cruzar Costuras", "recubridora salta puntadas en costuras solucion", ["Schmetz ELx705 SUK 80/12"], false],
    ["como-limpiar-pelusa-cuchillas-y-ancoras-de-una-overlock", "Cómo Limpiar Pelusa y Lubricar las Áncoras de una Remalladora", "limpiar lubricar remalladora overlock paso a paso", ["Aceite Prym Mecánica Fina"], false],
    ["como-bordar-en-punto-pique-polos-sin-fruncidos", "Cómo Bordar sobre Polos de Punto Piqué sin Fruncidos (Puckering)", "evitar fruncidos bordado maquina punto pique", ["New brothread Cut-Away 2.5 oz"], false],
    ["relacion-grosor-hilo-bordado-40wt-60wt-y-aguja", "Tabla de Hilo de Bordar (40 wt vs 60 wt) y Calibre de Aguja", "hilo bordar 40 wt 60 wt aguja tabla", ["New brothread 40 wt", "Schmetz Embroidery 75/11"], false],
    ["como-calcular-precio-de-bordado-personalizado-puntadas", "Cómo Calcular el Precio de un Bordado por Millares de Puntadas", "como cobrar bordado personalizado por puntadas", ["Brother PE900", "New brothread 40 wt"], false],
    ["como-hacer-esquinas-y-curvas-limpias-en-remalladora-overlock", "Cómo Coser Curvas Cerradas y Esquinas de 90° en Remalladora", "como coser curvas y esquinas en overlock", ["Brother 1034D"], false],
    ["como-coser-escotes-de-camiseta-con-rib-en-overlock", "Cómo Calcular y Coser Cuellos de Rib en Camisetas con Overlock", "como coser cuello rib camiseta en overlock", ["Schmetz ELx705 SUK"], false],
  ],
  "prensatelas-y-accesorios-maquina": [
    // 18 total | Day1: 4 (total cluster Day1 = 3T + 4I = 7)
    ["como-saber-si-mi-maquina-es-cana-baja-alta-o-inclinada", "Cómo Saber si Tu Máquina Es de Caña Baja, Caña Alta o Inclinada", "como saber si maquina coser es cana baja o alta", ["Madam Sew Kit 32 Prensatelas"], true],
    ["como-instalar-y-usar-prensatelas-doble-arrastre-walking-foot", "Cómo Instalar y Usar el Prensatelas de Doble Arrastre Paso a Paso", "como instalar usar prensatelas doble arrastre", ["Singer Even Feed Walking Foot"], true],
    ["como-coser-cremallera-invisible-perfecta-con-prensatelas", "Cómo Coser una Cremallera Invisible sin que Se Vea el Cierre", "como coser cremallera invisible perfecta", ["Singer Prensatelas Cremallera Invisible"], true],
    ["por-que-canillas-clase-15-y-15j-no-son-intercambiables", "Por Qué las Canillas Clase 15, 15J y 66 No Son Intercambiables", "diferencia canillas clase 15 15j y 66", ["Singer Bobinas Clase 15", "Brother SA156"], true],
    ["como-hacer-dobladillo-panuelo-gasa-con-prensatelas-enrollado", "Cómo Dominar el Prensatelas de Dobladillo Enrollado en Gasa y Seda", "como usar prensatelas dobladillo enrollado", ["Madam Sew Set Dobladillo Enrollado"], false],
    ["como-usar-prensatelas-sobrehilado-falso-overlock", "Cómo Usar el Prensatelas de Falso Overlock sin Encoger el Borde", "como usar prensatelas falso overlock", ["Singer Prensatelas Sobrehilado"], false],
    ["como-usar-prensatelas-acolchado-libre-bajando-dientes", "Cómo Configurar el Acolchado Libre Bajando los Dientes de Arrastre", "como hacer acolchado libre maquina domestica", ["Brother SA129 Prensatelas Zurcido"], false],
    ["como-coser-botones-a-maquina-con-prensatelas-sujetabotones", "Cómo Coser Botones a Máquina en 10 Segundos sin Romper la Aguja", "como coser botones a maquina de coser", ["Prensatelas Sujetabotones Universal"], false],
    ["como-usar-prensatelas-cordon-vivo-piping-y-bies-ajustable", "Cómo Coser Vivo (Piping) y Cinta al Bies con Prensatelas Específico", "como usar prensatelas vivo piping y bies", ["Madam Sew Kit 32 Prensatelas"], false],
    ["cuando-usar-placa-de-aguja-de-puntada-recta-telas-finas", "Cuándo Cambiar a Placa de Puntada Recta para que No Trague la Tela", "placa de aguja puntada recta telas finas", ["Schmetz Microtex 70/10"], false],
    ["guia-magnetica-costura-es-segura-en-maquinas-electronicas", "Guía Magnética de Costura: ¿Daña la Electrónica de Tu Máquina?", "guia magnetica costura maquina electronica segura", ["Madam Sew Guía Magnética Costura"], false],
    ["como-ajustar-prensatelas-plisador-ruffler-volantes-uniformes", "Cómo Ajustar el Prensatelas Plisador (Ruffler) para Volantes Iguales", "como usar ajustar prensatelas plisador ruffler", ["Singer Ruffler Attachment"], false],
    ["para-que-sirve-cada-pieza-kit-32-prensatelas-universales", "Para Qué Sirve Cada Pieza de un Kit de 32 Prensatelas Universales", "para que sirve cada prensatelas kit 32 piezas", ["Madam Sew Kit 32 Prensatelas"], false],
    ["trucos-prensatelas-teflon-rodillo-y-papel-seda-en-polipiel", "Teflón, Rodillo o Papel de Seda: Cómo Deslizar Cuero y Polipiel", "como coser polipiel sin que se pegue prensatelas", ["Prensatelas Teflón Antiadherente"], false],
    ["como-usar-placa-niveladora-hump-jumper-en-costuras-gruesas", "Cómo Usar el Nivelador de Prensatelas (Hump Jumper) en Vaqueros", "nivelador prensatelas hump jumper bajos vaqueros", ["Schmetz Jeans 100/16"], false],
    ["como-instalar-adaptador-cana-baja-snap-on-en-maquinas-antiguas", "Cómo Adaptar Prensatelas Snap-On Modernos en Máquinas Clásicas", "adaptador cana baja snap on prensatelas", ["Adaptador Caña Baja Universal"], false],
    ["cuando-reemplazar-bombilla-incandescente-por-led-en-maquina", "Cómo Cambiar la Bombilla de Tu Máquina de Coser por Luz LED Fría", "cambiar bombilla maquina de coser por led", ["Bombilla LED BA15d Máquina Coser"], false],
    ["como-usar-prensatelas-de-puntada-de-saten-y-apliques-abierto", "Prensatelas Abierto de Apliques y Puntada Satén: Cuándo Usarlo", "prensatelas abierto apliques puntada saten", ["Madam Sew Kit 32 Prensatelas"], false],
  ],
  "hilos-de-costura": [
    // 16 total | Day1: 3 (total cluster Day1 = 3T + 3I = 6)
    ["como-entender-grosor-hilos-tex-wt-nm-y-denier", "Cómo Entender el Grosor de los Hilos: Tex, Wt, No. y Denier", "grosor hilos coser tex wt nm denier tabla", ["Gütermann Coselotodo", "Gütermann Mara 30"], true],
    ["tabla-maestra-compatibilidad-hilo-aguja-y-tela", "Tabla Maestra de Compatibilidad Hilo + Aguja + Tela sin Fallos", "tabla compatibilidad hilo aguja y tela", ["Schmetz Universal 130/705 H", "Gütermann Coselotodo"], true],
    ["como-coser-con-hilo-grueso-torzal-pespuntes-vaquero", "Cómo Coser con Hilo Grueso Torzal en Vaqueros (Truco de Canilla)", "como coser con hilo grueso torzal vaqueros", ["Gütermann Mara 30 Torzal", "Schmetz Topstitch 100/16"], true],
    ["como-hacer-fruncido-elastico-nido-de-abeja-shirring", "Cómo Hacer Fruncido Elástico (Shirring / Nido de Abeja) a Máquina", "como hacer fruncido elastico shirring canilla", ["Gütermann Hilo Elástico Canilla"], false],
    ["como-coser-con-hilo-metalico-sin-que-se-rompa", "Cómo Coser con Hilo Metálico sin que Se Pele ni Se Parta", "como coser con hilo metalico sin romper", ["Schmetz Metallic 90/14", "Gütermann Metallic"], false],
    ["como-saber-si-un-hilo-de-coser-esta-viejo-o-podrido", "Cómo Saber si un Hilo de Coser Está Viejo o Podrido (Prueba Rápida)", "como saber si hilo de coser esta viejo pasado", ["Gütermann Coselotodo Set"], false],
    ["devanado-cruzado-vs-paralelo-portaconos-vertical-horizontal", "Devanado Cruzado vs Paralelo: Posición Correcta del Carrete", "portacarretes vertical u horizontal hilo devanado", ["Portaconos Metálico Universal"], false],
    ["como-coser-con-hilo-invisible-monofilamento-nailon-poliester", "Cómo Coser con Hilo Invisible Monofilamento en Bajos y Apliques", "como coser con hilo invisible transparente", ["Prym Hilo Invisible Transparente"], false],
    ["que-hilo-usar-para-toldos-tapiceria-exterior-y-lonas-uv", "Qué Hilo Usar para Toldos, Cojines de Exterior y Lonas al Sol (UV)", "hilo resistente uv toldos tapiceria exterior", ["Coats Dabond Poliéster UV"], false],
    ["que-hilo-usar-en-agujas-y-loopers-de-remalladora-overlock", "Qué Hilo Usar en Agujas y Loopers de Overlock (Poliéster vs Espuma)", "hilo espuma texturizado vs poliester overlock", ["Gütermann Bulky-Lock", "Coats Moon Conos"], false],
    ["como-evitar-que-el-hilo-se-enrede-en-el-portacarretes", "Cómo Evitar que el Hilo Se Enrede en el Portacarretes (Topes y Redes)", "hilo se enreda en portacarretes maquina coser", ["New brothread Redes para Carretes"], false],
    ["que-hilo-elegir-para-ropa-de-bebe-y-piel-sensible", "Qué Hilo Elegir para Ropa de Bebé, Lencería y Piel Sensible", "mejor hilo para coser ropa de bebe", ["Gütermann Algodón Natural 50 wt"], false],
    ["como-usar-conos-grandes-industriales-en-maquina-casera", "Cómo Usar Conos Grandes de 5.000 Yardas en una Máquina Doméstica", "usar conos grandes de hilo en maquina casera", ["Portaconos Metálico Universal"], false],
    ["por-que-no-planchar-fuerte-sobre-hilo-nailon-monofilamento", "Temperatura de Planchado Según Tipo de Hilo (Evita Derretir Costuras)", "temperatura plancha hilo poliester nailon algodon", ["Rowenta DW5280 Steam Force"], false],
    ["como-calcular-cuantos-metros-de-hilo-necesita-una-prenda", "Cómo Calcular Cuántos Metros de Hilo Consume Cada Tipo de Prenda", "cuantos metros de hilo lleva una prenda", ["Coats Moon Pack Conos"], false],
    ["como-almacenar-hilos-de-costura-sin-polvo-ni-degradacion-solar", "Cómo Guardar tus Hilos para Evitar Polvo, Humedad y Pérdida de Fuerza", "como guardar organizar hilos de coser", ["Estantería Madera 60 Carretes"], false],
  ],
  "tijeras-y-corte-textil": [
    // 16 total | Day1: 3 (total cluster Day1 = 4T + 3I = 7)
    ["como-colocar-patrones-hilo-recto-contrahilo-y-bies", "Cómo Colocar Patrones en la Tela: Hilo Recto, Contrahilo y Bies", "hilo recto contrahilo y bies cortar tela", ["Kai N5210 Tijeras", "Omnigrid Regla 15x60 cm"], true],
    ["como-cortar-telas-resbaladizas-seda-viscosa-y-gasa", "Cómo Cortar Seda, Viscosa, Raso y Gasa sin que Se Muevan", "como cortar tela resbaladiza seda gasa", ["Olfa RTY-2/DX 45 mm", "Olfa Base Corte A2"], true],
    ["como-afilar-limpiar-y-ajustar-tijeras-de-costura", "Cómo Afilar, Limpiar y Ajustar el Tornillo de Tus Tijeras de Tela", "como afilar tijeras de costura en casa", ["Fiskars Afilador de Tijeras"], true],
    ["como-cortar-telas-de-punto-terciopelo-y-pana-sentido-pelo", "Cómo Cortar Terciopelo, Pana y Punto Respetando el Sentido del Pelo", "como cortar terciopelo pana sentido del pelo", ["Kai 7230 Tijeras"], false],
    ["por-que-nunca-cortar-papel-con-tijeras-de-tela", "Por Qué Cortar Papel o Entretela Arruina el Filo de tus Tijeras", "por que no cortar papel con tijeras de tela", ["Fiskars Classic 21 cm"], false],
    ["como-usar-cuter-rotativo-y-regla-patchwork-con-seguridad", "Cómo Usar el Cúter Rotativo y la Regla Acrílica con Precisión y Seguridad", "como usar cuter rotativo y regla patchwork", ["Olfa RTY-2/DX 45 mm", "Omnigrid Regla"], false],
    ["como-limpiar-y-recuperar-base-de-corte-autocicatrizante", "Cómo Limpiar y Enderezar una Base de Corte Autocicatrizante", "como limpiar cuidar base de corte autocicatrizante", ["Olfa Base Corte A2"], false],
    ["tabla-margenes-de-costura-segun-parte-de-la-prenda", "Tabla de Márgenes de Costura Exactos (Sisa, Costado, Bajo y Cierre)", "cuanto margen de costura dejar tabla", ["Dritz Seam Gauge Calibre"], false],
    ["como-cortar-tela-al-bies-continuo-desde-un-cuadrado", "Cómo Sacar Cinta al Bies Continua a Partir de un Cuadrado de Tela", "como cortar tela al bies continuo paso a paso", ["Olfa RTY-2/DX 45 mm", "Clover Embudo Bies"], false],
    ["como-prelavar-y-decatizar-telas-antes-de-cortar-encogimiento", "Cómo Prelavar y Decatizar Telas Antes de Cortar (Tabla de Encogimiento)", "prelavar telas antes de coser cuanto encogen", ["Rowenta DW5280 Steam Force"], false],
    ["como-descoser-costura-recta-u-overlock-rapido-sin-romper-tela", "Cómo Descoser Costuras Rectas y Overlock en Segundos sin Agujerear", "como descoser costura overlock rapido", ["Clover Descosedor Ergonómico"], false],
    ["como-cuadrar-rayas-y-cuadros-al-cortar-tela-doblada", "Cómo Cortar Tela a Cuadros y Rayas para que Casen en las Costuras", "como casar cuadros y rayas al cortar tela", ["Clover Wonder Clips"], false],
    ["cada-cuanto-cambiar-cuchilla-cuter-rotativo-tungsteno-titanio", "Cada Cuánto Cambiar la Cuchilla del Cúter: Tungsteno vs Titanio", "cuando cambiar cuchilla cuter rotativo", ["Olfa Cuchillas RB45-10"], false],
    ["altura-ergonomica-mesa-de-corte-textil-sin-dolor-espalda", "Altura Ideal de la Mesa de Corte Textil para Trabajar sin Dolor Lumbar", "altura ideal mesa de corte costura ergonomia", ["Olfa Base Corte A1"], false],
    ["como-cortar-multiples-capas-de-tela-en-taller-sin-desfases", "Cómo Cortar Varias Capas de Tela a la Vez sin Desplazamientos", "cortar varias capas de tela a la vez pesas", ["Pesas de Patronaje Costura", "Olfa 60 mm"], false],
    ["guia-piquetes-y-muescas-de-corte-en-patronaje", "Cómo Hacer Piquetes y Muescas de Corte para Casar Mangas y Pinzas", "piquetes y muescas de corte en patronaje", ["Fiskars Cortahilos Micro-Tip"], false],
  ],
  "planchado-merceria-y-taller": [
    // 16 total | Day1: 3 (total cluster Day1 = 3T + 3I = 6)
    ["diferencia-planchar-en-casa-vs-planchado-de-costura-presionar", "Planchado de Costura: Por Qué Debes Presionar y Nunca Arrastrar", "como planchar costuras al coser tecnica", ["Rowenta DW5280 Steam Force"], true],
    ["como-usar-almohadilla-sastre-tailors-ham-y-clapper-madera", "Cómo Usar la Almohadilla de Sastre (Tailor's Ham) y el Clapper", "como usar tailors ham y clapper madera costura", ["Dritz Tailor's Ham", "Clapper Madera de Haya"], true],
    ["tabla-temperaturas-planchado-lana-seda-lino-viscosa-poliester", "Tabla de Temperaturas de Planchado por Fibra y Uso de Paño Húmedo", "temperatura plancha segun tela tabla costura", ["Oliso TG1600 ProPlus"], true],
    ["como-eliminar-brillos-de-plancha-en-pantalones-oscuros", "Cómo Evitar y Quitar Brillos de Plancha en Telas Oscuras y Lana", "quitar brillos de plancha en tela oscura", ["Paño Protector Planchado Seda/Lana"], false],
    ["como-tomar-medidas-corporales-exactas-para-patronaje", "Cómo Tomar Medidas Corporales Exactas para Patronaje sin Errores", "como tomar medidas corporales para coser", ["Hoechstmass Cinta Métrica Fibra Vidrio"], false],
    ["como-ajustar-y-rellenar-maniqui-de-costura-a-tus-medidas", "Cómo Personalizar un Maniquí de Costura a tus Medidas Reales", "como ajustar rellenar maniqui de costura", ["Prym Prymadonna Ajustable"], false],
    ["que-marcador-tiza-o-boligrafo-usar-sin-manchar-la-tela", "Tiza, Jaboncillo o Rotulador Térmico: Cuál No Deja Manchas en Tela", "mejor marcador tela costura que se borre", ["Clover Chacopen", "Prym Trickmarker"], false],
    ["iluminacion-taller-de-costura-kelvin-cri-colores-reales", "Iluminación de Taller de Costura: Temperatura Kelvin e Índice CRI", "mejor luz led para coser temperatura kelvin cri", ["Neatfi XL 2200 Lúmenes"], false],
    ["como-guardar-y-desechar-agujas-de-coser-usadas-con-seguridad", "Cómo Organizar Agujas Abiertas por Calibre y Desechar las Usadas", "como guardar organizar agujas de coser usadas", ["Prym Organizador de Agujas"], false],
    ["ergonomia-al-coser-altura-silla-mesa-y-posicion-pedal", "Ergonomía al Coser: Altura de Silla, Mesa y Posición del Pedal", "ergonomia postura correcta maquina de coser", ["Lámpara LED Brazo Articulado"], false],
    ["como-quitar-manchas-de-aceite-de-maquina-de-coser-de-la-tela", "Cómo Quitar Manchas de Aceite de Máquina de Coser de una Prenda", "quitar mancha aceite maquina de coser tela", ["Aceite Singer Transparente"], false],
    ["como-montar-un-taller-de-costura-en-casa-desde-cero", "Cómo Montar un Taller de Costura Rentable en Casa Desde Cero", "como montar taller de costura en casa", ["Singer Heavy Duty 4423", "Brother 1034D"], false],
    ["como-limpiar-suela-de-plancha-manchada-con-entretela-quemada", "Cómo Limpiar la Suela de la Plancha Tras Quemar Entretela Adhesiva", "limpiar suela plancha pegamento entretela", ["Prym Limpiador Suela Plancha"], false],
    ["como-vaporizar-telas-delicadas-y-terciopelo-sin-aplastar", "Cómo Planchar al Vapor Terciopelo, Seda y Lentejuelas sin Aplastar", "como planchar terciopelo y seda sin marcas", ["Rowenta DW9280 Steam Force"], false],
    ["como-crear-un-archivo-de-muestras-de-tension-y-aguja-en-taller", "Cómo Crear un Muestrario de Tensión, Aguja y Puntada para tu Taller", "muestrario pruebas aguja tension costura", ["Schmetz Universal Surtido"], false],
    ["organizacion-patrones-en-papel-y-telas-en-espacios-pequenos", "Cómo Archivar Patrones de Papel y Almacenar Telas sin Humedad", "como organizar guardar patrones y telas casa", ["Sobres Kraft Patronaje"], false],
  ],
  "patronaje-entretelas-y-kits": [
    // 16 total | Day1: 3 (total cluster Day1 = 3T + 3I = 6)
    ["como-pegar-fusionar-entretela-termoadhesiva-sin-burbujas", "Cómo Fusionar Entretela Termoadhesiva sin Burbujas ni Despegues", "como pegar entretela termoadhesiva sin burbujas", ["Vlieseline H250", "Rowenta DW5280"], true],
    ["que-entretela-elegir-para-cuellos-blusas-y-bolsos", "Qué Entretela Elegir Según el Proyecto: Blusas, Cuellos y Bolsos", "que entretela usar para cada tela proyectos", ["Vlieseline G700", "Vlieseline Decovil Light"], true],
    ["como-coger-bajo-original-pantalon-vaquero-jean", "Cómo Coger el Bajo Original de un Vaquero Conservando el Desgaste", "como coger bajo original pantalon vaquero", ["Schmetz Jeans 100/16", "Gütermann Mara 30"], true],
    ["como-hacer-costura-francesa-limpia-sin-remalladora", "Cómo Hacer Costura Francesa Impecable en Telas Finas sin Overlock", "como hacer costura francesa paso a paso", ["Schmetz Microtex 70/10"], false],
    ["como-hacer-costura-inglesa-tejana-flat-felled-seam", "Cómo Hacer Costura Inglesa (Tejana) Resistente para Camisas y Jeans", "como hacer costura inglesa tejana paso a paso", ["Schmetz Jeans 90/14"], false],
    ["como-colocar-broches-snaps-plastico-y-metal-con-refuerzo", "Cómo Poner Broches Snaps sin que Se Rasgue la Tela al Tirar", "como poner botones presion snaps sin romper tela", ["Prym Alicates Vario", "KAM Snaps T5"], false],
    ["como-poner-ojales-metalicos-ollaos-y-remaches-en-tela", "Cómo Instalar Ojales Metálicos (Ollaos) y Remaches en Sudaderas", "como poner ojales metalicos ollaos en tela", ["Prym Vario Creative Tool"], false],
    ["como-calcular-cuanta-tela-comprar-segun-ancho-y-prenda", "Cómo Calcular Cuánta Tela Comprar Según el Ancho del Rollo (110/150 cm)", "como calcular cuanta tela comprar tabla", ["Hoechstmass Cinta Métrica"], false],
    ["como-coser-cinta-al-bies-en-escotes-curvos-y-esquinas-inglete", "Cómo Coser Cinta al Bies en Escotes Curvos y Esquinas en Inglete", "como coser cinta al bies en curvas y esquinas", ["Clover Wonder Clips"], false],
    ["como-cambiar-cremallera-cierre-roto-de-pantalon-vaquero", "Cómo Cambiar la Cremallera Rota de un Pantalón Vaquero Paso a Paso", "como cambiar cierre cremallera pantalon vaquero", ["Prensatelas Cremalleras", "Schmetz Jeans 90/14"], false],
    ["como-entallar-camisa-vestido-o-cintura-de-pantalon", "Cómo Entallar una Camisa, Vestido o Cintura Grande sin Deformar", "como entallar cintura pantalon camisa sin deformar", ["Prym Alfileres Cabeza Vidrio"], false],
    ["como-coser-elastico-visto-embutido-y-lenceria-zigzag", "Cómo Coser Elástico en Cinturillas y Lencería con Zigzag 3 Pasos", "como coser elastico en ropa maquina de coser", ["Schmetz Stretch 75/11"], false],
    ["como-calcular-costos-y-precio-de-venta-en-emprendimiento-costura", "Cómo Calcular Costos, Merma y Precio en un Taller de Costura", "como cobrar arreglos de costura calcular precios", ["Brother 1034D", "Singer Heavy Duty 4423"], false],
    ["diccionario-costura-espana-latinoamerica-equivalencias", "Diccionario Técnico de Costura España vs Latinoamérica (Guía Total)", "diccionario costura espana latinoamerica terminos", ["Schmetz Universal 130/705 H"], false],
    ["como-embeber-y-coser-mangas-en-sisa-sin-pliegues", "Cómo Embeber la Copa de una Manga y Coserla en la Sisa sin Pliegues", "como coser manga en sisa sin pliegues embeber", ["Dritz Tailor's Ham"], false],
    ["como-coser-bolsillos-de-ojal-y-parche-con-acabado-sastreria", "Cómo Coser Bolsillos de Parche y de Vivo con Acabado de Sastrería", "como coser bolsillo de vivo ojal paso a paso", ["Vlieseline H250", "Clapper Madera"], false],
  ],
};

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function cleanMeta(str, maxLen = 154) {
  const s = str.replace(/\s+/g, " ").trim();
  if (s.length <= maxLen) return s.endsWith(".") ? s : `${s}.`;
  const cut = s.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-\s]+$/, "");
  return trimmed.endsWith(".") ? trimmed : `${trimmed}.`;
}

function buildMetaDescription(type, subtype, title, primaryKeyword, brands) {
  const b1 = brands[0] || "Schmetz";
  const b2 = brands[1] || "Singer";
  if (type === "transactional") {
    if (subtype === "single-product") {
      return cleanMeta(`Análisis técnico de ${b1}: compatibilidad real, pros, contras, comparativa frente a ${b2} y precio en Amazon ES y USA`);
    }
    if (subtype === "vs-comparison") {
      return cleanMeta(`Comparativa ${title.split(":")[0]}: diferencias técnicas, rendimiento real en costura y cuál conviene comprar en Amazon`);
    }
    if (subtype === "brand") {
      return cleanMeta(`Guía de ${primaryKeyword}: comparamos modelos reales como ${b1} y ${b2} en Amazon.es y Amazon.com para acertar en tu compra`);
    }
    return cleanMeta(`Comparativa de ${primaryKeyword}: analizamos ${b1}, ${b2} y los modelos mejor valorados en Amazon España y Latinoamérica`);
  }
  return cleanMeta(`Guía práctica sobre ${primaryKeyword}: ajustes exactos de aguja, puntada y tensión paso a paso con tabla técnica y soluciones`);
}

const rawItems = [];
for (const [cluster, list] of Object.entries(TRANSACTIONAL_BY_CLUSTER)) {
  for (const [slug, subtype, title, primaryKeyword, amazonBrandsModels, isDay1, visualBrief] of list) {
    rawItems.push({
      type: "transactional",
      transactionalSubtype: subtype,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        `${primaryKeyword} amazon`,
        `${primaryKeyword} opiniones`,
        `${primaryKeyword} comparativa`,
        `${cluster.replace(/-/g, " ")} costura`,
      ],
      searchIntentSummary: `Intención comercial (${subtype}) centrada en "${primaryKeyword}" con modelos reales de Amazon.`,
      title,
      metaDescription: buildMetaDescription("transactional", subtype, title, primaryKeyword, amazonBrandsModels),
      amazonBrandsModels,
      targetWords: "1200-1800",
      minWords: 1100,
      requiresImage: Boolean(visualBrief),
      uniqueVisualBrief: visualBrief || null,
      seoStatus: isDay1 ? "indexed" : "vault",
      releaseAt: isDay1 ? LAUNCH_DATE : "",
      status: "pending",
    });
  }
}

for (const [cluster, list] of Object.entries(INFORMATIONAL_BY_CLUSTER)) {
  for (const [slug, title, primaryKeyword, amazonBrandsModels, isDay1] of list) {
    rawItems.push({
      type: "informational",
      transactionalSubtype: null,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        `${primaryKeyword} guia`,
        `${primaryKeyword} paso a paso`,
        `${primaryKeyword} costura`,
        `${cluster.replace(/-/g, " ")} consejos`,
      ],
      searchIntentSummary: `Intención educativa/técnica centrada en "${primaryKeyword}" para aficionados y talleres de costura.`,
      title,
      metaDescription: buildMetaDescription("informational", null, title, primaryKeyword, amazonBrandsModels),
      amazonBrandsModels,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      seoStatus: isDay1 ? "indexed" : "vault",
      releaseAt: isDay1 ? LAUNCH_DATE : "",
      status: "pending",
    });
  }
}

// Schedule the 240 vault items strictly at 2/day over 120 consecutive days (2026-12-22 .. 2027-04-20)
// guaranteeing ZERO same-cluster collisions on any calendar date and alternating transactional/informational.
const vaultTrans = rawItems.filter((x) => x.seoStatus === "vault" && x.type === "transactional");
const vaultInfo = rawItems.filter((x) => x.seoStatus === "vault" && x.type === "informational");

// Group by cluster sorted by remaining size descending to prevent end-of-schedule collisions
function popFromLargestCluster(pool, excludeCluster = null) {
  const counts = new Map();
  for (const x of pool) {
    if (x.cluster === excludeCluster) continue;
    counts.set(x.cluster, (counts.get(x.cluster) || 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  if (sorted.length === 0) return null;
  const bestCluster = sorted[0][0];
  const idx = pool.findIndex((x) => x.cluster === bestCluster);
  return pool.splice(idx, 1)[0];
}

const vaultCombined = [...vaultTrans, ...vaultInfo];
const scheduledVault = [];
let dayOffset = 1;

while (vaultTrans.length > 0 || vaultInfo.length > 0) {
  const dateIso = addDays(LAUNCH_DATE, dayOffset);
  let first = null;
  let second = null;

  if (vaultTrans.length > 0 && vaultInfo.length > 0) {
    // Pick larger pool's largest cluster first, then opposite type from different cluster
    const pickTransFirst = vaultTrans.length >= vaultInfo.length;
    if (pickTransFirst) {
      first = popFromLargestCluster(vaultTrans, null);
      second = popFromLargestCluster(vaultInfo, first.cluster) || popFromLargestCluster(vaultTrans, first.cluster);
    } else {
      first = popFromLargestCluster(vaultInfo, null);
      second = popFromLargestCluster(vaultTrans, first.cluster) || popFromLargestCluster(vaultInfo, first.cluster);
    }
  } else {
    const rem = vaultTrans.length > 0 ? vaultTrans : vaultInfo;
    first = popFromLargestCluster(rem, null);
    second = popFromLargestCluster(rem, first.cluster);
  }

  if (first) {
    first.releaseAt = dateIso;
    scheduledVault.push(first);
  }
  if (second) {
    second.releaseAt = dateIso;
    scheduledVault.push(second);
  }
  dayOffset++;
}

// Order final plan:
// 1..20: Day-1 transactional WITH image
// 21..60: Rest of Day-1 indexed (transactional without image + informational)
// 61..300: Vault in strict chronological order of releaseAt
const day1Imgs = rawItems.filter((x) => x.seoStatus === "indexed" && x.requiresImage);
const day1NoImgTrans = rawItems.filter((x) => x.seoStatus === "indexed" && !x.requiresImage && x.type === "transactional");
const day1Info = rawItems.filter((x) => x.seoStatus === "indexed" && x.type === "informational");
const ordered = [...day1Imgs, ...day1NoImgTrans, ...day1Info, ...scheduledVault];

// Assign numeric IDs and chronological relatedClusterSlugs (3-4 per item, ALWAYS releaseAt <= own releaseAt)
const byCluster = new Map();
for (const item of ordered) {
  const arr = byCluster.get(item.cluster) || [];
  arr.push(item);
  byCluster.set(item.cluster, arr);
}

ordered.forEach((item, idx) => {
  item.id = idx + 1;
  const clusterPeers = (byCluster.get(item.cluster) || []).filter(
    (p) => p.slug !== item.slug && p.releaseAt <= item.releaseAt
  );
  // Prioritize Day-1 pillars + opposite type within cluster
  const oppositeType = clusterPeers.filter((p) => p.type !== item.type);
  const sameType = clusterPeers.filter((p) => p.type === item.type);
  const picks = [];
  for (const c of [...oppositeType.slice(0, 2), ...sameType.slice(0, 2), ...clusterPeers]) {
    if (picks.length >= 4) break;
    if (!picks.includes(c.slug)) picks.push(c.slug);
  }
  item.relatedClusterSlugs = picks;
});

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const lines = [
  "[",
  ...ordered.map((it, i) => `  ${JSON.stringify(it)}${i < ordered.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

console.log(`Generated ${ordered.length} SEO plan items -> ${OUT_PATH}`);
console.log(
  `Day-1: ${ordered.filter((x) => x.seoStatus === "indexed").length} | Images: ${
    ordered.filter((x) => x.requiresImage).length
  } | Vault: ${ordered.filter((x) => x.seoStatus === "vault").length}`
);
