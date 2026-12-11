/* Datos de ejemplo del prototipo. Siguen las entidades del JTBD-01
   (Pieza, Marca, Tipo de pieza, Estilo) descritas en docs/. */

export type Estilo = "Nórdico" | "Mid-century" | "Contemporáneo" | "Industrial";
export type Subtipo = "Sofás modulares" | "Chaise longues" | "Sofás cama" | null;
export type Material = "Lana" | "Bouclé" | "Lino" | "Piel" | "Terciopelo" | "Algodón";
export type Color = "Gris" | "Beige" | "Verde" | "Azul" | "Marrón" | "Blanco roto";

export type Pieza = {
  id: string;
  nombre: string;
  marca: string;
  subtipo: Subtipo;
  estilo: Estilo;
  material: Material;
  color: Color;
  ancho: number; // cm
  fondo: number;
  alto: number;
  precio: number; // € con envío
  imagen: string;
  relevancia: number;
};

export type Marca = {
  nombre: string;
  pais: string;
  piezas: number;
  rango: "Media" | "Media-alta" | "Alta";
  estilo: string;
};

export const MARCAS: Marca[] = [
  { nombre: "HAY", pais: "Dinamarca", piezas: 210, rango: "Media-alta", estilo: "estilo nórdico" },
  { nombre: "Muuto", pais: "Dinamarca", piezas: 124, rango: "Media-alta", estilo: "estilo nórdico" },
  { nombre: "&Tradition", pais: "Dinamarca", piezas: 98, rango: "Alta", estilo: "mismo rango de precio" },
  { nombre: "NORWAY", pais: "Noruega", piezas: 57, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Lindeby", pais: "Suecia", piezas: 46, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Solvik", pais: "Suecia", piezas: 38, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Fjordform", pais: "Noruega", piezas: 29, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Hygge & Co", pais: "Dinamarca", piezas: 41, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Vestby", pais: "Noruega", piezas: 22, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Kvist", pais: "Suecia", piezas: 35, rango: "Media-alta", estilo: "estilo nórdico" },
  { nombre: "Ålund", pais: "Suecia", piezas: 18, rango: "Media", estilo: "estilo nórdico" },
  { nombre: "Tind", pais: "Finlandia", piezas: 27, rango: "Media-alta", estilo: "estilo nórdico" },
];

const img = (n: number) => `./img/piezas/sofa-${n}.jpg`;

type Fila = [string, string, Subtipo, Estilo, Material, Color, number, number, number, number, number];

