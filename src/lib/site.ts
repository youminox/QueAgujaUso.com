export const SITE_DOMAIN = "QueAgujaUso.com";
export const SITE_NAME = "Qué Aguja Uso";
export const SITE_URL = "https://queagujauso.com";
export const SITE_TAGLINE =
  "Guía Técnica de Agujas, Máquinas de Coser, Remalladoras y Costura en Español";
export const LAUNCH_DATE_ISO = "2026-12-21";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Perú",
  email: "info@charlielingan.com",
};

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  metaDescription: string;
  heroIntro: string;
  pillarHighlights: string[];
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "agujas-costura",
    name: "Agujas para Máquina de Coser, Overlock y Mano",
    shortName: "Agujas de Costura",
    badge: "Sistemas 130/705 H · ELx705 · DBx1",
    icon: "🪡",
    description:
      "Guías técnicas de selección de agujas por tela, grosor métrico/americano (60/8 a 110/18), código de colores y análisis de packs reales de Schmetz, Singer, Organ Needles, Groz-Beckert y Clover.",
    metaDescription:
      "Qué aguja usar según cada tela e hilo: tablas 130/705 H, ELx705 y DBx1, y comparativas de agujas Schmetz, Singer y Organ Needles en Amazon.",
    heroIntro:
      "Elegir el talón, la geometría de punta y el calibre exacto evita el 80% de los saltos de puntada, roturas de hilo y agujeros en tejidos delicados o elásticos.",
    pillarHighlights: [
      "Equivalencias 60/8 a 110/18 y código de colores Schmetz",
      "Agujas Universal, Stretch, Jersey SUK, Jeans, Microtex, Cuero y Gemelas",
      "Sistemas Overlock ELx705 e Industriales DBx1 / DPx5",
    ],
  },
  {
    id: "maquinas-de-coser",
    name: "Máquinas de Coser Domésticas, Electrónicas y Semi-Industriales",
    shortName: "Máquinas de Coser",
    badge: "Singer · Brother · Alfa · Janome · Juki",
    icon: "🧵",
    description:
      "Reseñas técnicas, comparativas cara a cara y manuales de ajuste y mantenimiento para máquinas de coser mecánicas, electrónicas, Heavy Duty y semi-industriales disponibles en Amazon.",
    metaDescription:
      "Comparativas y análisis reales de máquinas de coser Singer Heavy Duty, Brother CS7000X, Alfa Style 40, Janome, Juki y Bernette, más guías de ajuste.",
    heroIntro:
      "Analizamos chasis metálico, fuerza de arrastre, tipo de canillero (oscilante vs rotativo), voltaje 110V/220V y compatibilidad real de agujas y prensatelas.",
    pillarHighlights: [
      "Rankings por presupuesto, principiantes y telas gruesas Heavy Duty",
      "Análisis detallados de Singer 4423/4432/4452, Brother CS7000X y Alfa Style 40",
      "Diagnóstico de tensión, salto de puntadas, nudos inferiores y lubricación",
    ],
  },
  {
    id: "remalladoras-y-bordadoras",
    name: "Remalladoras Overlock, Recubridoras y Máquinas de Bordar",
    shortName: "Overlock y Bordadoras",
    badge: "3/4 Hilos · Coverstitch · Bordado USB",
    icon: "✨",
    description:
      "Comparativas de remalladoras overlock (Brother 1034D, M343D, Singer 14SH654, Juki MO-654DE, Bernette Funlock), recubridoras CoverPro y bordadoras computarizadas, junto con guías de enhebrado y estabilizadores.",
    metaDescription:
      "Guía experta en remalladoras overlock, recubridoras y bordadoras Brother, Juki, Singer, Janome y Bernette: análisis, transporte diferencial y estabilizadores.",
    heroIntro:
      "Domina el transporte diferencial, el enhebrado de áncoras, las agujas ELx705 y la elección de entretelas para acabados de confección profesional.",
    pillarHighlights: [
      "Duelos Brother 1034D vs Juki MO-654DE vs Singer 14SH654",
      "Bordadoras Brother SE700, PE900, Innov-is y Singer Legacy",
      "Estabilizadores, formatos PES/DST/JEF y calibración de 4 tensiones",
    ],
  },
  {
    id: "prensatelas-y-accesorios-maquina",
    name: "Prensatelas, Canillas y Repuestos para Máquina de Coser",
    shortName: "Prensatelas y Repuestos",
    badge: "Caña Baja · Doble Arrastre · Clase 15",
    icon: "⚙️",
    description:
      "Todo sobre prensatelas universales Snap-On, doble arrastre (Walking Foot), cremallera invisible, dobladillo enrollado, teflón, rodillo, canillas Clase 15/15J/66 y aceite técnico para máquinas.",
    metaDescription:
      "Mejores kits de prensatelas, doble arrastre Walking Foot, canillas Clase 15 y repuestos compatibles para máquinas Singer, Brother, Alfa y Janome.",
    heroIntro:
      "Un prensatelas correcto transforma una máquina doméstica básica en una herramienta precisa para gasas, cuero, cremalleras invisibles y acolchado multicapa.",
    pillarHighlights: [
      "Identificación de caña baja, caña alta y caña inclinada",
      "Walking Foot oficial Singer y Brother, kits de 32 piezas y teflón",
      "Compatibilidad exacta de bobinas Clase 15, 15J y 66",
    ],
  },
  {
    id: "hilos-de-costura",
    name: "Hilos de Coser, Bordar y Remallar",
    shortName: "Hilos de Costura",
    badge: "Gütermann · Coats · Madeira · Tex/Wt",
    icon: "🧶",
    description:
      "Comparativas de hilos que no sueltan pelusa ni se rompen (Gütermann Coselotodo y Mara, Coats Moon, Madeira, New brothread) y tablas de calibración Tex/Wt para emparejar cada hilo con su aguja.",
    metaDescription:
      "Mejores hilos de coser, conos overlock e hilos de bordar Gütermann, Coats Moon, Madeira y New brothread, más tablas de grosor Tex y Wt.",
    heroIntro:
      "La calidad del hilo determina la tensión estable, la limpieza interna del canillero y la durabilidad real de las costuras tras decenas de lavados.",
    pillarHighlights: [
      "Equivalencias de calibres Tex, Wt, No. y Denier con la aguja adecuada",
      "Gütermann Coselotodo y Mara 30/100 frente a Coats Moon y Madeira",
      "Hilo torzal denim, hilo elástico shirring, metálico y conos overlock",
    ],
  },
  {
    id: "tijeras-y-corte-textil",
    name: "Tijeras de Sastre, Cúters Rotativos y Bases de Corte",
    shortName: "Tijeras y Corte",
    badge: "Fiskars · Kai · Gingher · Olfa · 3 Claveles",
    icon: "✂️",
    description:
      "Análisis de tijeras de modista y sastre forjadas, cúters rotativos de 45 mm y 28 mm, tapetes autocicatrizantes y técnicas profesionales para cortar seda, punto, terciopelo y tela al bies sin errores.",
    metaDescription:
      "Mejores tijeras de costura Kai, Fiskars, Gingher y 3 Claveles, cúters rotativos Olfa y bases autocicatrizantes, más técnicas de corte textil.",
    heroIntro:
      "Una prenda bien cosida empieza en la mesa de corte: filo limpio en acero de calidad, dirección exacta del hilo y herramientas ergonómicas.",
    pillarHighlights: [
      "Comparativa Kai 7230/N5210 vs Fiskars RazorEdge vs Gingher vs 3 Claveles",
      "Cúters rotativos Olfa 45 mm, bases A1/A2 y reglas acrílicas de patchwork",
      "Corte al hilo, al bies continuo, telas resbaladizas y afilado correcto",
    ],
  },
  {
    id: "planchado-merceria-y-taller",
    name: "Planchado de Costura, Mercería, Medición y Taller",
    shortName: "Planchado y Taller",
    badge: "Rowenta · Oliso · Clover · Prym",
    icon: "📐",
    description:
      "Planchas de vapor de precisión para confección, mini planchas de patchwork, pinzas Wonder Clips, alfileres de vidrio, maniquíes ajustables, lámparas lupa LED y técnicas de planchado sartorial.",
    metaDescription:
      "Planchas de costura Rowenta y Oliso, pinzas Clover Wonder Clips, maniquíes ajustables, marcadores textiles y organización profesional de taller.",
    heroIntro:
      "El planchado en costura (presionar sin arrastrar con almohadilla Tailor's Ham y clapper) y la iluminación correcta marcan la diferencia entre un acabado casero y uno de boutique.",
    pillarHighlights: [
      "Planchas Rowenta Steam Force y Oliso TG1600 / M3Pro para costura",
      "Clover Wonder Clips, alfileres cabeza de vidrio y marcadores térmicos",
      "Maniquíes ajustables, ergonomía de taller e iluminación CRI 95+",
    ],
  },
  {
    id: "patronaje-entretelas-y-kits",
    name: "Patronaje, Entretelas, Broches Snaps y Kits de Costura",
    shortName: "Patronaje y Entretelas",
    badge: "Prym Vario · Vlieseline · KAM Snaps",
    icon: "📏",
    description:
      "Guías y comparativas de entretelas termoadhesivas Vlieseline y Pellon, alicates Prym Vario Creative Tool, broches KAM Snaps, papel de patronaje, reglas curvas y técnicas esenciales de confección y arreglos.",
    metaDescription:
      "Guía de entretelas Vlieseline/Pellon, alicates Prym Vario, broches KAM Snaps, papel y reglas de patronaje, kits de costura y técnicas de confección.",
    heroIntro:
      "Desde fusionar entretelas sin burbujas hasta instalar broches metálicos, coger bajos originales de vaqueros y calcular metraje y costos para tu emprendimiento textil.",
    pillarHighlights: [
      "Prym Vario Creative Tool y KAM Snaps T5 para ropa infantil y bolsos",
      "Códigos de entretelas Vlieseline H250, G700, Decovil y Pellon",
      "Costura francesa, costura inglesa, bajos de jean y cálculo de metraje",
    ],
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
