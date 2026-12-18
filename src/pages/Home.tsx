import { useEffect, useRef, useState } from "react";
import { ArrowRight, BadgeCheck, Ruler, Undo2 } from "lucide-react";
import NavigationMenu from "../components/NavigationMenu";
import BuscadorConSugerencias, { type Sugerencia } from "../components/BuscadorConSugerencias";
import ChipDeTipoDePieza from "../components/ChipDeTipoDePieza";
import FiltroCabeEnMiHueco from "../components/FiltroCabeEnMiHueco";
import TarjetaDePieza from "../components/TarjetaDePieza";
import SugerenciaDeMarca from "../components/SugerenciaDeMarca";
import Notificacion from "../components/Notificacion";
import { MARCAS, PIEZAS, SUBTIPOS, formatoPrecio } from "../data/catalogo";
import { alternarFavorito, buscarDesdeHome, guardarHueco, useTienda } from "../estado/tienda";

/* Home de NORDHJEM: punto de entrada del prototipo.
   No hay pantalla de home en Figma: está montada con los componentes de la Examples Library
   (Navigation Menu, Buscador con sugerencias, Chip de tipo de pieza, Filtro ¿Cabe en mi hueco?,
   Tarjeta de estancia, Tarjeta de pieza, Sugerencia de marca, Notificación) y las fotos de las
   pantallas de JTBD 01 y JTBD 02.
   Flujo: Home → buscador / chips / hueco / estancia → Resultados (#buscar) → Ficha (#pieza-<id>). */

const SUGERENCIAS: Sugerencia[] = [
  { texto: "sofá", tipo: "Tipo de pieza" },
  ...SUBTIPOS.map((s) => ({ texto: s.toLowerCase(), tipo: "Tipo de pieza" as const })),
  { texto: "sillón", tipo: "Tipo de pieza" },
  { texto: "mesa de centro", tipo: "Tipo de pieza" },
  ...MARCAS.map((m) => ({ texto: m.nombre, tipo: "Marca" as const })),
];

const ESTANCIAS = [
  { id: "salon-comedor", nombre: "Salón-comedor", piezas: "Sofá, mesa, sillas y lámpara", activa: true },
  { id: "dormitorio", nombre: "Dormitorio", piezas: "Cama, mesilla, cómoda y lámpara", activa: false },
  { id: "despacho", nombre: "Despacho", piezas: "Escritorio, silla, estantería y lámpara", activa: false },
  { id: "exterior", nombre: "Exterior", piezas: "Mesa, sillas, tumbona y sombrilla", activa: false },
];

const TIPOS = [
  { id: "sofa", nombre: "Sofás", piezas: PIEZAS.length, activo: true },
  { id: "mesa", nombre: "Mesas de comedor", piezas: 24, activo: false },
  { id: "silla", nombre: "Sillas", piezas: 58, activo: false },
  { id: "lampara", nombre: "Lámparas", piezas: 40, activo: false },
];

const DESTACADAS = ["p1", "p2", "p4", "p6"].map((id) => PIEZAS.find((p) => p.id === id)!);
const MAGS = PIEZAS[0];