// nombre, marca, subtipo, estilo, material, color, ancho, fondo, alto, precio, imagen
const FILAS: Fila[] = [
  // Las 12 piezas de la pantalla «01 Resultados sofá» de Figma, en su orden
  ["Mags Soft, sofá de 3 plazas", "HAY", null, "Nórdico", "Lana", "Gris", 228, 95, 67, 2450, 1],
  ["Outline, sofá de 2 plazas", "Muuto", null, "Nórdico", "Lana", "Verde", 200, 84, 71, 2890, 5],
  ["Develius, sofá modular", "&Tradition", "Sofás modulares", "Nórdico", "Bouclé", "Beige", 224, 94, 72, 2990, 3],
  ["Sofá Lind 3 plazas", "Lindeby", null, "Nórdico", "Lino", "Beige", 214, 92, 80, 1290, 2],
  ["Sofá Vik bouclé", "Solvik", null, "Nórdico", "Bouclé", "Blanco roto", 190, 88, 76, 1590, 3],
  ["Sofá Fjord 2 plazas", "Fjordform", null, "Nórdico", "Terciopelo", "Azul", 180, 90, 74, 990, 7],
  ["Sofá Hav lino", "Hygge & Co", "Chaise longues", "Nórdico", "Lino", "Beige", 210, 90, 82, 1150, 2],
  ["Sofá cama Nord", "NORWAY", "Sofás cama", "Nórdico", "Algodón", "Gris", 205, 95, 85, 1390, 1],
  ["Quilton, sofá de 2 plazas", "HAY", "Sofás modulares", "Nórdico", "Terciopelo", "Azul", 196, 94, 70, 2750, 7],
  ["Rest, sofá de 3 plazas", "Muuto", "Sofás modulares", "Nórdico", "Lana", "Beige", 226, 94, 72, 2980, 4],
  ["Sofá Molle", "Lindeby", "Chaise longues", "Nórdico", "Bouclé", "Blanco roto", 170, 85, 78, 790, 3],
  ["Sofá Ebba roble", "Solvik", "Sofás cama", "Nórdico", "Lino", "Beige", 186, 82, 80, 1090, 2],
  // Resto de resultados (página 2)
  ["Sofá Ask modular", "Vestby", "Sofás modulares", "Nórdico", "Lana", "Gris", 220, 92, 74, 2190, 1],
  ["Sofá Björk", "Kvist", "Sofás modulares", "Nórdico", "Bouclé", "Beige", 216, 90, 72, 2590, 3],
  ["Sofá Sund 3 plazas", "Ålund", "Sofás modulares", "Nórdico", "Lino", "Gris", 212, 88, 78, 1490, 2],
  ["Sofá Tove chaise longue", "Tind", "Chaise longues", "Nórdico", "Terciopelo", "Verde", 228, 95, 76, 2290, 5],
  ["Sofá Fjell", "Fjordform", "Sofás modulares", "Nórdico", "Lana", "Azul", 230, 95, 70, 2490, 7],
  ["Sofá cama Hygge", "Hygge & Co", "Sofás cama", "Nórdico", "Algodón", "Beige", 200, 92, 84, 1190, 4],
  ["Sofá Lyng chaise longue", "NORWAY", "Chaise longues", "Nórdico", "Lino", "Beige", 225, 94, 80, 1690, 2],
  ["Sofá Vinter", "Vestby", "Chaise longues", "Nórdico", "Bouclé", "Blanco roto", 218, 93, 74, 1890, 3],
  ["Sofá cama Strand", "Kvist", "Sofás cama", "Nórdico", "Algodón", "Gris", 196, 90, 82, 1290, 1],
  ["Sofá Ro modular", "Tind", "Sofás modulares", "Nórdico", "Lana", "Gris", 224, 95, 70, 2850, 1],
  ["Sofá Elv", "Ålund", "Chaise longues", "Nórdico", "Piel", "Marrón", 222, 94, 78, 2690, 4],
  ["Sofá Dagg 2 plazas", "Lindeby", "Sofás modulares", "Nórdico", "Lino", "Beige", 176, 86, 76, 990, 2],
  ["Sofá cama Lys", "Solvik", "Sofás cama", "Nórdico", "Lino", "Blanco roto", 194, 92, 84, 1150, 3],
  ["Sofá Haga chaise longue", "Hygge & Co", "Chaise longues", "Nórdico", "Terciopelo", "Verde", 226, 95, 74, 1790, 5],
  ["Sofá Mjuk modular", "Muuto", "Sofás modulares", "Nórdico", "Bouclé", "Beige", 228, 95, 68, 2950, 3],
  ["Sofá Sten", "NORWAY", "Sofás modulares", "Nórdico", "Lana", "Gris", 210, 90, 72, 1590, 1],
  ["Sofá Is chaise longue", "Kvist", "Chaise longues", "Nórdico", "Piel", "Marrón", 224, 94, 80, 2790, 4],
  ["Sofá cama Fura", "Vestby", "Sofás cama", "Nórdico", "Algodón", "Verde", 198, 90, 82, 1090, 5],
  ["Sofá Palette", "&Tradition", "Chaise longues", "Nórdico", "Lino", "Beige", 229, 94, 72, 2990, 2],
  // Fuera de los filtros iniciales (otro estilo, más caros o que no caben)
  ["Sofá Chester", "Kvist", null, "Contemporáneo", "Piel", "Marrón", 220, 92, 76, 3490, 4],
  ["Sofá Nyhavn", "&Tradition", "Sofás modulares", "Nórdico", "Lana", "Gris", 260, 105, 70, 4290, 1],
  ["Sofá Eames 1956", "Tind", null, "Mid-century", "Piel", "Marrón", 210, 90, 78, 2890, 4],
  ["Sofá Loft", "Ålund", null, "Industrial", "Piel", "Marrón", 200, 92, 80, 1890, 4],
  ["Sofá Ola modular", "HAY", "Sofás modulares", "Nórdico", "Bouclé", "Beige", 300, 160, 68, 5590, 3],
  ["Sofá Terra", "Hygge & Co", null, "Contemporáneo", "Terciopelo", "Verde", 214, 92, 76, 1990, 5],
];

export const PIEZAS: Pieza[] = FILAS.map(
  ([nombre, marca, subtipo, estilo, material, color, ancho, fondo, alto, precio, imagen], i) => ({
    id: `p${i + 1}`,
    nombre, marca, subtipo, estilo, material, color, ancho, fondo, alto, precio,
    imagen: img(imagen),
    relevancia: i,
  }),
);

export const ESTILOS: Estilo[] = ["Nórdico", "Mid-century", "Contemporáneo", "Industrial"];
export const MATERIALES: Material[] = ["Lana", "Bouclé", "Lino", "Piel", "Terciopelo", "Algodón"];
export const COLORES: Color[] = ["Gris", "Beige", "Verde", "Azul", "Marrón", "Blanco roto"];
export const SUBTIPOS: Exclude<Subtipo, null>[] = ["Sofás modulares", "Chaise longues", "Sofás cama"];

export const POR_PAGINA = 24;

export const formatoPrecio = (n: number) =>
  new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0, useGrouping: "always" }).format(n) + " €";
