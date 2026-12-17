import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Check, ExternalLink, Heart, Ruler, X } from "lucide-react";
import NavigationMenu from "../components/NavigationMenu";
import Breadcrumb from "../components/Breadcrumb";
import GaleriaDePieza from "../components/GaleriaDePieza";
import Valoracion from "../components/Valoracion";
import SelloDeConfianza from "../components/SelloDeConfianza";
import TabsPieza, { type EstadoEnvio, type Pestana } from "../components/TabsPieza";
import FilaDeMaterial from "../components/FilaDeMaterial";
import ResumenDeOpiniones from "../components/ResumenDeOpiniones";
import TarjetaDeOpinion, { TarjetaDeOpinionCargando } from "../components/TarjetaDeOpinion";
import TarjetaDePieza from "../components/TarjetaDePieza";
import BotonDeFiltro from "../components/BotonDeFiltro";
import Notificacion from "../components/Notificacion";
import { PIEZAS, formatoPrecio } from "../data/catalogo";
import { fichaDe, resumenOpiniones, type Opinion } from "../data/ficha";
import { alternarFavorito, guardarCodigoPostal, guardarHueco, useTienda } from "../estado/tienda";

/* Pantalla «01 · Ficha de pieza (página completa)», nodo 148:453 de la página JTBD 02.
   JTBD-02: confiar en la calidad de una pieza que no puedo ver en persona.
   Se abre al pulsar una Tarjeta de pieza del listado (ruta #pieza-<id>). */

type Orden = "Más útiles" | "Más recientes" | "Mejor valoradas" | "Peor valoradas";
const ORDENES: Orden[] = ["Más útiles", "Más recientes", "Mejor valoradas", "Peor valoradas"];
const PRIMERA_TANDA = 3;
const TANDA = 5;

type Aviso = { mensaje: string; tipo?: "Éxito" | "Información"; deshacer?: () => void };

export default function FichaDePieza({ id }: { id: string }) {
  const ficha = fichaDe(id);
  const { favoritos, hueco, codigoPostal } = useTienda();

  if (!ficha) {
    return (
      <div className="min-h-screen bg-[var(--page)]">
        <NavigationMenu favoritos={favoritos.length} />
        <main className="mx-auto flex max-w-[720px] flex-col items-center gap-4 px-6 py-24 text-center">
          <h1 className="nh-h2 text-[var(--foreground)]">No encontramos esta pieza</h1>
          <p className="nh-paragraph text-[var(--muted-foreground)]">Puede que la marca la haya retirado del catálogo.</p>
          <a href="#buscar" className="nh-button nh-focus h-10 rounded-[var(--radius)] bg-[var(--primary)] px-4 leading-10 text-[var(--primary-foreground)]">Volver a los resultados</a>
        </main>
      </div>
    );
  }
  return <Ficha key={id} ficha={ficha} favoritos={favoritos} hueco={hueco} codigoPostal={codigoPostal} />;
}

