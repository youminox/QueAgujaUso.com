export type MachineCategoryId =
  | "domestic"
  | "overlock"
  | "embroidery"
  | "industrial-lockstitch"
  | "industrial-heavy";

export type ThreadCategoryId =
  | "poly-standard"
  | "cotton-50"
  | "topstitch-heavy"
  | "embroidery-40"
  | "metallic"
  | "overlock-cone";

export type ProjectCategoryId =
  | "general-garment"
  | "stretch-hem-twin"
  | "denim-hem"
  | "machine-embroidery"
  | "overlock-finish"
  | "quilting-patchwork"
  | "bags-leather";

export interface FabricOption {
  id: string;
  label: string;
  group: string;
  baseType:
    | "universal"
    | "microtex"
    | "jersey"
    | "stretch"
    | "jeans"
    | "leather"
    | "quilting";
  baseMetric: number; // 60, 70, 75, 80, 90, 100, 110
  stitchLengthMm: string;
  tensionNote: string;
  presserFoot: string;
  proTip: string;
  guideSlug: string;
}

export const MACHINE_OPTIONS: Array<{
  id: MachineCategoryId;
  label: string;
  examples: string;
  shankType: string;
  systemCode: string;
}> = [
  {
    id: "domestic",
    label: "Máquina de coser doméstica / familiar",
    examples: "Singer, Brother, Alfa, Janome, Bernina, Bernette, Juki doméstica",
    shankType: "Talón plano (parte plana hacia atrás)",
    systemCode: "130/705 H (HAx1 / 15x1)",
  },
  {
    id: "overlock",
    label: "Remalladora Overlock / Recubridora doméstica",
    examples: "Brother 1034D/M343D, Singer 14SH654, Juki MO-654DE, Bernette b44/b48, Janome CoverPro",
    shankType: "Talón plano con doble ranura de seguridad",
    systemCode: "ELx705 (o ELx705 SUK para punto)",
  },
  {
    id: "embroidery",
    label: "Máquina de bordar computarizada",
    examples: "Brother SE700, PE900, Innov-is M380D/F540E, Singer Legacy SE300, Janome MC550E",
    shankType: "Talón plano + ojo ensanchado antifricción",
    systemCode: "130/705 H-E (Bordado)",
  },
  {
    id: "industrial-lockstitch",
    label: "Recta industrial de alta velocidad",
    examples: "Juki DDL-8700/8100e, Jack A4/F4, Brother S-7100A, Siruba L818",
    shankType: "Talón redondo fino (1,62 mm)",
    systemCode: "DBx1 (16x257 / 1738)",
  },
  {
    id: "industrial-heavy",
    label: "Industrial doble o triple arrastre (pesada)",
    examples: "Juki DU-1181N, DNU-1541, Consew 206RB, Typical GC6-7D",
    shankType: "Talón redondo grueso (2,0 mm)",
    systemCode: "DPx5 / DPx17 (135x5 / 135x17)",
  },
];

export const THREAD_OPTIONS: Array<{ id: ThreadCategoryId; label: string; spec: string }> = [
  { id: "poly-standard", label: "Poliéster universal estándar", spec: "No. 100 / 120 · Tex 27–30 (Gütermann Coselotodo, Coats)" },
  { id: "cotton-50", label: "Algodón mercerizado patchwork", spec: "50 wt · Ideal para acolchado y prendas 100% algodón" },
  { id: "topstitch-heavy", label: "Hilo grueso Torzal / Pespunte", spec: "No. 30 · Tex 70–100 (Gütermann Mara 30 / Jeans)" },
  { id: "embroidery-40", label: "Hilo de bordado poliéster o rayón", spec: "40 wt brillante (Madeira, New brothread, Brother)" },
  { id: "metallic", label: "Hilo metálico decorativo", spec: "Núcleo envuelto sensible al calor y fricción" },
  { id: "overlock-cone", label: "Conos de overlock / hilo espuma", spec: "Poliéster 120/2 o hilo texturizado para loopers" },
];