export default function Home() {
  const { favoritos, hueco } = useTienda();
  const [aviso, setAviso] = useState<{ mensaje: string; deshacer?: () => void; tipo?: "Éxito" | "Información" } | null>(null);
  const avisoTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(avisoTimer.current), []);

  function avisar(a: typeof aviso) {
    setAviso(a);
    window.clearTimeout(avisoTimer.current);
    avisoTimer.current = window.setTimeout(() => setAviso(null), 5000);
  }
  const proximamente = (que: string) =>
    avisar({ tipo: "Información", mensaje: `${que} llegará pronto. De momento el prototipo tiene el catálogo de sofás.` });

  function guardar(id: string, nombre: string) {
    const ahora = alternarFavorito(id);
    avisar({
      mensaje: ahora ? `${nombre} guardada en Mis favoritos` : `${nombre} quitada de Mis favoritos`,
      deshacer: () => { alternarFavorito(id); setAviso(null); },
    });
  }

  // El listado abre sin filtros que la persona no haya elegido (auditoría UX F-02): solo el hueco, si lo escribió.
  // Los contadores de los chips cuentan lo mismo que verá al llegar.
  const cabe = (p: (typeof PIEZAS)[number], ancho: number, fondo: number) => p.ancho <= ancho && p.fondo <= fondo;
  const base = hueco ? PIEZAS.filter((p) => cabe(p, hueco.ancho, hueco.fondo)) : PIEZAS;
  const contarHueco = (ancho: number, fondo: number) => PIEZAS.filter((p) => cabe(p, ancho, fondo)).length;
  // Sin resultados: el sofá que menos se pasa del hueco (F-03)
  const masCercana = (ancho: number, fondo: number) => {
    const exceso = (p: (typeof PIEZAS)[number]) => Math.max(p.ancho - ancho, 0) + Math.max(p.fondo - fondo, 0);
    const p = [...PIEZAS].sort((a, b) => exceso(a) - exceso(b))[0];
    return p ? { nombre: p.nombre, ancho: p.ancho, fondo: p.fondo } : null;
  };

  const enlaceSeccion = "nh-button nh-focus flex items-center gap-1 rounded-[var(--radius)] px-2 py-1 text-[var(--link)] hover:bg-[var(--accent)]";

  return (
    <div className="min-h-screen bg-[var(--page)]">
      <NavigationMenu favoritos={favoritos.length} />

      {/* ---------- Portada ---------- */}
      <section aria-labelledby="t-home" className="border-b border-[var(--border)] bg-[var(--white-linen)]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-12 lg:grid-cols-[minmax(0,560fr)_minmax(0,632fr)] lg:gap-16 lg:px-[124px] lg:py-16">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="nh-overline text-[var(--muted-foreground)]">Diseño nórdico de {MARCAS.length} marcas en un solo sitio</p>
              <h1 id="t-home" tabIndex={-1} className="text-[40px] font-semibold leading-[44px] text-[var(--foreground)] outline-none lg:text-[52px] lg:leading-[56px]">
                Muebles que caben en tu casa y en tu presupuesto
              </h1>
              <p className="nh-paragraph max-w-[480px] text-[16px] leading-6 text-[var(--foreground)]">
                Compara piezas de varias marcas con las mismas medidas, materiales y opiniones verificadas. Empieza por lo que buscas o por el hueco que tienes.
              </p>
            </div>

            <div role="search" className="flex flex-col gap-3">
              <BuscadorConSugerencias valor="" sugerencias={SUGERENCIAS} onBuscar={(t) => buscarDesdeHome({ texto: t })} />
              <div role="group" aria-label="Búsquedas rápidas" className="flex flex-wrap gap-2">
                <ChipDeTipoDePieza nombre="Sofás" contador={base.length} seleccionado={false} onClick={() => buscarDesdeHome({ texto: "sofá" })} />
                {SUBTIPOS.map((s) => (
                  <ChipDeTipoDePieza key={s} nombre={s} contador={base.filter((p) => p.subtipo === s).length} seleccionado={false} onClick={() => buscarDesdeHome({ subtipo: s })} />
                ))}
              </div>
            </div>
          </div>

          <figure className="relative">
            <img src="./img/ficha/mags-soft.jpg" alt="Sofá Mags Soft de bouclé crudo con patas de roble" className="aspect-[680/430] w-full rounded-[var(--radius-xl)] object-cover" />
            <a
              href={`#pieza-${MAGS.id}`}
              className="nh-focus group absolute bottom-4 left-4 flex items-center gap-3 rounded-[var(--radius-xl)] bg-white/95 py-3 pl-4 pr-3 shadow-[0_6px_20px_rgba(54,69,79,0.14)] transition-transform hover:-translate-y-[2px]"
            >
              <span className="flex flex-col">
                <span className="nh-overline text-[var(--muted-foreground)]">{MAGS.marca} · más valorado</span>
                <span className="nh-product-name text-[var(--foreground)]">{MAGS.nombre}</span>
                <span className="nh-muted text-[var(--muted-foreground)]">{formatoPrecio(MAGS.precio)} con envío · 4,6 ★</span>
              </span>
              <span className="flex size-9 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] transition-transform group-hover:translate-x-[2px]">
                <ArrowRight aria-hidden className="size-4" />
                <span className="sr-only">Ver la ficha</span>
              </span>
            </a>
          </figure>
        </div>
      </section>

      <main className="mx-auto flex max-w-[1440px] flex-col gap-16 px-6 py-14 lg:px-[124px]">
        {/* ---------- ¿Cabe en mi hueco? ---------- */}
        <section aria-labelledby="t-hueco" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className="nh-overline text-[var(--muted-foreground)]">Empieza por tu espacio</p>
            <h2 id="t-hueco" className="nh-h2 text-[var(--foreground)]">Mide el hueco y te enseñamos solo los sofás que caben</h2>
          </div>
          <FiltroCabeEnMiHueco
            tamano="Compacto"
            retardoMs={600}
            contar={contarHueco}
            anchoInicial={hueco ? String(hueco.ancho) : ""}
            fondoInicial={hueco ? String(hueco.fondo) : ""}
            ayudaInicial={hueco ? `Tus últimas medidas: ${hueco.ancho} × ${hueco.fondo} cm. Cámbialas o pulsa Aplicar.` : undefined}
            masCercana={masCercana}
            onAplicar={(ancho, fondo) => guardarHueco({ ancho, fondo })}
            onQuitar={() => guardarHueco(null)}
            accionAplicado={{
              etiqueta: (n) => `Ver los ${n} ${n === 1 ? "sofá que cabe" : "sofás que caben"}`,
              onClick: () => buscarDesdeHome({ porHueco: true }),
            }}
          />
        </section>

        {/* ---------- Por estancia (Tarjeta de estancia) ---------- */}
        <section aria-labelledby="t-estancias" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className="nh-overline text-[var(--muted-foreground)]">Amuebla una habitación entera</p>
            <h2 id="t-estancias" className="nh-h2 text-[var(--foreground)]">Busca por estancia</h2>
          </div>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {ESTANCIAS.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => (e.activa ? buscarDesdeHome({ texto: "sofá" }) : proximamente(`La estancia ${e.nombre.toLowerCase()}`))}
                  aria-label={`${e.nombre}: ${e.piezas}${e.activa ? "" : " (próximamente)"}`}
                  className="nh-focus group relative block w-full overflow-hidden rounded-[var(--radius-xl)]"
                >
                  <img src={`./img/home/estancia-${e.id}.jpg`} alt="" className="aspect-[280/200] w-full scale-[1.01] object-cover transition-transform duration-300 group-hover:scale-[1.05]" />
                  {!e.activa && (
                    <span className="nh-small absolute right-3 top-3 rounded-full bg-white/90 px-2 py-[2px] text-[var(--foreground)]">Próximamente</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Por tipo de pieza ---------- */}
        <section aria-labelledby="t-tipos" className="flex flex-col gap-4">
          <h2 id="t-tipos" className="nh-h2 text-[var(--foreground)]">Explora por tipo de pieza</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {TIPOS.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => (t.activo ? buscarDesdeHome({ texto: "sofá" }) : proximamente(`El catálogo de ${t.nombre.toLowerCase()}`))}
                  className="nh-focus group flex w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--cadet-grey)] bg-[var(--card)] text-left transition-shadow hover:shadow-[0_6px_20px_rgba(54,69,79,0.12)]"
                >
                  <span className="relative block overflow-hidden bg-[var(--muted)]">
                    <img src={`./img/home/tipo-${t.id}.jpg`} alt="" className="aspect-[278/210] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    {!t.activo && <span className="nh-small absolute right-3 top-3 rounded-full bg-white/90 px-2 py-[2px] text-[var(--foreground)]">Próximamente</span>}
                  </span>
                  <span className="flex items-center justify-between gap-2 p-4">
                    <span className="flex flex-col">
                      <span className="nh-h4 text-[var(--foreground)]">{t.nombre}</span>
                      <span className="nh-muted text-[var(--muted-foreground)]">{t.piezas} piezas</span>
                    </span>
                    <ArrowRight aria-hidden className="size-4 text-[var(--foreground)] transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Destacados (Tarjeta de pieza → ficha) ---------- */}
        <section aria-labelledby="t-destacados" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <p className="nh-overline text-[var(--muted-foreground)]">Los más guardados esta semana</p>
              <h2 id="t-destacados" className="nh-h2 text-[var(--foreground)]">Sofás nórdicos que no fallan</h2>
            </div>
            <a href="#buscar" onClick={(e) => { e.preventDefault(); buscarDesdeHome({ texto: "sofá" }); }} className={enlaceSeccion}>
              Ver todos los sofás <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6 xl:grid-cols-4">
            {DESTACADAS.map((p) => (
              <TarjetaDePieza key={p.id} pieza={p} guardada={favoritos.includes(p.id)} onGuardar={() => guardar(p.id, p.nombre)} />
            ))}
          </ul>
        </section>

        {/* ---------- Por qué NORDHJEM ---------- */}
        <section aria-labelledby="t-confianza" className="grid gap-6 rounded-[var(--radius-xl)] bg-[var(--primary)] p-8 text-[var(--primary-foreground)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:p-10">
          <h2 id="t-confianza" className="nh-h2">Comprar un mueble sin verlo, con la misma confianza que en tienda</h2>
          <ul className="grid gap-6 sm:grid-cols-3">
            {[
              { Icono: Ruler, titulo: "Medidas comprobadas", texto: "Todas las marcas con las mismas medidas, y te avisamos si algo no cabe." },
              { Icono: BadgeCheck, titulo: "Opiniones verificadas", texto: "Solo publicamos opiniones de compras confirmadas por la marca o la tienda." },
              { Icono: Undo2, titulo: "30 días para devolver", texto: "Si no te convence, la marca lo recoge en casa sin coste." },
            ].map(({ Icono, titulo, texto }) => (
              <li key={titulo} className="flex flex-col gap-2">
                <Icono aria-hidden className="size-6" strokeWidth={1.5} />
                <p className="nh-h4">{titulo}</p>
                <p className="nh-paragraph opacity-85">{texto}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Marcas ---------- */}
        <section aria-labelledby="t-marcas" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className="nh-overline text-[var(--muted-foreground)]">Descubre más marcas</p>
            <h2 id="t-marcas" className="nh-h2 text-[var(--foreground)]">Marcas nórdicas con las que trabajamos</h2>
          </div>
          <ul className="flex flex-col gap-6 md:flex-row">
            {["HAY", "Muuto", "&Tradition"].map((n) => <SugerenciaDeMarca key={n} marca={MARCAS.find((m) => m.nombre === n)!} />)}
          </ul>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-8 lg:px-[124px]">
          <span className="text-[18px] font-semibold tracking-[1.44px] text-[var(--foreground)]">NORDHJEM</span>
          <p className="nh-muted text-[var(--muted-foreground)]">Prototipo del módulo de IA · datos y opiniones de ejemplo</p>
          <a href="#componentes" className="nh-small nh-focus rounded-[4px] text-[var(--link)] underline underline-offset-2">Ver los componentes</a>
        </div>
      </footer>

      {aviso && (
        <Notificacion
          tipo={aviso.tipo}
          mensaje={aviso.mensaje}
          accion={aviso.deshacer ? { etiqueta: "Deshacer", onClick: aviso.deshacer } : undefined}
          onCerrar={() => setAviso(null)}
        />
      )}
    </div>
  );
}
