/**
 * ENKMINA2 SHOP - Catálogo de zapatillas
 *
 * Elegido de "Los más vendidos" de Amazon.es el 01-12-2026, edición de Navidad (revisar cada mes).
 * Cada producto guarda sus ASIN por versión: hombre, mujer o unisex.
 * Los enlaces a Amazon.es se generan en app.js con amazonUrl(asin).
 * No se guardan precios, valoraciones ni fotos de Amazon.
 * ambientImage: imagen de ambiente generada con IA (sin marcas); si no carga,
 * se muestra la tarjeta de color de la marca.
 */

// Fecha de la consulta de las listas, para los badges
const LISTAS_FECHA = "dic. 2026";

const PRODUCTS_DATA = [
  // ---------------- RUNNING ----------------
  {
    id: 1,
    name: "Galaxy 8",
    brand: "adidas",
    categories: ["running", "novedades"],
    asins: { hombre: "B0FW3S4RS2", mujer: "B0FT34NRT8" },
    ambientImage: "img/ambiente/galaxy-8.webp",
    ambientAlt: "Pareja corriendo por un paseo marítimo al amanecer",
    badge: `Nº 1 en running · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de adidas. Sucesora de la Galaxy 7. Es la nº 1 en las listas de running de hombre y de mujer de Amazon.es."
  },
  {
    id: 2,
    name: "Runfalcon 6",
    brand: "adidas",
    categories: ["running", "novedades"],
    asins: { hombre: "B0FW7VC98Z", mujer: "B0FXMHY6TT" },
    ambientImage: "img/ambiente/runfalcon-6.webp",
    ambientAlt: "Pareja trotando en una pista de atletismo por la mañana",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de adidas. Sucesora de la Runfalcon 5. Está en el top 3 de running de hombre y de mujer de Amazon.es."
  },
  {
    id: 3,
    name: "Duramo SL 2",
    brand: "adidas",
    categories: ["running"],
    asins: { hombre: "B0CYTFH5X8", mujer: "B0CYTB7TXW" },
    ambientImage: "img/ambiente/duramo-sl-2.webp",
    ambientAlt: "Pareja corriendo por una calle de ciudad al anochecer",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de adidas para correr en carretera. Está en el top 10 de running de hombre y de mujer de Amazon.es."
  },
  {
    id: 4,
    name: "Gel-Contend 10",
    brand: "Asics",
    categories: ["running"],
    asins: { hombre: "B0G44ZG67G", mujer: "B0H4WGL936" },
    ambientImage: "img/ambiente/gel-contend-10.webp",
    ambientAlt: "Pareja corriendo por un parque en otoño",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Asics. Está en la lista de running de mujer de Amazon.es."
  },
  {
    id: 5,
    name: "Charged Surge 4",
    brand: "Under Armour",
    categories: ["running"],
    asins: { hombre: "B0BZXMVK68", mujer: "B0BZXL5TTB" },
    ambientImage: "img/ambiente/charged-surge-4.webp",
    ambientAlt: "Pareja corriendo por un puente de la ciudad al amanecer",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Under Armour para correr en carretera. Es la nº 2 de running de mujer y está en el top 10 de hombre de Amazon.es."
  },
  {
    id: 6,
    name: "Gel-Nimbus 28",
    brand: "Asics",
    categories: ["running", "novedades"],
    asins: { hombre: "B0G44Z9CFK", mujer: "B0G2MKYSK2" },
    ambientImage: "img/ambiente/gel-nimbus-28.webp",
    ambientAlt: "Hombre corriendo junto a un río en una mañana fría de invierno",
    badge: `Idea para regalar · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Asics con mucha amortiguación. Está en el top 10 de running de mujer y en la lista de hombre de Amazon.es."
  },

  // ---------------- URBANO ----------------
  {
    id: 7,
    name: "Uno Stand On Air",
    brand: "Skechers",
    categories: ["urbano"],
    asins: { hombre: "B07NP9NFNR", mujer: "B07H5X7RH5" },
    ambientImage: "img/ambiente/uno-stand-on-air.webp",
    ambientAlt: "Pareja paseando por una calle europea en invierno, él con zapatillas blancas y ella con negras",
    badge: `Nº 1 en Moda · Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de Skechers con cámara de aire. Es el producto nº 1 de toda la sección de Moda de Amazon.es y la nº 1 en zapatillas casual de hombre."
  },
  {
    id: 8,
    name: "VL Court 3.0",
    brand: "adidas",
    categories: ["urbano"],
    asins: { hombre: "B0CKLX4612", mujer: "B0C59CXZVX" },
    ambientImage: "img/ambiente/vl-court-3.webp",
    ambientAlt: "Pareja vestida de blanco paseando por una calle empedrada del casco antiguo",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de calle de adidas con estilo de pista clásico. Está en el top 10 de zapatillas de hombre y de mujer de Amazon.es."
  },
  {
    id: 9,
    name: "Smash 3.0 L",
    brand: "Puma",
    categories: ["urbano"],
    asins: { unisex: "B09YXPM5BJ" },
    ambientImage: "img/ambiente/smash-3-l.webp",
    ambientAlt: "Joven sentado en unas escaleras de la ciudad",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de Puma, de estilo clásico. Está en la lista de zapatillas de hombre de Amazon.es."
  },
  {
    id: 10,
    name: "Club II Era",
    brand: "Puma",
    categories: ["urbano"],
    asins: { unisex: "B0CKJK36MD" },
    ambientImage: "img/ambiente/club-ii-era.webp",
    ambientAlt: "Tres amigos riendo sentados en unas escaleras de la ciudad",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de Puma de inspiración retro. Está en la lista de zapatillas de hombre de Amazon.es."
  },
  {
    id: 11,
    name: "Graceful – Get Connected",
    brand: "Skechers",
    categories: ["urbano"],
    asins: { mujer: "B01M01K39E" },
    ambientImage: "img/ambiente/graceful.webp",
    ambientAlt: "Mujer paseando por un parque verde de la ciudad",
    badge: `Nº 1 en zapatillas mujer · ${LISTAS_FECHA}`,
    description: "Zapatilla de Skechers. Es la nº 1 de la lista de zapatillas de mujer de Amazon.es."
  },
  {
    id: 12,
    name: "Breaknet Sleek",
    brand: "adidas",
    categories: ["urbano"],
    asins: { mujer: "B0FT3XYNNW" },
    ambientImage: "img/ambiente/breaknet-sleek.webp",
    ambientAlt: "Mujer cruzando un paso de peatones",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de adidas. Es la nº 2 de zapatillas de mujer de Amazon.es."
  },

  // ---------------- BALONCESTO ----------------
  {
    id: 13,
    name: "Own The Game 3",
    brand: "adidas",
    categories: ["baloncesto"],
    asins: { hombre: "B0CKY1FL9G" },
    ambientImage: "img/ambiente/own-the-game-3.webp",
    ambientAlt: "Hombre sonriente con el balón en una pista cubierta",
    badge: `Nº 1 en baloncesto · ${LISTAS_FECHA}`,
    description: "Zapatilla de baloncesto de adidas. Es la nº 1 de la lista de baloncesto de hombre de Amazon.es."
  },
  {
    id: 14,
    name: "Court Vision Low Next Nature",
    brand: "Nike",
    categories: ["baloncesto", "urbano"],
    asins: { hombre: "B0983LCM84", mujer: "B0D6YT83HP" },
    ambientImage: "img/ambiente/court-vision-low.webp",
    ambientAlt: "Hombre junto a una pista de baloncesto con el balón bajo el brazo",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de Nike de inspiración baloncesto, muy usada como zapatilla urbana. Es la nº 2 de baloncesto de hombre y está en el top 10 de mujer de Amazon.es."
  },
  {
    id: 15,
    name: "Court Pro 3",
    brand: "Puma",
    categories: ["baloncesto"],
    asins: { unisex: "B0FV8QQKLP" },
    ambientImage: "img/ambiente/court-pro-3.webp",
    ambientAlt: "Mujer preparada para jugar en una pista cubierta de madera",
    badge: `Top ventas Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de baloncesto de Puma. Está en el top 10 de la lista de baloncesto de hombre de Amazon.es."
  },
  {
    id: 16,
    name: "Go Walk Flex – Grand Entry Slip-In",
    brand: "Skechers",
    categories: ["urbano", "novedades"],
    asins: { mujer: "B0C76PMMRK" },
    ambientImage: "img/ambiente/go-walk-flex.webp",
    ambientAlt: "Mujer paseando por una calle con luces de Navidad",
    badge: `Idea para regalar · ${LISTAS_FECHA}`,
    description: "Zapatilla de Skechers para caminar, que se pone sin manos ni cordones. Está en el top 10 de zapatillas de mujer de Amazon.es."
  },
  // ---------------- NOVEDADES AMAZON.ES (07-12-2026) ----------------
  {
    id: 17,
    name: "Lite Racer 4.0",
    brand: "adidas",
    categories: ["running", "novedades"],
    asins: { hombre: "B0CKRZZPYK", mujer: "B0CYTG9CVN" },
    ambientImage: "img/ambiente/lite-racer.webp",
    ambientAlt: "Pareja corriendo por un paseo junto al río en una ciudad española",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla ligera de adidas para correr y para el día a día. Está en las novedades de running de hombre y de mujer de Amazon.es."
  },
  {
    id: 18,
    name: "Run Defy",
    brand: "Nike",
    categories: ["running", "novedades"],
    asins: { hombre: "B0DYL2MXM3", mujer: "B0GPWPWY1G" },
    ambientImage: "img/ambiente/run-defy.webp",
    ambientAlt: "Hombre con sudadera gris, gorra negra y bandolera por la ciudad",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Nike para carretera. La de mujer está en las novedades de running de Amazon.es y la de hombre en los más vendidos."
  },
  {
    id: 19,
    name: "Gel-Cumulus 28",
    brand: "Asics",
    categories: ["running", "novedades"],
    asins: { hombre: "B0F8VGPH91", mujer: "B0H4MJ52ZD" },
    ambientImage: "img/ambiente/gel-cumulus-28.webp",
    ambientAlt: "Pareja corriendo por un parque en otoño",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Asics con mucha amortiguación. Está en las novedades de running de hombre y de mujer de Amazon.es."
  },
  {
    id: 20,
    name: "Gel-Kayano 33",
    brand: "Asics",
    categories: ["running", "novedades"],
    asins: { hombre: "B0G44M2M7P" },
    ambientImage: "img/ambiente/gel-kayano-33.webp",
    ambientAlt: "Hombre corriendo por un paseo marítimo al amanecer",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "La zapatilla de running de Asics con más estabilidad, en su versión nueva. Está en las novedades de running de hombre de Amazon.es."
  },
  {
    id: 21,
    name: "Adizero SL2",
    brand: "adidas",
    categories: ["running", "novedades"],
    asins: { hombre: "B0FRN1PYG2" },
    ambientImage: "img/ambiente/adizero-sl2.webp",
    ambientAlt: "Corredor entrenando en una pista de atletismo",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de adidas para correr rápido y entrenar. Está en las novedades de running de hombre de Amazon.es."
  },
  {
    id: 22,
    name: "Glycerin 23",
    brand: "Brooks",
    categories: ["running", "novedades"],
    asins: { mujer: "B0FXMWSK8Z" },
    ambientImage: "img/ambiente/glycerin-23.webp",
    ambientAlt: "Tres amigas con abrigos largos y sudaderas paseando por Milán",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Brooks muy amortiguada, para correr cómoda. Está en las novedades de running de mujer de Amazon.es."
  },
  {
    id: 23,
    name: "Arahi 9",
    brand: "Hoka",
    categories: ["running", "novedades"],
    asins: { mujer: "B0FXDTN9ZM" },
    ambientImage: "img/ambiente/arahi-9.webp",
    ambientAlt: "Tres amigas con chaquetas acolchadas paseando por el mar en invierno",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de running de Hoka con suela gruesa y estable. Está en las novedades de running de mujer de Amazon.es."
  },
  {
    id: 24,
    name: "Grand Court Base 00s",
    brand: "adidas",
    categories: ["urbano", "novedades"],
    asins: { hombre: "B0D31V7S32", mujer: "B0DK524Q42" },
    ambientImage: "img/ambiente/grand-court-base-00s.webp",
    ambientAlt: "Pareja paseando por una plaza de un pueblo español",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de adidas de estilo retro. Es la primera de las novedades de zapatillas de hombre de Amazon.es."
  },
  {
    id: 25,
    name: "Barreda",
    brand: "adidas",
    categories: ["urbano", "novedades"],
    asins: { hombre: "B0F337PRT8", mujer: "B0GV4X46FF" },
    ambientImage: "img/ambiente/barreda.webp",
    ambientAlt: "Hombre con chaqueta de cuero y bufanda en una terraza de París",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de adidas de perfil bajo y aire retro. Está en las novedades de zapatillas de hombre y de mujer de Amazon.es."
  },
  {
    id: 26,
    name: "327",
    brand: "New Balance",
    categories: ["urbano", "novedades"],
    asins: { hombre: "B0BHTDQSDJ", mujer: "B0D54N3YCL" },
    ambientImage: "img/ambiente/nb-327.webp",
    ambientAlt: "Pareja con café paseando por una calle de tiendas",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de New Balance de estilo años 70. Está en las novedades de zapatillas de hombre y de mujer de Amazon.es."
  },
  {
    id: 27,
    name: "237",
    brand: "New Balance",
    categories: ["urbano", "novedades"],
    asins: { hombre: "B0F4LT8JQ5", mujer: "B09YBW4SW2" },
    ambientImage: "img/ambiente/nb-237.webp",
    ambientAlt: "Pareja con abrigos paseando por un mercado de Nueva York",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de New Balance, cómoda para el día a día. Está en las novedades de zapatillas de hombre y de mujer de Amazon.es."
  },
  {
    id: 28,
    name: "Campo",
    brand: "Veja",
    categories: ["urbano", "novedades"],
    asins: { hombre: "B088Q2C4K4", mujer: "B0BMXM7KT9" },
    ambientImage: "img/ambiente/veja-campo.webp",
    ambientAlt: "Pareja elegante cruzando una plaza de París",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla urbana de piel de la marca francesa Veja. Está en las novedades de zapatillas de hombre y de mujer de Amazon.es."
  },
  {
    id: 29,
    name: "Chuck Taylor All Star Move Platform",
    brand: "Converse",
    categories: ["urbano", "novedades"],
    asins: { mujer: "B08CZLCHY6" },
    ambientImage: "img/ambiente/converse-platform.webp",
    ambientAlt: "Tres amigas con chaquetas de cuero en una calle de Nueva York",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "La clásica Converse de piel con plataforma. Está en las novedades de zapatillas de mujer de Amazon.es."
  },
  {
    id: 30,
    name: "Harden Volume 10",
    brand: "adidas",
    categories: ["baloncesto", "novedades"],
    asins: { hombre: "B0GX788CJZ" },
    ambientImage: "img/ambiente/harden-volume-10.webp",
    ambientAlt: "Jugador botando el balón en una pista exterior",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de baloncesto de adidas, de la línea de James Harden. Está en las novedades de baloncesto de hombre de Amazon.es."
  },
  {
    id: 31,
    name: "MB.06",
    brand: "Puma",
    categories: ["baloncesto", "novedades"],
    asins: { unisex: "B0HKNG3MNQ" },
    ambientImage: "img/ambiente/mb-06.webp",
    ambientAlt: "Chico con sudadera morada y mochila en una pista de baloncesto",
    badge: `Novedad Amazon.es · ${LISTAS_FECHA}`,
    description: "Zapatilla de baloncesto de Puma, de la línea de LaMelo Ball. Está en las novedades de baloncesto de Amazon.es."
  }
];