export const PROJECT_OPTIONS: Array<{ id: ProjectCategoryId; label: string }> = [
  { id: "general-garment", label: "Confección de prenda o arreglo general" },
  { id: "stretch-hem-twin", label: "Dobladillo elástico con aguja doble (gemela)" },
  { id: "denim-hem", label: "Bajo de vaquero / pespunte visto reforzado" },
  { id: "machine-embroidery", label: "Bordado computarizado / apliques" },
  { id: "overlock-finish", label: "Remallado y unión de cantos en overlock" },
  { id: "quilting-patchwork", label: "Patchwork y acolchado multicapa con guata" },
  { id: "bags-leather", label: "Bolsos estructurados, mochilas o marroquinería" },
];

export const FABRIC_OPTIONS: FabricOption[] = [
  {
    id: "seda-gasa",
    label: "Seda natural, gasa, chifón u organza",
    group: "Finas y delicadas",
    baseType: "microtex",
    baseMetric: 60,
    stitchLengthMm: "1.8 – 2.2 mm",
    tensionNote: "Bajar tensión superior 0.5–1 punto (3–3.5) para no fruncir.",
    presserFoot: "Prensatelas de puntada recta + placa de aguja estrecha",
    proTip: "Coloca papel de seda bajo el inicio de la costura para que los dientes no traguen la tela.",
    guideSlug: "que-aguja-usar-para-coser-seda-gasa-y-saten",
  },
  {
    id: "microfibra-tafetán",
    label: "Microfibra técnica, tafetán o raso denso",
    group: "Finas y delicadas",
    baseType: "microtex",
    baseMetric: 70,
    stitchLengthMm: "2.0 – 2.4 mm",
    tensionNote: "Tensión equilibrada (3.5–4) con hilo poliéster fino.",
    presserFoot: "Prensatelas estándar o doble arrastre",
    proTip: "La punta aguda Microtex evita puntadas arrugadas en tejidos de trama muy cerrada.",
    guideSlug: "diferencia-entre-aguja-universal-y-aguja-microtex",
  },
  {
    id: "tul-encaje",
    label: "Tul, encaje fino, puntilla o malla de lencería",
    group: "Finas y delicadas",
    baseType: "stretch",
    baseMetric: 75,
    stitchLengthMm: "2.2 – 2.5 mm (zigzag estrecho)",
    tensionNote: "Tensión suave (3–3.5) para no deformar la transparencia.",
    presserFoot: "Prensatelas abierto transparente + estabilizador hidrosoluble",
    proTip: "Usa aguja Stretch 75/11 si el encaje tiene elastano; si es tul rígido sin elasticidad, Microtex 70/10.",
    guideSlug: "que-aguja-usar-para-coser-tul-encaje-y-lenceria",
  },
  {
    id: "algodon-popelin",
    label: "Algodón plano, popelín, batista o viscosa",
    group: "Planas medias",
    baseType: "universal",
    baseMetric: 80,
    stitchLengthMm: "2.4 – 2.8 mm",
    tensionNote: "Tensión estándar de fábrica (4).",
    presserFoot: "Prensatelas universal estándar (J)",
    proTip: "Para viscosa muy fluida baja al calibre 70/10 y cambia la aguja cada 8 horas de costura.",
    guideSlug: "tabla-agujas-maquina-de-coser-grosores-y-telas",
  },
  {
    id: "lino-gabardina",
    label: "Lino, gabardina, sarga o algodón de peso medio",
    group: "Planas medias",
    baseType: "universal",
    baseMetric: 90,
    stitchLengthMm: "2.6 – 3.0 mm",
    tensionNote: "Tensión estándar (4–4.5).",
    presserFoot: "Prensatelas estándar o prensatelas de sobrehilado",
    proTip: "Prelava siempre el lino antes de cortar y usa puntada de 2.8 mm para que la costura asiente sin tirar.",
    guideSlug: "tabla-agujas-maquina-de-coser-grosores-y-telas",
  },
  {
    id: "punto-jersey",
    label: "Camiseta de algodón (punto jersey), interlock o rib",
    group: "Punto y elásticas",
    baseType: "jersey",
    baseMetric: 80,
    stitchLengthMm: "2.5 mm (zigzag estrecho o puntada elástica)",
    tensionNote: "Tensión 3.5–4; reduce ligeramente la presión del prensatelas.",
    presserFoot: "Prensatelas de doble arrastre (Walking Foot) o estándar",
    proTip: "La punta de bola media (SUK) aparta las mallas del punto en lugar de cortarlas, evitando carreras tras el lavado.",
    guideSlug: "que-aguja-usar-para-coser-camiseta-punto-jersey-y-sudadera",
  },
  {
    id: "sudadera-french-terry",
    label: "Sudadera, felpa, French Terry o punto roma grueso",
    group: "Punto y elásticas",
    baseType: "jersey",
    baseMetric: 90,
    stitchLengthMm: "2.8 – 3.0 mm (puntada elástica / overlock)",
    tensionNote: "Tensión 4; en overlock sube transporte diferencial a 1.3.",
    presserFoot: "Prensatelas de doble arrastre para evitar que se estire el bajo",
    proTip: "Usa 90/14 SUK en costuras de 3–4 capas (puños y cuello rib) para evitar desvíos de aguja.",
    guideSlug: "que-aguja-usar-para-coser-camiseta-punto-jersey-y-sudadera",
  },
  {
    id: "lycra-spandex",
    label: "Lycra, spandex deportivo, malla compresiva o traje de baño",
    group: "Punto y elásticas",
    baseType: "stretch",
    baseMetric: 75,
    stitchLengthMm: "2.5 mm (zigzag 3 pasos o tricot)",
    tensionNote: "Tensión 3.5; no estires la tela al coser, acompáñala suave.",
    presserFoot: "Prensatelas de teflón o doble arrastre",
    proTip: "Si la aguja Jersey salta puntadas en lycra muy elástica, cambia obligatoriamente a Schmetz Stretch 75/11 o 90/14 (rebaje especial).",
    guideSlug: "que-aguja-usar-para-coser-licra-spandex-y-telas-deportivas",
  },
  {
    id: "polar-terciopelo",
    label: "Tela polar, minky, coralina, terciopelo o pana",
    group: "Con pelo y volumen",
    baseType: "stretch",
    baseMetric: 90,
    stitchLengthMm: "3.0 – 3.5 mm",
    tensionNote: "Tensión 3.5–4; baja la presión del prensatelas.",
    presserFoot: "Prensatelas de doble arrastre (Walking Foot) imprescindible",
    proTip: "Usa pinzas Wonder Clips y cose siempre en el sentido del pelo; en pana rígida de algodón sirve Jeans 90/14.",
    guideSlug: "que-aguja-usar-para-coser-polar-minky-terciopelo-y-pana",
  },
  {
    id: "denim-medio",
    label: "Vaquero / Jean / Mezclilla ligera o media (8–11 oz)",
    group: "Gruesas y resistentes",
    baseType: "jeans",
    baseMetric: 90,
    stitchLengthMm: "3.0 – 3.5 mm",
    tensionNote: "Tensión 4.5–5 para costura firme y plana.",
    presserFoot: "Prensatelas estándar con botón nivelador de altura",
    proTip: "La aguja Jeans (130/705 H-J) tiene vástago reforzado que no se dobla al cruzar costuras laterales.",
    guideSlug: "que-aguja-usar-para-coser-jean-mezclilla-y-vaqueros",
  },
  {
    id: "denim-pesado",
    label: "Vaquero grueso (+12 oz), bajos de jean multicapa o dril",
    group: "Gruesas y resistentes",
    baseType: "jeans",
    baseMetric: 100,
    stitchLengthMm: "3.2 – 4.0 mm",
    tensionNote: "Sube tensión superior a 5–5.5 si usas hilo grueso Torzal.",
    presserFoot: "Prensatelas de vaqueros + placa niveladora (hump jumper)",
    proTip: "Aplasta las costuras laterales con un martillo de madera o plancha antes de cruzar el dobladillo con calibre 100/16 o 110/18.",
    guideSlug: "que-aguja-usar-para-coser-jean-mezclilla-y-vaqueros",
  },
  {
    id: "lona-tapiceria",
    label: "Lona, loneta, canvas, cordura o tapicería pesada",
    group: "Gruesas y resistentes",
    baseType: "jeans",
    baseMetric: 100,
    stitchLengthMm: "3.2 – 4.0 mm",
    tensionNote: "Tensión 4.5–5.5 y velocidad moderada para no calentar la aguja.",
    presserFoot: "Prensatelas de doble arrastre o teflón",
    proTip: "Para 4+ capas de lona gruesa en bolsos sube a Jeans 110/18 en máquina Heavy Duty o DPx5 110–130 en industrial.",
    guideSlug: "que-aguja-usar-para-coser-lona-loneta-cordura-y-tapiceria",
  },
  {
    id: "cuero-natural",
    label: "Cuero natural, napa, ante o gamuza genuina",
    group: "Especiales y sintéticos",
    baseType: "leather",
    baseMetric: 90,
    stitchLengthMm: "3.2 – 4.0 mm (nunca puntada corta)",
    tensionNote: "Tensión 4.5–5; evita rematar muchas veces en el mismo punto.",
    presserFoot: "Prensatelas de rodillo o de teflón antiadherente",
    proTip: "La aguja de Cuero (130/705 H-LL) tiene punta de lanceta cortante. No la uses en puntadas cortas (<3 mm) o perforarás el cuero como un sello.",
    guideSlug: "que-aguja-usar-para-coser-cuero-polipiel-y-vinilo",
  },
  {
    id: "polipiel-vinilo",
    label: "Polipiel, cuerina sintética, skay, hule o PVC cristal",
    group: "Especiales y sintéticos",
    baseType: "microtex",
    baseMetric: 90,
    stitchLengthMm: "3.2 – 3.8 mm",
    tensionNote: "Tensión 4–4.5; jamás uses aguja de cuero (rasga el soporte textil).",
    presserFoot: "Prensatelas de teflón (antiadherente) o rodillo",
    proTip: "En polipiel sintética con base de tela usa Microtex 90/14 o Jeans 90/14 (o Super Nonstick antiadhesiva), NO punta cortante LL.",
    guideSlug: "que-aguja-usar-para-coser-cuero-polipiel-y-vinilo",
  },
  {
    id: "softshell-impermeable",
    label: "Tela impermeable, softshell, ripstop o cortavientos",
    group: "Especiales y sintéticos",
    baseType: "microtex",
    baseMetric: 80,
    stitchLengthMm: "2.8 – 3.2 mm",
    tensionNote: "Tensión 4; utiliza pinzas en vez de alfileres para no perforar la membrana.",
    presserFoot: "Prensatelas de teflón o doble arrastre",
    proTip: "La aguja Microtex 80/12 perfora membranas impermeables con orificios minúsculos que reducen filtraciones de agua.",
    guideSlug: "que-aguja-usar-para-coser-tela-impermeable-softshell-y-pvc",
  },
  {
    id: "patchwork-guata",
    label: "Patchwork y acolchado (algodón + guata + trasera)",
    group: "Acolchado",
    baseType: "quilting",
    baseMetric: 80,
    stitchLengthMm: "2.4 – 3.0 mm (piecing 2.0 mm)",
    tensionNote: "Tensión equilibrada (4); comprueba que el nudo quede oculto en la guata.",
    presserFoot: "Prensatelas de 1/4\" (unión) o doble arrastre / acolchado libre",
    proTip: "La punta cónica reforzada de la aguja Quilting (130/705 H-Q) atraviesa guata gruesa sin arrastrar fibras a la cara trasera.",
    guideSlug: "agujas-para-acolchado-y-patchwork-quilting",
  },
];

