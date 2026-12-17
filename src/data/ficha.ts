import { PIEZAS, type Pieza } from "./catalogo";

/* Datos de la ficha de pieza (JTBD-02 «Confiar en la calidad»).
   Entidades: Pieza (+ diseñador, año, origen, garantía, devolución), Material,
   Composición (Pieza × Material: parte, acabado) y Opinión (compra_verificada).
   La pieza p1 (Mags Soft) lleva los textos exactos de la pantalla de Figma
   «01 · Ficha de pieza» (148:453); el resto se genera de forma estable a partir del catálogo. */

export type Durabilidad = "alta" | "media";
export type Composicion = {
  parte: "Estructura" | "Tapizado" | "Patas" | "Cojines";
  material: string;
  durabilidad: Durabilidad;
  certificado: string;
  cuidados: string;
  imagen: string;
};

export type Uso = "Menos de 6 meses de uso" | "De 6 a 12 meses de uso" | "Más de 1 año de uso";
export type Opinion = {
  id: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
  titulo: string;
  texto: string;
  autor: string;
  ciudad: string;
  fecha: string; // ISO yyyy-mm
  uso: Uso;
  fotos: string[];
  util: number;
  verificada: true;
};

export type Foto = { src: string; alt: string; detalle?: boolean };

export type Ficha = {
  pieza: Pieza;
  disenador: string;
  disenadorNota: string;
  ano: number;
  origenPais: string;
  origenNota: string;
  historia: string;
  garantiaAnos: number;
  garantiaNota: string;
  devolucionNota: string;
  certificaciones: string;
  certificacionesNota: string;
  fotos: Foto[];
  composicion: Composicion[];
  opiniones: Opinion[];
  alturaAsiento: number | null;
  peso: number | null;
};

const IMG = "./img/ficha/";