// Producto de la tarjeta destacada de la portada
const HERO_PRODUCT_ID = 1;

// Marcas disponibles
const AVAILABLE_BRANDS = ["Todas", "adidas", "Nike", "Puma", "Asics", "New Balance", "Skechers", "Under Armour", "Brooks", "Hoka", "Veja", "Converse"];

// Colores de la tarjeta propia de cada marca (degradado)
const BRAND_COLORS = {
  "adidas": ["#111827", "#475569"],
  "Nike": ["#ea580c", "#9a3412"],
  "Puma": ["#dc2626", "#7f1d1d"],
  "Asics": ["#1d4ed8", "#1e3a8a"],
  "Skechers": ["#0284c7", "#1e3a8a"],
  "Under Armour": ["#334155", "#020617"],
  "New Balance": ["#9ca3af", "#374151"],
  "Brooks": ["#1e40af", "#0f172a"],
  "Hoka": ["#0ea5e9", "#1e3a8a"],
  "Veja": ["#a16207", "#422006"],
  "Converse": ["#111111", "#3f3f46"]
};

// Categorías disponibles
const AVAILABLE_CATEGORIES = [
  { id: "todas", label: "Todas las zapatillas" },
  { id: "novedades", label: "Novedades" },
  { id: "running", label: "Running" },
  { id: "baloncesto", label: "Baloncesto" },
  { id: "urbano", label: "Estilo Urbano" }
];

// Compatibilidad con entorno navegador y Node.js para testing
if (typeof window !== "undefined") {
  window.PRODUCTS_DATA = PRODUCTS_DATA;
  window.AVAILABLE_BRANDS = AVAILABLE_BRANDS;
  window.AVAILABLE_CATEGORIES = AVAILABLE_CATEGORIES;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUCTS_DATA, AVAILABLE_BRANDS, AVAILABLE_CATEGORIES, BRAND_COLORS, HERO_PRODUCT_ID };
}