export interface NeedleRecommendationResult {
  needleName: string;
  systemCode: string;
  sizeMetricUs: string;
  pointGeometry: string;
  schmetzColorCode: string;
  topBandColor: string;
  bottomBandColor: string;
  stitchLengthMm: string;
  tensionNote: string;
  presserFoot: string;
  proTip: string;
  warning?: string;
  guideSlug: string;
  amazonQueryES: string;
  amazonQueryUS: string;
  amazonTitle: string;
}

const METRIC_TO_US: Record<number, { label: string; color: string; hex: string }> = {
  60: { label: "60/8", color: "Sin banda inferior", hex: "#94a3b8" },
  70: { label: "70/10", color: "Verde", hex: "#16a34a" },
  75: { label: "75/11", color: "Rosa", hex: "#ec4899" },
  80: { label: "80/12", color: "Naranja", hex: "#ea580c" },
  90: { label: "90/14", color: "Azul", hex: "#2563eb" },
  100: { label: "100/16", color: "Morado", hex: "#7c3aed" },
  110: { label: "110/18", color: "Amarillo", hex: "#eab308" },
};

const TYPE_META: Record<
  string,
  {
    name: string;
    suffix: string;
    point: string;
    topColor: string;
    topHex: string;
    qES: string;
    qUS: string;
  }