// Hash estable para que cada pieza tenga siempre los mismos datos
function semilla(texto: string) {
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const DISENADORES = [
  ["Andreas Engesvik", "Diseñador noruego"], ["Ingrid Halvorsen", "Diseñadora noruega"], ["Mikkel Strand", "Diseñador danés"],
  ["Elin Bergqvist", "Diseñadora sueca"], ["Sofie Lindholm", "Diseñadora danesa"], ["Aino Virtanen", "Diseñadora finlandesa"],
  ["Jonas Ek", "Diseñador sueco"], ["Studio Fjäll", "Estudio sueco"],
] as const;

const FABRICA = [
  ["Lituania", "Taller semiartesanal con madera de Europa del norte."],
  ["Portugal", "Taller familiar de tapicería en Paços de Ferreira."],
  ["Polonia", "Fábrica con certificación FSC y energía renovable."],
  ["Dinamarca", "Taller propio de la marca en Jutlandia."],
  ["Suecia", "Fábrica de la marca en Småland, cuna del mueble sueco."],
] as const;

const TAPIZADOS: Record<Pieza["material"], Omit<Composicion, "parte">> = {
  Bouclé: { material: "Bouclé, 90 % lana y 10 % poliamida", durabilidad: "alta", certificado: "OEKO-TEX", cuidados: "aspirar con cepillo suave; limpieza en seco.", imagen: IMG + "tejido.jpg" },
  Lana: { material: "Lana virgen, 100 % lana", durabilidad: "alta", certificado: "OEKO-TEX", cuidados: "aspirar con cepillo suave; quitar manchas con agua fría.", imagen: IMG + "tejido.jpg" },
  Lino: { material: "Lino lavado, 100 % lino europeo", durabilidad: "media", certificado: "European Flax", cuidados: "las fundas se lavan a 30 °C; no usar secadora.", imagen: IMG + "tejido.jpg" },
  Piel: { material: "Piel de vacuno curtida al vegetal", durabilidad: "alta", certificado: "LWG", cuidados: "hidratar dos veces al año; evitar el sol directo.", imagen: IMG + "madera.jpg" },
  Terciopelo: { material: "Terciopelo, 100 % poliéster reciclado", durabilidad: "media", certificado: "GRS", cuidados: "cepillar a favor del pelo; limpieza en seco.", imagen: IMG + "tejido.jpg" },
  Algodón: { material: "Algodón orgánico, 100 % algodón", durabilidad: "media", certificado: "GOTS", cuidados: "las fundas se lavan a 30 °C.", imagen: IMG + "tejido.jpg" },
};

/* ---------- Opiniones ---------- */
const PRIMERAS_MAGS: Opinion[] = [
  { id: "o1", estrellas: 5, titulo: "Sigue como el primer día", texto: "Lo compramos hace año y medio con dos niños pequeños. El bouclé no ha hecho bolitas y la estructura no cruje. Llegó bien embalado y el montaje fue sencillo.", autor: "Marta G.", ciudad: "Valencia", fecha: "2026-03", uso: "Más de 1 año de uso", fotos: [IMG + "opinion-1.jpg", IMG + "opinion-2.jpg", IMG + "opinion-3.jpg"], util: 12, verificada: true },
  { id: "o2", estrellas: 4, titulo: "Firme al principio, cómodo al mes", texto: "Los cojines son firmes las primeras semanas; luego ceden y quedan muy cómodos. Las costuras están muy bien rematadas.", autor: "Jordi P.", ciudad: "Barcelona", fecha: "2026-01", uso: "De 6 a 12 meses de uso", fotos: [], util: 8, verificada: true },
  { id: "o3", estrellas: 5, titulo: "Mejor en persona que en las fotos", texto: "No conocía la marca y me daba miedo. La madera es maciza de verdad y el color del tejido es igual al de la web.", autor: "Lucía R.", ciudad: "Madrid", fecha: "2025-11", uso: "Menos de 6 meses de uso", fotos: [IMG + "opinion-3.jpg", IMG + "opinion-2.jpg", IMG + "opinion-1.jpg"], util: 5, verificada: true },
];

const TEXTOS: Record<number, [string, string][]> = {
  5: [
    ["Justo lo que buscaba", "Cabe al milímetro en el hueco del salón. Las medidas de la ficha son exactas, y eso no pasa en todas las tiendas."],
    ["Calidad que se nota", "Se nota que la madera es buena: no se mueve nada. El tejido es suave y no suelta pelusa."],
    ["Entrega impecable", "Me avisaron del día y la hora, lo subieron a un cuarto sin ascensor y se llevaron el embalaje."],
    ["Merece lo que cuesta", "Dudaba por el precio, pero comparado con otros sofás que he tenido, este se ve mucho más sólido."],
    ["Muy cómodo para siestas", "El fondo es generoso y los cojines del respaldo recogen bien la espalda."],
    ["Fácil de limpiar", "Le cayó vino tinto y salió con agua fría y un paño. Muy tranquila con eso."],
  ],
  4: [
    ["Bonito, pero tardó", "El sofá es precioso y cómodo. Le quito una estrella porque la entrega tardó una semana más de lo previsto."],
    ["Buen sofá, patas mejorables", "Todo bien salvo las patas, que marcan un poco el parqué. Les he puesto fieltros."],
    ["Color algo más claro", "El tejido es algo más claro que en mi pantalla. Aun así, encaja muy bien en casa."],
  ],
  3: [
    ["Correcto sin más", "Está bien hecho, pero para mi gusto el asiento es demasiado firme incluso después de unos meses."],
    ["Atención mejorable", "El sofá bien, pero tuve que escribir varias veces para saber el día de entrega."],
  ],
  2: [["Llegó con un golpe", "Una pata venía rayada. Me la cambiaron, pero tardaron tres semanas."]],
  1: [["No era para mí", "Lo devolví: es más bajo de lo que esperaba. La recogida gratis funcionó bien, eso sí."]],
};

const NOMBRES = ["Ana", "Carlos", "Nuria", "Pablo", "Elena", "Sergio", "Irene", "Javier", "Clara", "Raúl", "Laura", "Diego", "Paula", "Óscar", "Marina", "Héctor", "Teresa", "Iván", "Alba", "Rubén"];
const INICIALES = "ABCDEFGHLMNPRST";
const CIUDADES = ["Valencia", "Madrid", "Barcelona", "Sevilla", "Bilbao", "Zaragoza", "Málaga", "Gijón", "Murcia", "Valladolid", "Palma", "A Coruña"];
const USOS: Uso[] = ["Menos de 6 meses de uso", "De 6 a 12 meses de uso", "Más de 1 año de uso"];

function generarOpiniones(p: Pieza, azar: () => number): Opinion[] {
  // Mags Soft: 38 opiniones (26 · 8 · 3 · 1 · 0), 14 con fotos, 17 con más de un año, como en Figma
  const reparto = p.id === "p1"
    ? [26, 8, 3, 1, 0]
    : (() => {
        const total = 6 + Math.floor(azar() * 48);
        const buena = 0.5 + azar() * 0.25;
        const c5 = Math.round(total * buena);
        const c4 = Math.round((total - c5) * 0.65);
        const c3 = Math.round((total - c5 - c4) * 0.6);
        const c2 = Math.round((total - c5 - c4 - c3) * 0.7);
        return [c5, c4, c3, c2, total - c5 - c4 - c3 - c2];
      })();

  const lista: Opinion[] = p.id === "p1" ? [...PRIMERAS_MAGS] : [];
  const yaHay = [0, 0, 0, 0, 0];
  lista.forEach((o) => yaHay[5 - o.estrellas]++);

  const fotos = [p.imagen, IMG + "salon.jpg", IMG + "tejido.jpg", IMG + "union.jpg"];
  let n = lista.length;
  reparto.forEach((cuantas, i) => {
    const estrellas = (5 - i) as Opinion["estrellas"];
    for (let k = yaHay[i]; k < cuantas; k++) {
      const [titulo, texto] = TEXTOS[estrellas][k % TEXTOS[estrellas].length];
      const mes = Math.floor(azar() * 24);
      const fecha = new Date(2026, 10 - mes, 1);
      lista.push({
        id: `o${++n}`,
        estrellas,
        titulo,
        texto,
        autor: `${NOMBRES[Math.floor(azar() * NOMBRES.length)]} ${INICIALES[Math.floor(azar() * INICIALES.length)]}.`,
        ciudad: CIUDADES[Math.floor(azar() * CIUDADES.length)],
        fecha: `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`,
        uso: USOS[Math.floor(azar() * 3)],
        fotos: [],
        util: Math.floor(azar() * 5),
        verificada: true,
      });
    }
  });

  // Mags Soft: ajustar a 14 con fotos y 17 de más de un año (como el resumen de Figma)
  if (p.id === "p1") {
    lista.slice(3).forEach((o, i) => {
      if (i < 12) o.fotos = fotos.slice(0, 1 + (i % 3)); // 2 + 12 = 14 con fotos
      o.uso = i % 2 === 0 && i < 32 ? "Más de 1 año de uso" : i % 3 ? "De 6 a 12 meses de uso" : "Menos de 6 meses de uso"; // 1 + 16 = 17
    });
  } else {
    lista.forEach((o) => { if (azar() < 0.35) o.fotos = fotos.slice(0, 1 + Math.floor(azar() * 3)); });
  }
  return lista;
}

const cache = new Map<string, Ficha>();

export function fichaDe(id: string): Ficha | null {
  const p = PIEZAS.find((x) => x.id === id);
  if (!p) return null;
  const guardada = cache.get(id);
  if (guardada) return guardada;

  const azar = semilla(p.id + p.nombre);
  const mags = p.id === "p1";
  const [disenador, nacionalidad] = mags ? DISENADORES[0] : DISENADORES[Math.floor(azar() * DISENADORES.length)];
  const [pais, notaPais] = mags ? FABRICA[0] : FABRICA[Math.floor(azar() * FABRICA.length)];
  const ano = mags ? 2019 : 2012 + Math.floor(azar() * 13);
  const caro = p.precio >= 2000;
  const industrial = p.estilo === "Industrial";
  // Mags Soft: en Figma el tapizado es bouclé (el catálogo del listado lo agrupa como lana)
  const tapizado = mags ? TAPIZADOS["Bouclé"] : TAPIZADOS[p.material];

  const composicion: Composicion[] = [
    { parte: "Estructura", material: caro ? "Madera maciza de haya, aceitada" : "Madera maciza de pino y contrachapado", durabilidad: caro ? "alta" : "media", certificado: "FSC", cuidados: "limpiar con un paño seco; aceitar una vez al año.", imagen: IMG + "madera.jpg" },
    { parte: "Tapizado", ...tapizado },
    industrial
      ? { parte: "Patas", material: "Acero lacado en negro", durabilidad: "alta", certificado: "—", cuidados: "limpiar con un paño húmedo y secar.", imagen: IMG + "union.jpg" }
      : { parte: "Patas", material: caro ? "Roble macizo, aceitado" : "Haya maciza, lacada", durabilidad: "alta", certificado: "FSC", cuidados: "evitar el sol directo y los productos con alcohol.", imagen: IMG + "madera.jpg" },
    { parte: "Cojines", material: caro ? "Espuma HR de alta densidad y plumón" : "Espuma HR de alta densidad", durabilidad: "media", certificado: "CertiPUR", cuidados: "ahuecar a menudo; las fundas se quitan con cremallera.", imagen: IMG + "espuma.jpg" },
  ];

  const ficha: Ficha = {
    pieza: p,
    disenador,
    disenadorNota: `${nacionalidad}; la pieza es de ${ano}.`,
    ano,
    origenPais: pais,
    origenNota: notaPais,
    historia: `${p.marca} diseña en ${mags ? "Copenhague" : "Escandinavia"} y fabrica este sofá en ${pais === "Dinamarca" || pais === "Suecia" ? "su propio taller" : "un taller"} ${mags ? "semiartesanal " : ""}de ${pais}. La estructura se monta y tapiza a mano.`,
    garantiaAnos: caro ? 5 : 3,
    garantiaNota: caro ? "Cubre estructura y muelles; el tapizado, 2 años." : "Cubre estructura; el tapizado, 2 años.",
    devolucionNota: `${p.marca} recoge el sofá en casa si no te convence.`,
    certificaciones: [...new Set(composicion.map((c) => c.certificado).filter((c) => c !== "—" && c !== "CertiPUR"))].slice(0, 2).join(" y "),
    certificacionesNota: "Madera de bosques gestionados y tejido sin sustancias nocivas.",
    fotos: [
      { src: mags ? IMG + "mags-soft.jpg" : p.imagen, alt: `${p.nombre}, vista de tres cuartos` },
      { src: IMG + "union.jpg", alt: "Detalle de la unión de la estructura con espigas de madera", detalle: true },
      { src: IMG + "madera.jpg", alt: "Detalle del acabado aceitado de la madera", detalle: true },
      { src: IMG + "etiqueta.jpg", alt: "Etiqueta de origen cosida en el tapizado", detalle: true },
      { src: IMG + "salon.jpg", alt: `${p.nombre} en un salón real`, detalle: true },
    ],
    composicion,
    opiniones: generarOpiniones(p, azar),
    // Algunas marcas no dan todos los datos (estado «Dato que falta» de Tabs)
    alturaAsiento: mags ? 42 : azar() < 0.25 ? null : 40 + Math.floor(azar() * 6),
    peso: mags ? 64 : azar() < 0.25 ? null : Math.round(p.ancho * 0.28),
  };
  cache.set(id, ficha);
  return ficha;
}

export function resumenOpiniones(lista: Opinion[]) {
  const total = lista.length;
  const reparto = [5, 4, 3, 2, 1].map((e) => lista.filter((o) => o.estrellas === e).length);
  const media = total ? lista.reduce((s, o) => s + o.estrellas, 0) / total : 0;
  return {
    total,
    reparto,
    media,
    conFotos: lista.filter((o) => o.fotos.length).length,
    masDeUnAno: lista.filter((o) => o.uso === "Más de 1 año de uso").length,
  };
}

export const formatoMedia = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function formatoFecha(iso: string) {
  const [a, m] = iso.split("-").map(Number);
  return new Date(a, m - 1, 1).toLocaleDateString("es-ES", { month: "long", year: "numeric" });
}
