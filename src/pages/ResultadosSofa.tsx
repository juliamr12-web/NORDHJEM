import { useEffect, useMemo, useRef, useState } from "react";
import NavigationMenu from "../components/NavigationMenu";
import Breadcrumb from "../components/Breadcrumb";
import BuscadorConSugerencias, { type Sugerencia } from "../components/BuscadorConSugerencias";
import ChipDeTipoDePieza from "../components/ChipDeTipoDePieza";
import FiltroCabeEnMiHueco from "../components/FiltroCabeEnMiHueco";
import BotonDeFiltro, { ListaDeOpciones } from "../components/BotonDeFiltro";
import FiltroDePrecio from "../components/FiltroDePrecio";
import ChipDeFiltroAplicado from "../components/ChipDeFiltroAplicado";
import TarjetaDePieza, { TarjetaDePiezaCargando } from "../components/TarjetaDePieza";
import Paginacion from "../components/Paginacion";
import EstadoVacio from "../components/EstadoVacio";
import SugerenciaDeMarca from "../components/SugerenciaDeMarca";
import Notificacion from "../components/Notificacion";
import {
  COLORES, ESTILOS, MARCAS, MATERIALES, PIEZAS, POR_PAGINA, SUBTIPOS, formatoPrecio,
  type Color, type Estilo, type Material, type Pieza, type Subtipo,
} from "../data/catalogo";
import { alternarFavorito as alternarFavoritoTienda, estadoActual, guardarHueco, useTienda } from "../estado/tienda";

/* Pantalla «01 · Resultados de búsqueda (página completa)», nodo 154:1256 de la página JTBD 01.
   JTBD-01: encontrar piezas que encajen en mi espacio, mi estilo y mi presupuesto. */

type Orden = "Relevancia" | "Precio: de menor a mayor" | "Precio: de mayor a menor" | "Ancho: de menor a mayor";
const ORDENES: Orden[] = ["Relevancia", "Precio: de menor a mayor", "Precio: de mayor a menor", "Ancho: de menor a mayor"];

type Filtros = {
  busqueda: string;
  subtipo: Subtipo;
  marcas: string[];
  estilos: Estilo[];
  materiales: Material[];
  colores: Color[];
  precioMin: number | null;
  precioMax: number | null;
  hueco: { ancho: number; fondo: number } | null;
};

const INICIALES: Filtros = {
  busqueda: "sofá",
  subtipo: null,
  marcas: [],
  estilos: ["Nórdico"],
  materiales: [],
  colores: [],
  precioMin: null,
  precioMax: 3000,
  hueco: { ancho: 230, fondo: 95 },
};

const SIN_FILTROS: Filtros = { ...INICIALES, subtipo: null, estilos: [], precioMax: null, hueco: null };

const SUGERENCIAS: Sugerencia[] = [
  { texto: "sofá", tipo: "Tipo de pieza" },
  ...SUBTIPOS.map((s) => ({ texto: s.toLowerCase(), tipo: "Tipo de pieza" as const })),
  { texto: "sillón", tipo: "Tipo de pieza" },
  { texto: "mesa de centro", tipo: "Tipo de pieza" },
  ...MARCAS.map((m) => ({ texto: m.nombre, tipo: "Marca" as const })),
];

const normalizar = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

function cumple(p: Pieza, f: Filtros, ignorar?: keyof Filtros) {
  const q = normalizar(f.busqueda);
  if (q && !["sofa", "sofas"].includes(q) && !normalizar(`${p.nombre} ${p.marca} ${p.subtipo ?? ""}`).includes(q.replace(/s$/, ""))) return false;
  if (ignorar !== "subtipo" && f.subtipo && p.subtipo !== f.subtipo) return false;
  if (ignorar !== "marcas" && f.marcas.length && !f.marcas.includes(p.marca)) return false;
  if (ignorar !== "estilos" && f.estilos.length && !f.estilos.includes(p.estilo)) return false;
  if (ignorar !== "materiales" && f.materiales.length && !f.materiales.includes(p.material)) return false;
  if (ignorar !== "colores" && f.colores.length && !f.colores.includes(p.color)) return false;
  if (ignorar !== "precioMax" && f.precioMax !== null && p.precio > f.precioMax) return false;
  if (ignorar !== "precioMax" && f.precioMin !== null && p.precio < f.precioMin) return false;
  if (ignorar !== "hueco" && f.hueco && (p.ancho > f.hueco.ancho || p.fondo > f.hueco.fondo)) return false;
  return true;
}