function Ficha({
  ficha, favoritos, hueco, codigoPostal,
}: {
  ficha: NonNullable<ReturnType<typeof fichaDe>>;
  favoritos: string[];
  hueco: { ancho: number; fondo: number } | null;
  codigoPostal: string;
}) {
  const p = ficha.pieza;
  const guardada = favoritos.includes(p.id);
  const resumen = useMemo(() => resumenOpiniones(ficha.opiniones), [ficha]);

  // ---- Avisos (Notificación) ----
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const avisoTimer = useRef<number | undefined>(undefined);
  function avisar(a: Aviso) {
    setAviso(a);
    window.clearTimeout(avisoTimer.current);
    avisoTimer.current = window.setTimeout(() => setAviso(null), 5000);
  }
  useEffect(() => () => window.clearTimeout(avisoTimer.current), []);

  function guardar(idPieza = p.id, nombre = p.nombre) {
    const ahora = alternarFavorito(idPieza);
    avisar({
      mensaje: ahora ? `${nombre} guardada en Mis favoritos` : `${nombre} quitada de Mis favoritos`,
      deshacer: () => { alternarFavorito(idPieza); setAviso(null); },
    });
  }

  // ---- Tabs (Medidas / Materiales / Envío) ----
  const [tabs, setTabs] = useState<{ clave: number; pestana: Pestana; envio: EstadoEnvio }>({ clave: 0, pestana: "Medidas", envio: "Contenido" });
  const tabsRef = useRef<HTMLElement>(null);
  function abrirEnvio() {
    setTabs((t) => ({ clave: t.clave + 1, pestana: "Envío", envio: "Sin código postal" }));
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---- Hueco ----
  const [editandoHueco, setEditandoHueco] = useState(false);
  const [borrador, setBorrador] = useState({ ancho: String(hueco?.ancho ?? ""), fondo: String(hueco?.fondo ?? "") });
  const [errorHueco, setErrorHueco] = useState<string | null>(null);
  const cabe = hueco ? p.ancho <= hueco.ancho && p.fondo <= hueco.fondo : null;
  function aplicarHueco(e: FormEvent) {
    e.preventDefault();
    const ancho = Number(borrador.ancho), fondo = Number(borrador.fondo);
    if (!(ancho >= 50 && ancho <= 600 && fondo >= 40 && fondo <= 300)) {
      setErrorHueco("Escribe un ancho entre 50 y 600 cm y un fondo entre 40 y 300 cm.");
      return;
    }
    setErrorHueco(null);
    guardarHueco({ ancho, fondo });
    setEditandoHueco(false);
  }

  // ---- Opiniones ----
  const [orden, setOrden] = useState<Orden>("Más útiles");
  const [estrellas, setEstrellas] = useState<number | null>(null);
  const [soloFotos, setSoloFotos] = useState(false);
  const [soloLargo, setSoloLargo] = useState(false);
  const [visibles, setVisibles] = useState(PRIMERA_TANDA);
  const [cargandoMas, setCargandoMas] = useState(false);
  const [utiles, setUtiles] = useState<Set<string>>(new Set());
  const [fotoOpinion, setFotoOpinion] = useState<string | null>(null);
  const dialogoFoto = useRef<HTMLDialogElement>(null);
  const opinionesRef = useRef<HTMLElement>(null);
  const listaRef = useRef<HTMLUListElement>(null);
  const masTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(masTimer.current), []);
  useEffect(() => { if (fotoOpinion) dialogoFoto.current?.showModal(); }, [fotoOpinion]);

  const filtradas = useMemo(() => {
    const l = ficha.opiniones.filter((o) =>
      (estrellas === null || o.estrellas === estrellas) &&
      (!soloFotos || o.fotos.length > 0) &&
      (!soloLargo || o.uso === "Más de 1 año de uso"));
    const util = (o: Opinion) => o.util + (utiles.has(o.id) ? 1 : 0);
    if (orden === "Más útiles") l.sort((a, b) => util(b) - util(a));
    else if (orden === "Más recientes") l.sort((a, b) => b.fecha.localeCompare(a.fecha));
    else if (orden === "Mejor valoradas") l.sort((a, b) => b.estrellas - a.estrellas || util(b) - util(a));
    else l.sort((a, b) => a.estrellas - b.estrellas || util(b) - util(a));
    return l;
    // «utiles» no entra para que la lista no salte al marcar una opinión como útil
  }, [ficha, estrellas, soloFotos, soloLargo, orden]);

  const hayFiltros = estrellas !== null || soloFotos || soloLargo;
  function filtrar(cambio: () => void) { cambio(); setVisibles(PRIMERA_TANDA); }
  function quitarFiltros() { filtrar(() => { setEstrellas(null); setSoloFotos(false); setSoloLargo(false); }); }

  function verMas() {
    setCargandoMas(true);
    const antes = visibles;
    masTimer.current = window.setTimeout(() => {
      setVisibles((v) => v + TANDA);
      setCargandoMas(false);
      // El foco pasa a la primera opinión nueva (skill loading-states: no perder el sitio)
      requestAnimationFrame(() => (listaRef.current?.children[antes] as HTMLElement | undefined)?.querySelector<HTMLElement>("h3")?.focus());
    }, 500);
  }

  // ---- Piezas parecidas (que también caben en el hueco) ----
  const parecidas = useMemo(() => PIEZAS
    .filter((x) => x.id !== p.id && x.estilo === p.estilo && (!hueco || (x.ancho <= hueco.ancho && x.fondo <= hueco.fondo)))
    .sort((a, b) => Math.abs(a.precio - p.precio) - Math.abs(b.precio - p.precio))
    .slice(0, 4), [p, hueco]);

  const irA = (sel: string) => document.getElementById(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const quedan = filtradas.length - visibles;

  const botonPrimario = "nh-button nh-focus flex h-11 items-center gap-2 rounded-[var(--radius)] px-4 transition-[background-color,transform] duration-150 active:scale-[0.98]";
  const enlace = "nh-focus rounded-[4px] underline underline-offset-2 hover:no-underline";

  return (
    <div className="min-h-screen bg-[var(--page)]">
      <NavigationMenu favoritos={favoritos.length} activo="Salón" />

      <main className="mx-auto flex max-w-[1440px] flex-col px-6 pb-8 pt-6 lg:px-[124px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb migas={[{ etiqueta: "Inicio", href: "#" }, { etiqueta: "Salón", href: "#buscar" }, { etiqueta: "Sofás", href: "#buscar" }, { etiqueta: p.nombre }]} />
          <a href="#buscar" className="nh-button nh-focus flex h-8 items-center gap-1 rounded-[var(--radius)] px-2 text-[var(--link)] hover:bg-[var(--accent)]">
            <ArrowLeft aria-hidden className="size-4" /> Volver a los resultados
          </a>
        </div>

        {/* ---------- Producto ---------- */}
        <div className="mt-8 grid gap-12 lg:grid-cols-[680fr_464fr]">
          <GaleriaDePieza fotos={ficha.fotos} nombre={p.nombre} />

          <div className="flex flex-col">
            <p className="text-[18px] font-normal uppercase leading-7 text-[var(--foreground)]">{p.marca}</p>
            <h1 tabIndex={-1} className="nh-h1 mt-4 text-[var(--foreground)] outline-none">{p.nombre}</h1>
            <div className="mt-4">
              <Valoracion media={resumen.media} total={resumen.total} onVerOpiniones={() => irA("opiniones")} />
            </div>
            <p className="nh-paragraph mt-4 text-[var(--foreground)]">
              Diseño de {ficha.disenador} · {p.ancho} × {p.fondo} × {p.alto} cm
            </p>

            {cabe !== null && hueco && (
              <button
                type="button"
                onClick={() => irA("medidas")}
                className={`nh-small nh-focus mt-3 flex w-fit items-center gap-[6px] rounded-full px-3 py-1 ${cabe ? "bg-[var(--success)] text-[var(--success-foreground)]" : "bg-[var(--red-600)] text-white"}`}
              >
                {cabe ? <Check aria-hidden className="size-[14px]" /> : <Ruler aria-hidden className="size-[14px]" />}
                {cabe ? `Cabe en tu hueco de ${hueco.ancho} × ${hueco.fondo} cm` : `No cabe en tu hueco de ${hueco.ancho} × ${hueco.fondo} cm`}
              </button>
            )}

            <p className="mt-4 flex flex-wrap items-baseline gap-2 text-[var(--foreground)]">
              <span className="text-[28px] font-semibold leading-8">{formatoPrecio(p.precio).replace(" €", "€")}</span>
              <span className="nh-muted text-[var(--muted-foreground)]">
                con envío a {codigoPostal}{" "}
                <button type="button" onClick={abrirEnvio} className={`${enlace} nh-muted text-[var(--link)]`}>Cambiar</button>
              </span>
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                aria-pressed={guardada}
                onClick={() => guardar()}
                className={`${botonPrimario} ${guardada ? "bg-[var(--ash-grey)] text-[var(--foreground)] hover:bg-[var(--accent)]" : "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-pressed)]"}`}
              >
                {guardada && <Heart aria-hidden className="size-[18px]" fill="currentColor" strokeWidth={0} />}
                {guardada ? "Guardada en favoritos" : "Guardar en favoritos"}
              </button>
              <button
                type="button"
                onClick={() => avisar({ tipo: "Información", mensaje: `En la web real, esto abre la ficha de ${p.marca} en una pestaña nueva.` })}
                className={`${botonPrimario} border border-[var(--accent)] bg-white text-[var(--foreground)] hover:bg-[var(--white-linen)]`}
              >
                Ver en la web de {p.marca}
                <ExternalLink aria-hidden className="size-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <SelloDeConfianza etiqueta="Diseño" titulo={ficha.disenador} nota={ficha.disenadorNota} />
              <SelloDeConfianza etiqueta="Origen" titulo={`Fabricado en ${ficha.origenPais}`} nota={ficha.origenNota} />
              <SelloDeConfianza etiqueta="Garantía" titulo={`${ficha.garantiaAnos} años`} nota={ficha.garantiaNota} />
              <SelloDeConfianza etiqueta="Devolución" titulo="30 días, recogida gratis" nota={ficha.devolucionNota} />
            </div>

            <nav aria-label="En esta página" className="nh-muted mt-4 flex flex-wrap items-center gap-2 text-[var(--muted-foreground)]">
              <span>Saltar a:</span>
              {[["medidas", "Medidas y envío"], ["materiales", "Materiales"], ["origen", "Origen"], ["opiniones", "Opiniones"]].map(([sel, txt], i) => (
                <span key={sel} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>·</span>}
                  <button type="button" onClick={() => irA(sel)} className={`${enlace} text-[var(--link)]`}>{txt}</button>
                </span>
              ))}
            </nav>
          </div>
        </div>

        {/* ---------- Medidas y envío (Tabs + ¿Cabe en mi hueco?) ---------- */}
        <section id="medidas" ref={tabsRef} aria-labelledby="t-medidas" className="mt-12 grid scroll-mt-20 gap-12 border-t border-[var(--border)] pt-10 lg:grid-cols-[688fr_440fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 id="t-medidas" className="nh-h2 text-[var(--foreground)]">Medidas y envío</h2>
            <TabsPieza
              key={tabs.clave}
              pestanaInicial={tabs.pestana}
              estadoEnvioInicial={tabs.envio}
              codigoPostalInicial={codigoPostal}
              medidas={{ ancho: p.ancho, fondo: p.fondo, alto: p.alto, alturaAsiento: ficha.alturaAsiento, peso: ficha.peso }}
              materiales={[
                ...ficha.composicion.filter((c) => c.parte !== "Cojines").map((c) => ({ etiqueta: c.parte, valor: c.material })),
                { etiqueta: "Cuidados", valor: ficha.composicion[1].cuidados.replace(/\.$/, "").replace(/^./, (l) => l.toUpperCase()) },
              ]}
              onCodigoPostal={(cp) => { guardarCodigoPostal(cp); avisar({ mensaje: `Precio con envío a ${cp} actualizado` }); }}
              onPreguntar={() => avisar({ tipo: "Información", mensaje: `Hemos enviado tu pregunta a ${p.marca}. Te avisaremos por correo.` })}
            />
          </div>

          <div className="flex flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--white-linen)] p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="nh-h4 text-[var(--foreground)]">¿Cabe en tu hueco?</h3>
              {!editandoHueco && (
                <button type="button" onClick={() => setEditandoHueco(true)} className={`${enlace} nh-button text-[var(--link)]`}>
                  {hueco ? "Cambiar medidas" : "Añadir medidas"}
                </button>
              )}
            </div>

            {editandoHueco ? (
              <form onSubmit={aplicarHueco} className="flex flex-col gap-3" noValidate>
                <div className="flex flex-wrap items-end gap-3">
                  {(["ancho", "fondo"] as const).map((k) => (
                    <label key={k} className="flex flex-col gap-1">
                      <span className="nh-small capitalize text-[var(--foreground)]">{k} (cm)</span>
                      <input
                        inputMode="numeric"
                        autoFocus={k === "ancho"}
                        value={borrador[k]}
                        aria-invalid={!!errorHueco || undefined}
                        onChange={(e) => setBorrador((b) => ({ ...b, [k]: e.target.value.replace(/\D/g, "").slice(0, 3) }))}
                        className={`nh-product-name h-10 w-24 rounded-[var(--radius)] bg-white px-3 text-[var(--foreground)] outline-none ${errorHueco ? "border-2 border-[var(--destructive)]" : "border border-[var(--input)] focus:border-2 focus:border-[var(--ring)]"}`}
                      />
                    </label>
                  ))}
                  <button type="submit" className="nh-button nh-focus h-10 rounded-[var(--radius)] bg-[var(--primary)] px-4 text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">Comprobar</button>
                  <button type="button" onClick={() => { setEditandoHueco(false); setErrorHueco(null); }} className="nh-button nh-focus h-10 rounded-[var(--radius)] px-3 text-[var(--foreground)] hover:bg-[var(--accent)]">Cancelar</button>
                </div>
                {errorHueco && <p role="alert" className="nh-muted text-[var(--destructive)]">{errorHueco}</p>}
              </form>
            ) : hueco ? (
              <p aria-live="polite" className={`nh-paragraph flex items-start gap-2 ${cabe ? "text-[var(--foreground)]" : "text-[var(--destructive)]"}`}>
                {cabe ? <Check aria-hidden className="mt-[3px] size-4 shrink-0 text-[var(--success)]" /> : <X aria-hidden className="mt-[3px] size-4 shrink-0" />}
                {cabe
                  ? `Sí. Te sobran ${hueco.ancho - p.ancho} cm de ancho y ${hueco.fondo - p.fondo} cm de fondo.`
                  : `No. ${p.ancho > hueco.ancho ? `Mide ${p.ancho - hueco.ancho} cm más de ancho` : ""}${p.ancho > hueco.ancho && p.fondo > hueco.fondo ? " y " : ""}${p.fondo > hueco.fondo ? `${p.ancho > hueco.ancho ? "" : "Mide "}${p.fondo - hueco.fondo} cm más de fondo` : ""} que tu hueco.`}
              </p>
            ) : (
              <p className="nh-paragraph text-[var(--muted-foreground)]">Indica el ancho y el fondo del sitio donde irá y te decimos si cabe.</p>
            )}

            <PlanoHueco pieza={{ ancho: p.ancho, fondo: p.fondo }} hueco={hueco} cabe={cabe} />
            <p className="nh-muted text-[var(--muted-foreground)]">Vista desde arriba, a escala. Deja al menos 5 cm a cada lado para poder moverlo al limpiar.</p>
          </div>
        </section>

        {/* ---------- Materiales y origen ---------- */}
        <div className="mt-12 grid gap-12 border-t border-[var(--border)] pt-10 lg:grid-cols-[688fr_440fr] lg:gap-16">
          <section id="materiales" aria-labelledby="t-materiales" className="scroll-mt-20">
            <h2 id="t-materiales" className="nh-h2 text-[var(--foreground)]">Materiales y acabados</h2>
            <p className="nh-paragraph text-[var(--foreground)]">Cada parte con su material y su acabado. Los nombres son los mismos en todas las marcas de NORDHJEM.</p>
            <ul>{ficha.composicion.map((c) => <FilaDeMaterial key={c.parte} c={c} />)}</ul>
          </section>

          <section id="origen" aria-labelledby="t-origen" className="flex scroll-mt-20 flex-col gap-4">
            <h2 id="t-origen" className="nh-h2 text-[var(--foreground)]">Origen y fabricación</h2>
            <p className="nh-paragraph text-[var(--foreground)]">{ficha.historia}</p>
            <SelloDeConfianza etiqueta="Origen" titulo={`Fabricado en ${ficha.origenPais}`} nota={ficha.origenNota} />
            <SelloDeConfianza etiqueta="Certificaciones" titulo={ficha.certificaciones} nota={ficha.certificacionesNota} />
            <SelloDeConfianza etiqueta="Garantía" titulo={`${ficha.garantiaAnos} años de la marca`} nota={`${ficha.garantiaNota.replace(/\.$/, "")}. No cubre el desgaste normal.`} />
            <ul className="grid grid-cols-3 gap-3">
              {ficha.fotos.slice(1, 4).map((f) => (
                <li key={f.src}><img src={f.src} alt={f.alt} loading="lazy" className="aspect-[138/104] w-full rounded-[var(--radius)] object-cover" /></li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {/* ---------- Opiniones (banda aparte, fuera de la ficha) ---------- */}
      <section id="opiniones" ref={opinionesRef} aria-labelledby="t-opiniones" className="scroll-mt-16">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 pb-16 pt-7 lg:px-[124px]">
          <div className="flex flex-col gap-1">
            <p className="nh-overline text-[var(--muted-foreground)]">Opiniones de compradores</p>
            <h2 id="t-opiniones" className="nh-h2 text-[var(--foreground)]">Qué dicen quienes ya tienen el {p.nombre.split(",")[0].replace(/^Sofá (cama )?/, "")}</h2>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[360px_1fr]">
            <div className="lg:sticky lg:top-20">
              <ResumenDeOpiniones
                media={resumen.media}
                total={resumen.total}
                reparto={resumen.reparto}
                conFotos={resumen.conFotos}
                masDeUnAno={resumen.masDeUnAno}
                estrellas={estrellas}
                soloFotos={soloFotos}
                soloLargo={soloLargo}
                onEstrellas={(e) => filtrar(() => setEstrellas(e))}
                onFotos={() => filtrar(() => setSoloFotos((v) => !v))}
                onLargo={() => filtrar(() => setSoloLargo((v) => !v))}
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="nh-h2 text-[var(--foreground)]" aria-live="polite">
                  {hayFiltros ? `${filtradas.length} de ${resumen.total} opiniones` : `${resumen.total} opiniones`}
                </h3>
                {hayFiltros && (
                  <button type="button" onClick={quitarFiltros} className="nh-small nh-focus h-7 rounded-[6px] px-[10px] text-[var(--foreground)] hover:bg-[var(--accent)]">Quitar filtros</button>
                )}
                <div className="ml-auto">
                  <BotonDeFiltro etiqueta={`Ordenar: ${orden}`} alinear="derecha">
                    {(cerrar) => (
                      <ul role="listbox" aria-label="Ordenar opiniones" className="flex flex-col gap-1">
                        {ORDENES.map((o) => (
                          <li key={o} role="option" aria-selected={o === orden}>
                            <button
                              type="button"
                              onClick={() => { setOrden(o); setVisibles(PRIMERA_TANDA); cerrar(); }}
                              className={`nh-paragraph nh-focus flex min-h-9 w-full items-center whitespace-nowrap rounded-[var(--radius)] border-l-[3px] px-3 text-left text-[var(--foreground)] hover:bg-[var(--muted)] ${o === orden ? "border-[var(--primary)] bg-[var(--muted)] font-medium" : "border-transparent"}`}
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

              {filtradas.length === 0 ? (
                <div role="status" className="flex flex-col items-center gap-3 rounded-[var(--radius-xl)] border border-dashed border-[var(--cadet-grey)] px-6 py-12 text-center">
                  <p className="nh-h4 text-[var(--foreground)]">No hay opiniones con estos filtros</p>
                  <button type="button" onClick={quitarFiltros} className="nh-button nh-focus h-10 rounded-[var(--radius)] bg-[var(--primary)] px-4 text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">Quitar filtros</button>
                </div>
              ) : (
                <ul ref={listaRef} className="flex flex-col gap-4" aria-busy={cargandoMas}>
                  {filtradas.slice(0, visibles).map((o) => (
                    <TarjetaDeOpinion
                      key={o.id}
                      opinion={o}
                      util={utiles.has(o.id)}
                      onUtil={() => setUtiles((s) => { const n = new Set(s); if (n.has(o.id)) n.delete(o.id); else n.add(o.id); return n; })}
                      onFoto={setFotoOpinion}
                    />
                  ))}
                  {cargandoMas && Array.from({ length: Math.min(2, quedan) }, (_, k) => <TarjetaDeOpinionCargando key={k} />)}
                </ul>
              )}

              {quedan > 0 && !cargandoMas && (
                <button type="button" onClick={verMas} className="nh-button nh-focus h-11 w-fit rounded-[var(--radius)] border border-[var(--accent)] bg-white px-4 text-[var(--foreground)] hover:bg-[var(--white-linen)]">
                  Ver {Math.min(TANDA, quedan)} opiniones más <span className="text-[var(--muted-foreground)]">({quedan} sin ver)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Piezas parecidas ---------- */}
      {parecidas.length > 0 && (
        <section aria-labelledby="t-parecidas" className="border-t border-[var(--border)]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 pb-20 pt-14 lg:px-[124px]">
            <div className="flex flex-col gap-1">
              <p className="nh-overline text-[var(--muted-foreground)]">Sigue comparando</p>
              <h2 id="t-parecidas" className="nh-h2 text-[var(--foreground)]">
                {hueco ? `Otros sofás de estilo ${p.estilo.toLowerCase()} que caben en tu hueco` : `Otros sofás de estilo ${p.estilo.toLowerCase()}`}
              </h2>
            </div>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6 xl:grid-cols-4">
              {parecidas.map((x) => (
                <TarjetaDePieza key={x.id} pieza={x} guardada={favoritos.includes(x.id)} onGuardar={() => guardar(x.id, x.nombre)} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <dialog
        ref={dialogoFoto}
        aria-label="Foto de la opinión"
        onClose={() => setFotoOpinion(null)}
        onClick={(e) => { if (e.target === dialogoFoto.current) dialogoFoto.current.close(); }}
        className="m-auto overflow-visible rounded-[var(--radius-xl)] bg-transparent p-0 backdrop:bg-[var(--primary)]/70"
      >
        {fotoOpinion && <img src={fotoOpinion} alt="Foto de la opinión" className="w-[min(420px,85vw)] rounded-[var(--radius-xl)] object-cover" />}
        <button type="button" aria-label="Cerrar" onClick={() => dialogoFoto.current?.close()} className="nh-focus absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-full bg-white text-[var(--foreground)] shadow">
          <X aria-hidden className="size-5" />
        </button>
      </dialog>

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

/* Plano a escala, visto desde arriba: el hueco (discontinuo) y la huella de la pieza */
function PlanoHueco({ pieza, hueco, cabe }: { pieza: { ancho: number; fondo: number }; hueco: { ancho: number; fondo: number } | null; cabe: boolean | null }) {
  const W = 380, H = 190, margen = 16;
  const maxAncho = Math.max(pieza.ancho, hueco?.ancho ?? 0);
  const maxFondo = Math.max(pieza.fondo, hueco?.fondo ?? 0);
  const escala = Math.min((W - margen * 2) / maxAncho, (H - margen * 2 - 18) / maxFondo);
  const caja = (a: number, f: number) => ({ x: (W - a * escala) / 2, y: margen, w: a * escala, h: f * escala });
  const s = caja(pieza.ancho, pieza.fondo);
  const h = hueco && caja(hueco.ancho, hueco.fondo);
  const color = cabe === false ? "var(--red-600)" : "var(--primary)";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={hueco ? `Plano: sofá de ${pieza.ancho} × ${pieza.fondo} cm dentro de un hueco de ${hueco.ancho} × ${hueco.fondo} cm` : `Plano: sofá de ${pieza.ancho} × ${pieza.fondo} cm`}>
      {h && <rect x={h.x} y={h.y} width={h.w} height={h.h} rx={4} fill="white" stroke="var(--cadet-grey-800)" strokeDasharray="6 4" strokeWidth={1.5} />}
      <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={8} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={2} className="transition-all duration-300" />
      <rect x={s.x + 6} y={s.y + 6} width={s.w - 12} height={Math.max(6, s.h * 0.28)} rx={4} fill={color} fillOpacity={0.22} />
      <text x={W / 2} y={s.y + s.h / 2 + 8} textAnchor="middle" fontSize="13" fontWeight={600} fill={color} fontFamily="Jost, sans-serif">{pieza.ancho} × {pieza.fondo} cm</text>
      {h && <text x={W / 2} y={Math.max(h.y + h.h, s.y + s.h) + 16} textAnchor="middle" fontSize="11" fill="var(--cadet-grey-800)" fontFamily="Jost, sans-serif">Tu hueco: {hueco!.ancho} × {hueco!.fondo} cm</text>}
    </svg>
  );
}
