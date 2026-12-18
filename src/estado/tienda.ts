import { useSyncExternalStore } from "react";

/* Estado compartido entre pantallas (listado ⇄ ficha):
   - favoritos: lo que se guarda en una pantalla se ve en la otra (y en el contador del nav)
   - hueco: las medidas del filtro ¿Cabe en mi hueco? que escribió la persona, para comprobarlas en la ficha.
     Empieza vacío: nunca se rellena con medidas que nadie ha escrito (auditoría UX F-04).
   - codigoPostal: el de «con envío a…», igual en el precio y en la pestaña Envío
   Se guarda en localStorage para que sobreviva a recargar la página. */

type Estado = {
  favoritos: string[];
  hueco: { ancho: number; fondo: number } | null;
  /** true si las medidas las escribió la persona (las de versiones anteriores eran de ejemplo) */
  huecoPropio: boolean;
  codigoPostal: string;
  /** Búsqueda lanzada desde la home: el listado la aplica al abrirse */
  peticion: Peticion | null;
};

export type Peticion = {
  id: number;
  texto?: string;
  subtipo?: string;
  /** Búsqueda por medidas desde «¿Cabe en mi hueco?»: el listado abre solo con el hueco */
  porHueco?: boolean;
};

const CLAVE = "nordhjem:estado";
const INICIAL: Estado = { favoritos: ["p2", "p9"], hueco: null, huecoPropio: false, codigoPostal: "46001", peticion: null };

function leer(): Estado {
  try {
    const t = localStorage.getItem(CLAVE);
    if (!t) return INICIAL;
    const guardado = { ...INICIAL, ...JSON.parse(t), peticion: null } as Estado;
    // Las medidas guardadas antes de huecoPropio eran el ejemplo 230 × 95: no se reutilizan
    return guardado.huecoPropio ? guardado : { ...guardado, hueco: null };
  } catch {
    return INICIAL;
  }
}

let estado = leer();
const oyentes = new Set<() => void>();

function cambiar(parcial: Partial<Estado>) {
  estado = { ...estado, ...parcial };
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* modo privado */ }
  oyentes.forEach((f) => f());
}

function suscribir(f: () => void) {
  oyentes.add(f);
  return () => oyentes.delete(f);
}

export function useTienda() {
  return useSyncExternalStore(suscribir, () => estado);
}

export function alternarFavorito(id: string): boolean {
  const guardada = !estado.favoritos.includes(id);
  cambiar({ favoritos: guardada ? [...estado.favoritos, id] : estado.favoritos.filter((x) => x !== id) });
  return guardada;
}

export const guardarHueco = (hueco: Estado["hueco"]) => {
  if (JSON.stringify(hueco) === JSON.stringify(estado.hueco)) return;
  cambiar({ hueco, huecoPropio: hueco !== null });
};
export const guardarCodigoPostal = (codigoPostal: string) => cambiar({ codigoPostal });

export const estadoActual = () => estado;

/** Desde la home: guarda qué buscar y abre el listado (#buscar) */
export function buscarDesdeHome(p: Omit<Peticion, "id">) {
  cambiar({ peticion: { id: Date.now(), ...p } });
  window.location.hash = "#buscar";
}