// Interpreta el texto del buscador: un tipo de pieza o una marca se convierten en filtro
function conBusqueda(x: Filtros, t: string): Filtros {
  const sub = SUBTIPOS.find((s) => s.toLowerCase() === t.toLowerCase()) ?? null;
  const marca = MARCAS.find((m) => m.nombre.toLowerCase() === t.toLowerCase())?.nombre;
  return { ...x, busqueda: sub || marca ? "sofá" : t, subtipo: sub ?? x.subtipo, marcas: marca ? [marca] : x.marcas };
}

function ordenar(lista: Pieza[], orden: Orden) {
  const l = [...lista];
  if (orden === "Precio: de menor a mayor") l.sort((a, b) => a.precio - b.precio);
  else if (orden === "Precio: de mayor a menor") l.sort((a, b) => b.precio - a.precio);
  else if (orden === "Ancho: de menor a mayor") l.sort((a, b) => a.ancho - b.ancho);
  else l.sort((a, b) => a.relevancia - b.relevancia);
  return l;
}

export default function ResultadosSofa() {
  const [f, setF] = useState<Filtros>(() => ({ ...INICIALES, hueco: estadoActual().hueco }));
  const [orden, setOrden] = useState<Orden>("Relevancia");
  const [pagina, setPagina] = useState(1);
  const [cargando, setCargando] = useState(false);
  // Favoritos y hueco viven en la tienda compartida: la ficha los lee y los cambia
  const tienda = useTienda();
  const favoritos = useMemo(() => new Set(tienda.favoritos), [tienda.favoritos]);
  useEffect(() => { guardarHueco(f.hueco); }, [f.hueco]);
  const [aviso, setAviso] = useState<{ id: string; guardada: boolean } | null>(null);
  const [claveHueco, setClaveHueco] = useState(0);
  // Búsqueda lanzada desde la home: se parte de los filtros iniciales y se aplica
  useEffect(() => {
    const pet = tienda.peticion;
    if (!pet) return;
    actualizar(() => {
      // Desde la home no se añaden filtros que la persona no eligió (auditoría UX F-02): solo su hueco, si lo escribió
      const base: Filtros = { ...SIN_FILTROS, busqueda: "", hueco: estadoActual().hueco };
      if (pet.porHueco) return base;
      if (pet.subtipo) return { ...base, subtipo: pet.subtipo as Subtipo };
      return pet.texto ? conBusqueda(base, pet.texto) : base;
    });
    setClaveHueco((k) => k + 1);
    setOrden("Relevancia");
    window.scrollTo(0, 0);
  }, [tienda.peticion?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Si el hueco se cambia desde la ficha, el listado lo recoge al volver
  useEffect(() => { if (tienda.hueco !== f.hueco && JSON.stringify(tienda.hueco) !== JSON.stringify(f.hueco)) { setF((x) => ({ ...x, hueco: tienda.hueco })); setClaveHueco((k) => k + 1); } }, [tienda.hueco]);
  const timer = useRef<number | undefined>(undefined);
  const avisoTimer = useRef<number | undefined>(undefined);
  const tituloRef = useRef<HTMLHeadingElement>(null);

  // Estado «Actualizando al filtrar» (skill loading-states): esqueletos breves
  function actualizar(cambio: (f: Filtros) => Filtros) {
    setF(cambio);
    setPagina(1);
    setCargando(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCargando(false), 450);
  }
  useEffect(() => () => { window.clearTimeout(timer.current); window.clearTimeout(avisoTimer.current); }, []);

  const resultados = useMemo(() => ordenar(PIEZAS.filter((p) => cumple(p, f)), orden), [f, orden]);
  const visibles = resultados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const marcasEnResultados = [...new Set(resultados.map((p) => p.marca))];

  // Contadores de los chips de tipo: lo que habría con cada tipo, sin contar el filtro de tipo
  const baseTipos = PIEZAS.filter((p) => cumple(p, f, "subtipo"));
  const contarCon = <K extends keyof Filtros>(clave: K, pred: (p: Pieza) => boolean) =>
    PIEZAS.filter((p) => cumple(p, f, clave) && pred(p)).length;

  const contarHueco = (ancho: number, fondo: number) =>
    PIEZAS.filter((p) => cumple(p, { ...f, hueco: { ancho, fondo } })).length;
  // Sin resultados por medidas: la pieza (con el resto de filtros) que menos se pasa del hueco (F-03)
  const masCercana = (ancho: number, fondo: number) => {
    const exceso = (p: Pieza) => Math.max(p.ancho - ancho, 0) + Math.max(p.fondo - fondo, 0);
    const p = PIEZAS.filter((x) => cumple(x, f, "hueco")).sort((a, b) => exceso(a) - exceso(b))[0];
    return p ? { nombre: p.nombre, ancho: p.ancho, fondo: p.fondo } : null;
  };
  const quitarHueco = () => { actualizar((x) => ({ ...x, hueco: null })); setClaveHueco((k) => k + 1); };

  function cambiarPagina(p: number) {
    setCargando(true);
    setPagina(p);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCargando(false);
      tituloRef.current?.focus();
      tituloRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450);
  }

  function alternarFavorito(id: string) {
    const guardada = alternarFavoritoTienda(id);
    setAviso({ id, guardada });
    window.clearTimeout(avisoTimer.current);
    avisoTimer.current = window.setTimeout(() => setAviso(null), 5000);
  }

  function borrarFiltros() {
    actualizar(() => ({ ...SIN_FILTROS, busqueda: f.busqueda }));
    setClaveHueco((k) => k + 1);
  }

  const aplicados: { etiqueta: string; quitar: () => void }[] = [
    // El hueco también es un filtro aplicado (F-08)
    ...(f.hueco ? [{ etiqueta: `Hueco: ${f.hueco.ancho} × ${f.hueco.fondo} cm`, quitar: quitarHueco }] : []),
    ...f.marcas.map((m) => ({ etiqueta: `Marca: ${m}`, quitar: () => actualizar((x) => ({ ...x, marcas: x.marcas.filter((y) => y !== m) })) })),
    ...f.estilos.map((e) => ({ etiqueta: `Estilo: ${e}`, quitar: () => actualizar((x) => ({ ...x, estilos: x.estilos.filter((y) => y !== e) })) })),
    ...(f.precioMin !== null || f.precioMax !== null
      ? [{
          etiqueta: `Precio: ${f.precioMin !== null && f.precioMax !== null ? `${formatoPrecio(f.precioMin)} – ${formatoPrecio(f.precioMax)}` : f.precioMax !== null ? `hasta ${formatoPrecio(f.precioMax)}` : `desde ${formatoPrecio(f.precioMin!)}`}`,
          quitar: () => actualizar((x) => ({ ...x, precioMin: null, precioMax: null })),
        }]
      : []),
    ...f.materiales.map((m) => ({ etiqueta: `Material: ${m}`, quitar: () => actualizar((x) => ({ ...x, materiales: x.materiales.filter((y) => y !== m) })) })),
    ...f.colores.map((c) => ({ etiqueta: `Color: ${c}`, quitar: () => actualizar((x) => ({ ...x, colores: x.colores.filter((y) => y !== c) })) })),
  ];

  const etiquetaPrecio =
    f.precioMax !== null ? `Precio · hasta ${formatoPrecio(f.precioMax)}` : f.precioMin !== null ? `Precio · desde ${formatoPrecio(f.precioMin)}` : "Precio";
  const conCuenta = (base: string, n: number) => (n ? `${base} · ${n}` : base);

  // La miga dice lo que la persona buscó: un texto o un hueco (F-08)
  const miga = f.busqueda && !["sofa", "sofas"].includes(normalizar(f.busqueda))
    ? `Búsqueda «${f.busqueda}»`
    : f.hueco ? `${f.subtipo ?? "Sofás"} que caben en ${f.hueco.ancho} × ${f.hueco.fondo} cm` : (f.subtipo ?? "Sofás");
  const titulo = f.subtipo ?? (normalizar(f.busqueda).startsWith("sofa") || !f.busqueda ? "Sofás" : `«${f.busqueda}»`);
  const marcaPrincipal = marcasEnResultados[0] ?? "HAY";
  const PREFERIDAS = ["Muuto", "&Tradition", "Lindeby", "HAY"];
  const parecidas = PREFERIDAS.filter((n) => n !== marcaPrincipal).slice(0, 3).map((n) => MARCAS.find((m) => m.nombre === n)!);
  const piezaAviso = aviso && PIEZAS.find((p) => p.id === aviso.id);

  return (
    <div className="min-h-screen bg-[var(--page)]">
      <a href="#buscar" onClick={(e) => { e.preventDefault(); document.getElementById("resultados")?.focus(); }} className="nh-button sr-only z-50 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2 text-[var(--primary-foreground)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar a los resultados
      </a>
      {/* Sin sección activa: al listado se llega desde una búsqueda, no desde «Salón» (F-11) */}
      <NavigationMenu favoritos={favoritos.size} />

      <main className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 pb-16 pt-6 lg:px-[124px]">
        <Breadcrumb migas={[{ etiqueta: "Inicio" }, { etiqueta: miga }]} />

        <div role="search">
          <BuscadorConSugerencias
            valor={f.busqueda}
            sugerencias={SUGERENCIAS}
            onBuscar={(t) => actualizar((x) => conBusqueda(x, t))}
          />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline gap-3 text-[var(--foreground)]">
            <h1 ref={tituloRef} tabIndex={-1} className="nh-h1 outline-none">{titulo}</h1>
            <p className="nh-paragraph" aria-live="polite">
              {resultados.length} {resultados.length === 1 ? "sofá" : "sofás"} de {marcasEnResultados.length} {marcasEnResultados.length === 1 ? "marca" : "marcas"}
            </p>
          </div>
          {marcasEnResultados.length > 0 && (
            <p className="nh-paragraph text-[var(--muted-foreground)]">
              Marcas en estos resultados: {marcasEnResultados.slice(0, 8).join(" · ")}
              {marcasEnResultados.length > 8 && ` y ${marcasEnResultados.length - 8} más`}
            </p>
          )}
        </div>

        <div role="group" aria-label="Tipos de pieza relacionados" className="flex flex-wrap gap-2">
          <ChipDeTipoDePieza nombre="Sofás" contador={baseTipos.length} seleccionado={f.subtipo === null} onClick={() => actualizar((x) => ({ ...x, subtipo: null }))} />
          {SUBTIPOS.map((s) => (
            <ChipDeTipoDePieza
              key={s}
              nombre={s}
              contador={baseTipos.filter((p) => p.subtipo === s).length}
              seleccionado={f.subtipo === s}
              onClick={() => actualizar((x) => ({ ...x, subtipo: x.subtipo === s ? null : s }))}
            />
          ))}
        </div>

        <FiltroCabeEnMiHueco
          key={claveHueco}
          tamano="Compacto"
          estadoInicial={f.hueco ? "Aplicado" : "Vacío"}
          anchoInicial={f.hueco ? String(f.hueco.ancho) : ""}
          fondoInicial={f.hueco ? String(f.hueco.fondo) : ""}
          retardoMs={600}
          contar={contarHueco}
          onAplicar={(ancho, fondo) => actualizar((x) => ({ ...x, hueco: { ancho, fondo } }))}
          onQuitar={() => actualizar((x) => ({ ...x, hueco: null }))}
          masCercana={masCercana}
        />

        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Filtros" className="flex flex-wrap items-center gap-2">
            <BotonDeFiltro etiqueta={conCuenta("Marca", f.marcas.length)} activo={f.marcas.length > 0}>
              {() => (
                <ListaDeOpciones
                  leyenda="Marca"
                  opciones={MARCAS.map((m) => m.nombre)}
                  seleccion={f.marcas}
                  contar={(o) => contarCon("marcas", (p) => p.marca === o)}
                  onCambiar={(s) => actualizar((x) => ({ ...x, marcas: s }))}
                />
              )}
            </BotonDeFiltro>
            <BotonDeFiltro etiqueta={conCuenta("Estilo", f.estilos.length)} activo={f.estilos.length > 0}>
              {() => (
                <ListaDeOpciones
                  leyenda="Estilo"
                  opciones={ESTILOS}
                  seleccion={f.estilos}
                  contar={(o) => contarCon("estilos", (p) => p.estilo === o)}
                  onCambiar={(s) => actualizar((x) => ({ ...x, estilos: s }))}
                />
              )}
            </BotonDeFiltro>
            <BotonDeFiltro etiqueta={etiquetaPrecio} activo={f.precioMax !== null || f.precioMin !== null}>
              {(cerrar) => (
                <FiltroDePrecio
                  min={f.precioMin}
                  max={f.precioMax}
                  onAplicar={(min, max) => { actualizar((x) => ({ ...x, precioMin: min, precioMax: max })); cerrar(); }}
                />
              )}
            </BotonDeFiltro>
            <BotonDeFiltro etiqueta={conCuenta("Material", f.materiales.length)} activo={f.materiales.length > 0}>
              {() => (
                <ListaDeOpciones
                  leyenda="Material del tapizado"
                  opciones={MATERIALES}
                  seleccion={f.materiales}
                  contar={(o) => contarCon("materiales", (p) => p.material === o)}
                  onCambiar={(s) => actualizar((x) => ({ ...x, materiales: s }))}
                />
              )}
            </BotonDeFiltro>
            <BotonDeFiltro etiqueta={conCuenta("Color", f.colores.length)} activo={f.colores.length > 0}>
              {() => (
                <ListaDeOpciones
                  leyenda="Color"
                  opciones={COLORES}
                  seleccion={f.colores}
                  contar={(o) => contarCon("colores", (p) => p.color === o)}
                  onCambiar={(s) => actualizar((x) => ({ ...x, colores: s }))}
                />
              )}
            </BotonDeFiltro>
          </div>
          <div className="ml-auto">
            <BotonDeFiltro etiqueta={`Ordenar por: ${orden}`} alinear="derecha">
              {(cerrar) => (
                <ul role="listbox" aria-label="Ordenar por" className="flex flex-col gap-1">
                  {ORDENES.map((o) => (
                    <li key={o} role="option" aria-selected={o === orden}>
                      <button
                        type="button"
                        onClick={() => { setOrden(o); setPagina(1); cerrar(); }}
                        className={`nh-paragraph nh-focus flex min-h-9 w-full items-center rounded-[var(--radius)] border-l-[3px] px-3 text-left text-[var(--foreground)] hover:bg-[var(--muted)] ${o === orden ? "border-[var(--primary)] bg-[var(--muted)] font-medium" : "border-transparent"}`}
                      >
                        {o}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </BotonDeFiltro>
          </div>
        </div>

        {aplicados.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <p className="nh-paragraph text-[var(--foreground)]">Filtros aplicados:</p>
            <ul className="flex flex-wrap items-center gap-2">
              {aplicados.map((a) => <ChipDeFiltroAplicado key={a.etiqueta} etiqueta={a.etiqueta} onQuitar={a.quitar} />)}
            </ul>
            <button type="button" onClick={borrarFiltros} className="nh-small nh-focus h-7 rounded-[6px] px-[10px] text-[var(--foreground)] hover:bg-[var(--accent)]">
              Borrar filtros
            </button>
          </div>
        )}

        <section id="resultados" tabIndex={-1} aria-label="Resultados" aria-busy={cargando}>
          {resultados.length === 0 && !cargando ? (
            f.hueco && PIEZAS.some((p) => cumple(p, f, "hueco")) ? (
              <EstadoVacio
                variante="No cabe en tu hueco"
                medidas={`${f.hueco.ancho} × ${f.hueco.fondo} cm`}
                pista={(() => { const c = masCercana(f.hueco.ancho, f.hueco.fondo); return c ? `El que más se acerca es ${c.nombre}, de ${c.ancho} × ${c.fondo} cm.` : undefined; })()}
                onAccion={quitarHueco}
              />
            ) : (
              <EstadoVacio variante="Sin resultados" onAccion={borrarFiltros} />
            )
          ) : (
            <>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6 xl:grid-cols-4">
                {cargando
                  ? Array.from({ length: Math.min(8, Math.max(4, visibles.length)) }, (_, i) => <TarjetaDePiezaCargando key={i} />)
                  : visibles.map((p) => (
                      <TarjetaDePieza key={p.id} pieza={p} hueco={f.hueco} guardada={favoritos.has(p.id)} onGuardar={() => alternarFavorito(p.id)} />
                    ))}
              </ul>
              <Paginacion pagina={pagina} total={resultados.length} porPagina={POR_PAGINA} cargando={cargando} onCambiar={cambiarPagina} />
            </>
          )}
        </section>
      </main>

      <section aria-labelledby="mas-marcas" className="bg-[var(--page)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 pb-20 pt-14 lg:px-[124px]">
          <div className="flex flex-col gap-1">
            <p className="nh-overline text-[var(--muted-foreground)]">Descubre más marcas</p>
            <h2 id="mas-marcas" className="nh-h2 text-[var(--foreground)]">Si te gusta {marcaPrincipal}, mira también…</h2>
          </div>
          <ul className="flex flex-col gap-6 md:flex-row">
            {parecidas.map((m) => <SugerenciaDeMarca key={m.nombre} marca={m} />)}
          </ul>
        </div>
      </section>

      {aviso && piezaAviso && (
        <Notificacion
          mensaje={aviso.guardada ? `${piezaAviso.nombre} guardada en Mis favoritos` : `${piezaAviso.nombre} quitada de Mis favoritos`}
          accion={{ etiqueta: "Deshacer", onClick: () => { alternarFavorito(aviso.id); setAviso(null); } }}
          onCerrar={() => setAviso(null)}
        />
      )}
    </div>
  );
}