> = {
  universal: {
    name: "Aguja Universal",
    suffix: "130/705 H",
    point: "Punta ligeramente redondeada (versátil)",
    topColor: "Sin banda superior",
    topHex: "#cbd5e1",
    qES: "Schmetz agujas maquina coser universal 130/705 H",
    qUS: "Schmetz Universal sewing machine needles 130/705 H",
  },
  microtex: {
    name: "Aguja Microtex (Afilada)",
    suffix: "130/705 H-M",
    point: "Punta muy aguda y fina de precisión",
    topColor: "Morado",
    topHex: "#7c3aed",
    qES: "Schmetz agujas Microtex maquina coser",
    qUS: "Schmetz Microtex Sharp sewing machine needles",
  },
  jersey: {
    name: "Aguja Jersey / Punta de Bola",
    suffix: "130/705 H-SUK",
    point: "Punta de bola media (separa mallas sin cortar)",
    topColor: "Naranja",
    topHex: "#ea580c",
    qES: "Schmetz agujas Jersey punta de bola 130/705 H-SUK",
    qUS: "Schmetz Jersey Ball Point sewing machine needles",
  },
  stretch: {
    name: "Aguja Stretch (Súper Elásticos)",
    suffix: "130/705 H-S",
    point: "Punta de bola media + rebaje especial anti-saltos",
    topColor: "Amarillo",
    topHex: "#eab308",
    qES: "Schmetz agujas Stretch telas elasticas 130/705 H-S",
    qUS: "Schmetz Stretch sewing machine needles 130/705 H-S",
  },
  jeans: {
    name: "Aguja Jeans / Denim Reforzada",
    suffix: "130/705 H-J",
    point: "Punta bola media reforzada + vástago rígido",
    topColor: "Azul",
    topHex: "#2563eb",
    qES: "Schmetz agujas Jeans Denim 130/705 H-J",
    qUS: "Schmetz Jeans Denim sewing machine needles",
  },
  leather: {
    name: "Aguja de Cuero (Punta Lanceta)",
    suffix: "130/705 H-LL",
    point: "Punta cortante triangular en ángulo (LL)",
    topColor: "Marrón",
    topHex: "#92400e",
    qES: "Schmetz agujas cuero piel 130/705 H-LL",
    qUS: "Schmetz Leather sewing machine needles 130/705 H-LL",
  },
  quilting: {
    name: "Aguja Quilting / Acolchado",
    suffix: "130/705 H-Q",
    point: "Punta cónica fina reforzada para multicapa",
    topColor: "Verde",
    topHex: "#16a34a",
    qES: "Schmetz agujas Quilting acolchado 130/705 H-Q",
    qUS: "Schmetz Quilting sewing machine needles 130/705 H-Q",
  },
  topstitch: {
    name: "Aguja Topstitch / Pespunte",
    suffix: "130/705 H-N",
    point: "Ojo extra largo + canal profundo para hilo grueso",
    topColor: "Verde claro",
    topHex: "#4ade80",
    qES: "Schmetz agujas Topstitch pespunte 130/705 H-N",
    qUS: "Schmetz Topstitch sewing machine needles",
  },
  metallic: {
    name: "Aguja Metálica (Hilo Metalizado)",
    suffix: "130/705 H-MET",
    point: "Ojo ensanchado pulido antifricción",
    topColor: "Rosa",
    topHex: "#ec4899",
    qES: "Schmetz agujas hilo metalico 130/705 H-MET",
    qUS: "Schmetz Metallic sewing machine needles",
  },
  embroidery: {
    name: "Aguja de Bordado a Máquina",
    suffix: "130/705 H-E",
    point: "Punta de bola ligera + ojo ancho para 40 wt",
    topColor: "Rojo",
    topHex: "#dc2626",
    qES: "Schmetz agujas bordado maquina 130/705 H-E",
    qUS: "Schmetz Embroidery machine needles 75/11 90/14",
  },
  twin: {
    name: "Aguja Doble (Gemela) para Dobladillo",
    suffix: "130/705 H-S ZWI / H ZWI",
    point: "Doble aguja en un talón (separación 2.5 mm o 4.0 mm)",
    topColor: "Según tipo (Amarillo Stretch / Sin banda Universal)",
    topHex: "#eab308",
    qES: "Schmetz aguja doble gemela stretch 4.0 75 maquina coser",
    qUS: "Schmetz Twin Stretch Sewing Machine Needle 4.0/75",
  },
};

