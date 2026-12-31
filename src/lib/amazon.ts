export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  asinES?: string;
  asinUS?: string;
  queryES: string;
  queryUS: string;
}

export interface AmazonProductRecommendation extends AmazonLinkSpec {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  ctaLabel: string;
}

const STORAGE_KEY = "qau_amazon_region";
export const AMAZON_REGION_EVENT = "qau-amazon-region-change";

/**
 * Generates an official Amazon Affiliate URL with automatic region support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  product: AmazonLinkSpec,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function saveUserAmazonRegion(region: AmazonStoreRegion): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, region);
  } catch {
    // ignore storage limits
  }
  try {
    window.dispatchEvent(
      new CustomEvent(AMAZON_REGION_EVENT, { detail: { region } })
    );
  } catch {
    // ignore event dispatch errors
  }
}

/**
 * Detects whether the visitor is in Spain/Europe or USA/Latin America
 * based on saved preference, browser timezone, and locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ES" || saved === "US") return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "agujas-costura": {
    id: "schmetz-universal-130-705h",
    badge: "🪡 Referencia #1 de Taller",
    title: "Schmetz Surtido Universal 130/705 H (70/10 a 100/16) — Precisión Alemana",
    subtitle:
      "El blíster imprescindible para cualquier máquina doméstica Singer, Brother, Alfa, Janome o Bernina: cubre desde popelín y lino hasta lonetas ligeras sin despuntarse.",
    features: [
      "Sistema estándar 130/705 H con talón plano compatible con todas las máquinas familiares",
      "Incluye calibres surtidos 70/10, 80/12, 90/14 y 100/16 con bandas de color identificativas",
      "Punta ligeramente redondeada que penetra tejidos planos y punto ligero sin rasgar fibras",
    ],
    queryES: "Schmetz agujas maquina coser universal surtido 130/705 H",
    queryUS: "Schmetz Universal Sewing Machine Needles Assorted 130/705 H",
    ctaLabel: "Ver precio en Amazon",
  },
  "maquinas-de-coser": {
    id: "singer-heavy-duty-4423",
    badge: "🏆 Superventas Potencia y Chasis Metálico",
    title: "Singer Heavy Duty 4423 — Máquina de Coser de Alta Velocidad (1.100 ppm)",
    subtitle:
      "Chasis interior de metal, motor reforzado para vaqueros, lonas y capas múltiples, 23 puntadas esenciales, ojal en 1 paso y enhebrador automático.",
    features: [
      "Motor 60% más potente que las máquinas básicas para coser mezclilla y tejidos densos",
      "Canillero rotativo horizontal superior transparente y presión de prensatelas regulable",
      "Compatible con todo el sistema de agujas domésticas 130/705 H (60/8 hasta 110/18)",
    ],
    queryES: "Singer Heavy Duty 4423 maquina de coser",
    queryUS: "Singer Heavy Duty 4423 Sewing Machine",
    ctaLabel: "Ver oferta en Amazon",
  },
  "remalladoras-y-bordadoras": {
    id: "brother-1034d-m343d",
    badge: "✨ Overlock 3/4 Hilos Más Valorada",
    title: "Brother 1034D / M343D — Remalladora Overlock con Transporte Diferencial",
    subtitle:
      "Acabados profesionales en prendas de punto, camisetas y telas elásticas con guía de enhebrado codificada por colores, brazo libre y cuchilla retráctil.",
    features: [
      "Transporte diferencial regulable (0.7 a 2.0) que elimina ondas en lycra y frunces en seda",
      "Costura overlock de 3 y 4 hilos más repulgo/dobladillo enrollado estrecho sin cambiar placa",
      "Funciona con agujas 130/705 H y ELx705 con excelente acceso frontal al áncora inferior",
    ],
    queryES: "Brother M343D 1034D remalladora overlock",
    queryUS: "Brother 1034D Serger Overlock Machine",
    ctaLabel: "Ver disponibilidad en Amazon",
  },
  "prensatelas-y-accesorios-maquina": {
    id: "singer-walking-foot",
    badge: "⚙️ Imprescindible para Acolchado y Punto",
    title: "Prensatelas de Doble Arrastre (Walking Foot) Universal Caña Baja",
    subtitle:
      "Sincroniza el arrastre superior con los dientes inferiores de la máquina para coser acolchado, terciopelo, cuero sintético, cuadros y rayas sin desplazamientos.",
    features: [
      "Arrastra varias capas de tela y guata al unísono evitando arrugas o desfases en costuras largas",
      "Compatible con la mayoría de máquinas domésticas de caña baja (Singer, Brother, Alfa, Janome)",
      "Incluye guía metálica graduable para pespuntes paralelos de acolchado y bies",
    ],
    queryES: "prensatelas doble arrastre maquina coser cana baja Singer Brother",
    queryUS: "Singer Even Feed Walking Foot Low Shank Sewing Machine",
    ctaLabel: "Ver precio en Amazon",
  },
  "hilos-de-costura": {
    id: "gutermann-coselotodo-set",
    badge: "🧶 Cero Pelusa y Tensión Estable",
    title: "Gütermann Coselotodo (Sew-All) — Estuche de Hilos Poliéster Micro Core",
    subtitle:
      "El hilo de referencia mundial en confección doméstica y profesional: alta resistencia a la tracción, colores sólidos al lavado y cero pelusa en el canillero.",
    features: [
      "Tecnología Micro Core 100% poliéster de grosor uniforme ideal para agujas 70/10 a 90/14",
      "Apto para costuras rectas, sobrehilado, ojales y prendas elásticas sin partirse por fricción",
      "Resiste lavados hasta 95 °C y planchado sin encoger ni desteñir",
    ],
    queryES: "Gutermann Coselotodo set hilos coser poliester",
    queryUS: "Gutermann Sew-All Thread Set Polyester",
    ctaLabel: "Ver estuches en Amazon",
  },
  "tijeras-y-corte-textil": {
    id: "kai-fiskars-tijeras",
    badge: "✂️ Corte Limpio Hasta la Punta",
    title: "Kai N5210 (8\") / Fiskars Classic 21 cm — Tijeras Profesionales de Modista",
    subtitle:
      "Hojas de acero inoxidable templado que cortan desde seda resbaladiza hasta múltiples capas de mezclilla sin morder el tejido ni fatigar la mano.",
    features: [
      "Filo micro-rectificado de larga duración con tornillo ajustable de tensión de hojas",
      "Mango ergonómico desplazado para cortar en plano sobre la mesa sin levantar la tela",
      "Excelente equilibrio peso-precisión tanto para patronaje doméstico como para taller diario",
    ],
    queryES: "Kai N5210 Fiskars Classic tijeras costura tela profesional",
    queryUS: "Kai 5210 8 inch Dressmaking Shears Sewing Scissors",
    ctaLabel: "Ver precio en Amazon",
  },
  "planchado-merceria-y-taller": {
    id: "clover-wonder-clips",
    badge: "📐 Adiós a los Agujeros en Cuero y Vinilo",
    title: "Clover Wonder Clips (Caja de 50 uds) — Pinzas de Costura de Precisión",
    subtitle:
      "Sujetan capas gruesas de denim, bies, polipiel, hule y patchwork sin perforar el material, con base plana marcada a 5, 7 y 10 mm para deslizarse junto al prensatelas.",
    features: [
      "Apertura amplia que sujeta múltiples capas donde los alfileres se doblan o dejan marcas",
      "Base plana con marcas de margen de costura integradas (5 mm, 7 mm y 10 mm)",
      "Resorte metálico duradero y visibilidad inmediata sobre cualquier color de tejido",
    ],
    queryES: "Clover Wonder Clips pinzas costura 50 unidades",
    queryUS: "Clover Wonder Clips 50 Pack Sewing Binding",
    ctaLabel: "Ver packs en Amazon",
  },
  "patronaje-entretelas-y-kits": {
    id: "prym-vario-creative",
    badge: "📏 Acabados Profesionales sin Esfuerzo",
    title: "Prym Vario Alicates / Creative Tool — Kit para Broches Snaps, Ojales y Remaches",
    subtitle:
      "Perfora telas, cuero y lona e instala botones a presión metálicos, snaps plásticos y ollaos con alineación exacta y sin martillos.",
    features: [
      "Incluye punzones intercambiables de 3 mm y 4 mm para tela, lona, polipiel y vaquero",
      "Compatible con toda la gama de accesorios Prym Love (Color Snaps, Anorak, Jersey y Ojales)",
      "Empuñadura ergonómica de alta palanca que fija broches firmes sin rasgar la prenda",
    ],
    queryES: "Prym Vario alicates botones presion snaps ojales",
    queryUS: "Prym Vario Pliers Snap Fastener Eyelets Kit",
    ctaLabel: "Ver precio en Amazon",
  },
};