export function computeNeedleRecommendation(
  fabricId: string,
  threadId: ThreadCategoryId,
  projectId: ProjectCategoryId,
  machineId: MachineCategoryId
): NeedleRecommendationResult {
  const fabric = FABRIC_OPTIONS.find((f) => f.id === fabricId) || FABRIC_OPTIONS[3];
  let typeKey: string = fabric.baseType;
  let metric = fabric.baseMetric;
  let warning: string | undefined;

  // Thread overrides
  if (threadId === "metallic") {
    typeKey = "metallic";
    metric = Math.max(80, Math.min(90, metric));
    warning = "Reduce la velocidad de costura al 50% y coloca el carrete metálico en un portaconos vertical o desenrollando de lado.";
  } else if (threadId === "topstitch-heavy") {
    if (fabric.baseType !== "leather") typeKey = "topstitch";
    metric = Math.max(90, Math.min(100, metric));
    warning = "Usa hilo poliéster normal en la canilla inferior y el hilo grueso Torzal solo arriba; sube la tensión superior a 5–6.";
  } else if (threadId === "embroidery-40" || projectId === "machine-embroidery") {
    typeKey = "embroidery";
    metric = metric >= 90 ? 90 : 75;
  }

  // Project overrides
  if (projectId === "stretch-hem-twin" && machineId === "domestic") {
    typeKey = "twin";
    const isElastic = fabric.baseType === "jersey" || fabric.baseType === "stretch";
    metric = isElastic ? 75 : 80;
    return {
      needleName: isElastic ? "Aguja Doble Stretch (Gemela 4.0/75)" : "Aguja Doble Universal (Gemela 2.5/80 o 4.0/80)",
      systemCode: isElastic ? "130/705 H-S ZWI" : "130/705 H ZWI",
      sizeMetricUs: isElastic ? "4.0 mm · 75/11" : "2.5–4.0 mm · 80/12",
      pointGeometry: isElastic
        ? "Doble punta Stretch para dobladillo elástico profesional"
        : "Doble punta Universal para alforzas y pespuntes paralelos",
      schmetzColorCode: isElastic ? "Banda Amarilla (Stretch) + Rosa (75/11)" : "Sin banda superior + Naranja (80/12)",
      topBandColor: isElastic ? "#eab308" : "#cbd5e1",
      bottomBandColor: isElastic ? "#ec4899" : "#ea580c",
      stitchLengthMm: "3.0 – 3.5 mm (solo puntada recta centrada)",
      tensionNote: "Baja ligeramente la tensión superior (3–3.5) si se forma túnel entre las dos líneas.",
      presserFoot: "Prensatelas zigzag estándar (agujero ancho; NUNCA placa de puntada recta)",
      proTip: "Enhebra dos carretes separados (uno por cada disco o separando un hilo fuera del último guía-hilos) y gira el volante a mano antes de pisar el pedal.",
      warning: "Verifica que el ancho máximo de zigzag de tu máquina sea superior a la separación de la aguja doble (4.0 mm).",
      guideSlug: "como-coser-con-aguja-doble-gemela-en-maquina-domestica",
      amazonQueryES: isElastic ? "Schmetz aguja doble stretch 4.0 75" : "Schmetz aguja doble universal 4.0 80",
      amazonQueryUS: isElastic ? "Schmetz Twin Stretch Needle 4.0 75" : "Schmetz Twin Universal Needle 4.0 80",
      amazonTitle: isElastic ? "Schmetz Aguja Doble Stretch 4.0/75" : "Schmetz Aguja Doble Universal 4.0/80",
    };
  }

  if (projectId === "denim-hem" && fabric.baseType !== "leather") {
    typeKey = threadId === "topstitch-heavy" ? "topstitch" : "jeans";
    metric = Math.max(100, metric);
  }
  if (projectId === "quilting-patchwork" && fabric.baseType !== "leather") {
    typeKey = "quilting";
    metric = metric >= 90 ? 90 : 80;
  }
  if (projectId === "bags-leather" && fabric.baseType === "universal") {
    typeKey = "jeans";
    metric = Math.max(100, metric);
  }

  // Machine system overrides
  if (machineId === "overlock" || projectId === "overlock-finish") {
    const isKnit = fabric.baseType === "jersey" || fabric.baseType === "stretch";
    const ovMetric = metric >= 90 ? 90 : 80;
    const sizeInfo = METRIC_TO_US[ovMetric] || METRIC_TO_US[80];
    return {
      needleName: isKnit ? `Aguja Overlock ELx705 SUK (${sizeInfo.label})` : `Aguja Overlock ELx705 (${sizeInfo.label})`,
      systemCode: isKnit ? "ELx705 SUK CF (Cromada Punta Bola)" : "ELx705 CF (Doble Ranura)",
      sizeMetricUs: sizeInfo.label,
      pointGeometry: isKnit
        ? "Punta de bola media SUK + segunda ranura anti-saltos a alta velocidad"
        : "Punta ligeramente redondeada reforzada para cadeneta y sobrehilado",
      schmetzColorCode: `Banda Negra (ELx705) + ${sizeInfo.color} (${sizeInfo.label})`,
      topBandColor: "#0f172a",
      bottomBandColor: sizeInfo.hex,
      stitchLengthMm: "2.5 – 3.5 mm · Diferencial " + (isKnit ? "1.2 – 1.5" : "1.0"),
      tensionNote: "Calibra primero la aguja izquierda y derecha (4) y ajusta áncoras superior/inferior según el borde.",
      presserFoot: "Prensatelas estándar de remalladora overlock",
      proTip: "El sistema ELx705 reduce el calentamiento y los saltos de puntada a 1.300 ppm frente a las agujas domésticas normales.",
      warning: "Consulta el manual de tu remalladora: algunos modelos básicos Brother/Singer aceptan 130/705 H, pero ELx705 rinde mejor en overlock y recubridoras.",
      guideSlug: "que-aguja-lleva-una-remalladora-overlock-elx705",
      amazonQueryES: `Schmetz agujas ELx705 remalladora overlock ${ovMetric}`,
      amazonQueryUS: `Schmetz ELx705 serger overlock needles ${sizeInfo.label}`,
      amazonTitle: `Schmetz ELx705 (${sizeInfo.label}) para Remalladora Overlock`,
    };
  }

  if (machineId === "embroidery") {
    const embMetric = metric >= 90 ? 90 : 75;
    const sizeInfo = METRIC_TO_US[embMetric] || METRIC_TO_US[75];
    const isKnit = fabric.baseType === "jersey" || fabric.baseType === "stretch";
    return {
      needleName: `Aguja de Bordado ${sizeInfo.label}` + (isKnit ? " (Punta Bola / Stretch)" : ""),
      systemCode: "130/705 H-E (Ojo Ancho)",
      sizeMetricUs: sizeInfo.label,
      pointGeometry: "Punta bola ligera + canal ancho para proteger hilo de bordar 40 wt",
      schmetzColorCode: `Banda Roja (Bordado) + ${sizeInfo.color} (${sizeInfo.label})`,
      topBandColor: "#dc2626",
      bottomBandColor: sizeInfo.hex,
      stitchLengthMm: "Controlado por archivo digital (PES / DST / JEF)",
      tensionNote: "Comprueba que por el revés se vea 1/3 de hilo blanco de canilla centrado.",
      presserFoot: "Prensatelas de bordado (Q / U) + estabilizador recortable o arrancable",
      proTip: isKnit
        ? "Para camisetas y polos usa siempre estabilizador recortable (Cut-Away) y nunca estires la tela al cerrar el bastidor."
        : "Cambia la aguja de bordado cada 40.000–50.000 puntadas para evitar deshilachados.",
      guideSlug: "agujas-de-bordado-a-maquina-ojo-grande",
      amazonQueryES: `Schmetz Organ agujas bordado maquina ${embMetric}`,
      amazonQueryUS: `Schmetz Organ embroidery machine needles ${sizeInfo.label}`,
      amazonTitle: `Schmetz / Organ Agujas de Bordado ${sizeInfo.label} (130/705 H-E)`,
    };
  }

  if (machineId === "industrial-lockstitch") {
    const indMetric = Math.max(70, Math.min(110, metric));
    const sizeInfo = METRIC_TO_US[indMetric] || METRIC_TO_US[90];
    const pointSuffix =
      fabric.baseType === "jersey" || fabric.baseType === "stretch"
        ? "SES / SUK (Punta de bola)"
        : fabric.baseType === "leather"
        ? "LR (Punta cortante cuero)"
        : "R / SPI (Punta normal / aguda)";
    return {
      needleName: `Aguja Industrial Recta DBx1 ${sizeInfo.label}`,
      systemCode: `DBx1 (16x257 / 1738) · ${pointSuffix}`,
      sizeMetricUs: sizeInfo.label,
      pointGeometry: `Talón redondo fino 1,62 mm · ${pointSuffix}`,
      schmetzColorCode: "Sistemas industriales: comprobar grabado en caja (Groz-Beckert / Schmetz / Organ)",
      topBandColor: "#0f172a",
      bottomBandColor: sizeInfo.hex,
      stitchLengthMm: fabric.stitchLengthMm,
      tensionNote: fabric.tensionNote,
      presserFoot: "Prensatelas industrial de caña alta (o teflón industrial para sintéticos)",
      proTip: "En recta industrial el rebaje (scarf) de la aguja DBx1 SIEMPRE mira hacia la derecha y el hilo se enhebra de izquierda a derecha.",
      warning: "Nunca intentes instalar agujas domésticas 130/705 H (talón plano) en una máquina recta industrial.",
      guideSlug: "agujas-industriales-dbx1-y-dpx5-guia-compra",
      amazonQueryES: `Groz-Beckert Organ agujas industriales DBx1 ${indMetric}`,
      amazonQueryUS: `Groz-Beckert Organ DBx1 16x257 industrial sewing needles ${sizeInfo.label}`,
      amazonTitle: `Groz-Beckert / Organ DBx1 (${sizeInfo.label}) Industriales`,
    };
  }

  if (machineId === "industrial-heavy") {
    const heavyMetric = Math.max(90, Math.min(110, metric));
    const sizeInfo = METRIC_TO_US[heavyMetric] || METRIC_TO_US[100];
    const pointSuffix = fabric.baseType === "leather" ? "LR / S (Cortante Cuero)" : "R (Punta redonda reforzada)";
    return {
      needleName: `Aguja Industrial Pesada DPx5 / DPx17 ${sizeInfo.label}`,
      systemCode: `DPx5 (135x5) / DPx17 (135x17) · ${pointSuffix}`,
      sizeMetricUs: `${sizeInfo.label} (hasta 130/21 en tapicería extrema)`,
      pointGeometry: `Talón redondo grueso 2,0 mm · ${pointSuffix}`,
      schmetzColorCode: "Recubrimiento Titanio Gebedur recomendado para jornadas continuas",
      topBandColor: "#b84a39",
      bottomBandColor: sizeInfo.hex,
      stitchLengthMm: "3.5 – 5.0 mm",
      tensionNote: "Empareja con hilo de nailon bondeado Tex 70 (V69) o poliéster reforzado.",
      presserFoot: "Prensatelas industrial de doble o triple arrastre",
      proTip: "Verifica en tu manual si tu máquina de triple arrastre usa DPx5 (caña estándar) o DPx17 (más larga para walking foot pesado).",
      guideSlug: "agujas-industriales-dbx1-y-dpx5-guia-compra",
      amazonQueryES: `Groz-Beckert Schmetz agujas industriales DPx5 DPx17 ${heavyMetric}`,
      amazonQueryUS: `Groz-Beckert DPx17 135x17 industrial heavy duty needles`,
      amazonTitle: `Groz-Beckert / Schmetz DPx5 · DPx17 (${sizeInfo.label})`,
    };
  }

  // Standard domestic machine
  const meta = TYPE_META[typeKey] || TYPE_META.universal;
  const sizeInfo = METRIC_TO_US[metric] || METRIC_TO_US[80];
  return {
    needleName: `${meta.name} ${sizeInfo.label}`,
    systemCode: meta.suffix,
    sizeMetricUs: sizeInfo.label,
    pointGeometry: meta.point,
    schmetzColorCode: `Superior: ${meta.topColor} · Inferior: ${sizeInfo.color} (${sizeInfo.label})`,
    topBandColor: meta.topHex,
    bottomBandColor: sizeInfo.hex,
    stitchLengthMm: fabric.stitchLengthMm,
    tensionNote: fabric.tensionNote,
    presserFoot: fabric.presserFoot,
    proTip: fabric.proTip,
    warning,
    guideSlug: fabric.guideSlug,
    amazonQueryES: `${meta.qES} ${metric}`,
    amazonQueryUS: `${meta.qUS} ${sizeInfo.label}`,
    amazonTitle: `Schmetz ${meta.name} ${sizeInfo.label} (${meta.suffix})`,
  };
}
