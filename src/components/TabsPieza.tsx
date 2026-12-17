import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { MapPin } from "lucide-react";

/* Máquina de estados (skill state-machine)
   Pestañas: Medidas | Materiales | Envío  (clic, ← →, Inicio, Fin)
   Envío:
     Contenido      --Cambiar-->      Sin código postal
     Sin código postal --Añadir (CP válido)--> Calculando
     Calculando     --ok-->           Contenido
     Calculando     --sin cobertura--> Fuera de zona
     Calculando     --fallo-->        Error
     Error          --Reintentar-->   Calculando
     Error | Fuera de zona --Cambiar--> Sin código postal               */
export type Pestana = "Medidas" | "Materiales" | "Envío";
export type EstadoEnvio = "Contenido" | "Sin código postal" | "Calculando" | "Error" | "Fuera de zona";

const PESTANAS: Pestana[] = ["Medidas", "Materiales", "Envío"];

// Simulación del cálculo de envío (solo España peninsular)
function calcularEnvio(cp: string): "ok" | "fuera" | "error" {
  if (cp === "00000") return "error";                       // fuerza el error para probarlo
  if (/^(07|35|38|51|52)/.test(cp)) return "fuera";          // Baleares, Canarias, Ceuta, Melilla
  return "ok";
}

type Props = {
  pestanaInicial?: Pestana;
  estadoEnvioInicial?: EstadoEnvio;
  codigoPostalInicial?: string;
  /** Medidas: la marca no ha dado todos los datos */
  datoQueFalta?: boolean;
  retardoMs?: number;
  /** Para la galería: fuerza el siguiente resultado del cálculo */
  fallarSiguiente?: boolean;
  /** Datos de la pieza (en la ficha). Sin ellos, muestra los del Mags Soft de Figma. */
  medidas?: { ancho: number; fondo: number; alto: number; alturaAsiento: number | null; peso: number | null };
  materiales?: { etiqueta: string; valor: string }[];
  /** Avisa cuando el código postal cambia y el envío se ha calculado */
  onCodigoPostal?: (cp: string) => void;
  onPreguntar?: () => void;
};

export default function TabsPieza({
  pestanaInicial = "Medidas",
  estadoEnvioInicial = "Contenido",
  codigoPostalInicial = "46001",
  datoQueFalta = false,
  retardoMs = 1500,
  fallarSiguiente = false,
  medidas,
  materiales,
  onCodigoPostal,
  onPreguntar,
}: Props) {
  const [activa, setActiva] = useState<Pestana>(pestanaInicial);
  const [envio, setEnvio] = useState<EstadoEnvio>(estadoEnvioInicial);
  const [cp, setCp] = useState(codigoPostalInicial);
  const [borrador, setBorrador] = useState("");
  const [errorCp, setErrorCp] = useState<string | null>(null);
  const fallar = useRef(fallarSiguiente);
  const timer = useRef<number | undefined>(undefined);
  const id = useId();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const cpRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (envio === "Sin código postal") cpRef.current?.focus(); }, [envio]);

  function calcular(codigo: string) {
    setEnvio("Calculando");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const r = fallar.current ? "error" : calcularEnvio(codigo);
      fallar.current = false;
      setEnvio(r === "ok" ? "Contenido" : r === "fuera" ? "Fuera de zona" : "Error");
      if (r === "ok") onCodigoPostal?.(codigo);
    }, retardoMs);
  }

  function cambiar() { setBorrador(""); setErrorCp(null); setEnvio("Sin código postal"); }

  function anadir() {
    if (!/^\d{5}$/.test(borrador)) { setErrorCp("Escribe un código postal de 5 cifras."); cpRef.current?.focus(); return; }
    setCp(borrador); setErrorCp(null); calcular(borrador);
  }

  function onKeyTabs(e: KeyboardEvent<HTMLDivElement>) {
    const i = PESTANAS.indexOf(activa);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % PESTANAS.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + PESTANAS.length) % PESTANAS.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = PESTANAS.length - 1;
    else return;
    e.preventDefault();
    setActiva(PESTANAS[n]);
    tabsRef.current[n]?.focus();
  }

  const fila = (etiqueta: string, valor: React.ReactNode, apagado = false) => (
    <div className="flex w-full items-start justify-between gap-4 border-b border-[var(--border)] py-[10px] text-[var(--foreground)]">
      <span className="nh-paragraph">{etiqueta}</span>
      {typeof valor === "string"
        ? <span className={apagado ? "nh-paragraph text-[var(--muted-foreground)]" : "nh-product-name text-right"}>{valor}</span>
        : valor}
    </div>
  );

  const botonSecundario = "nh-button rounded-[var(--radius)] px-3 py-[6px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2";
  const enlace = "nh-button underline underline-offset-2 text-[var(--link)] hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-[4px]";

  const selectorEnvio = envio === "Sin código postal" ? (
    <form
      onSubmit={(e) => { e.preventDefault(); anadir(); }}
      className="flex flex-wrap items-center gap-[10px] rounded-[var(--radius)] bg-[var(--muted)] py-[6px] pl-3 pr-[6px]"
    >
      <MapPin aria-hidden className="size-6 text-[var(--muted-foreground)]" strokeWidth={1.5} />
      <label htmlFor={`${id}-cp`} className="nh-muted italic text-[var(--muted-foreground)]">
        Indica tu código postal para ver el precio con envío
      </label>
      <input
        id={`${id}-cp`}
        ref={cpRef}
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="46001"
        value={borrador}
        aria-invalid={!!errorCp || undefined}
        aria-describedby={errorCp ? `${id}-cp-error` : undefined}
        onChange={(e) => { setBorrador(e.target.value.replace(/\D/g, "").slice(0, 5)); setErrorCp(null); }}
        className={`nh-product-name h-8 w-[84px] rounded-[var(--radius)] bg-[var(--input-bg)] px-2 text-[var(--card-foreground)] outline-none transition-[border-color] placeholder:font-normal placeholder:text-[var(--muted-foreground)] ${errorCp ? "border-2 border-[var(--destructive)]" : "border border-[var(--accent)] hover:border-[var(--ring)] focus:border-2 focus:border-[var(--ring)]"}`}
      />
      <button type="submit" className={`${botonSecundario} bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] active:scale-[0.98]`}>
        Añadir
      </button>
      {errorCp && <p id={`${id}-cp-error`} role="alert" className="nh-muted w-full text-[var(--destructive)]">{errorCp}</p>}
    </form>
  ) : (
    <div className="flex items-center gap-[10px] rounded-[var(--radius)] bg-[var(--muted)] py-[6px] pl-3 pr-[6px]">
      <MapPin aria-hidden className="size-6 text-[var(--muted-foreground)]" strokeWidth={1.5} />
      <span className="nh-muted text-[var(--muted-foreground)]">Envío a</span>
      <span className="nh-product-name text-[var(--card-foreground)]">{cp}</span>
      <button
        type="button"
        onClick={cambiar}
        disabled={envio === "Calculando"}
        className={`${botonSecundario} bg-[var(--white-linen)] text-[var(--muted-foreground)] hover:bg-[var(--accent)] active:scale-[0.98] disabled:cursor-progress disabled:opacity-60 disabled:hover:bg-[var(--white-linen)]`}
      >
        Cambiar
      </button>
    </div>
  );

  const panelEnvio = (
    <div aria-busy={envio === "Calculando"}>
      {selectorEnvio}
      <div className="h-3" />
      <div aria-live="polite">
        {envio === "Calculando" && (
          <p className="nh-muted text-[var(--muted-foreground)]">Calculando plazo y coste para {cp}…</p>
        )}
        {envio === "Fuera de zona" && (
          <p className="nh-paragraph text-[var(--muted-foreground)]">
            Todavía no enviamos a {cp}. Prueba con otro código postal o guarda la pieza en favoritos.
          </p>
        )}
      </div>
      {envio === "Error" && (
        <div role="alert" className="flex items-center gap-2 py-1">
          <span className="nh-paragraph text-[var(--destructive)]">No hemos podido calcular el envío.</span>
          <button type="button" onClick={() => calcular(cp)} className={`${enlace} min-h-[44px] px-2`}>Reintentar</button>
        </div>
      )}
      {envio === "Contenido" && <>{fila("Plazo de entrega", "2–4 semanas")}{fila("Entrega con montaje", "49 €")}</>}
      {envio === "Sin código postal" && <>{fila("Plazo de entrega", "Indica tu código postal", true)}{fila("Entrega con montaje", "Indica tu código postal", true)}</>}
      {envio === "Calculando" && <>
        {fila("Plazo de entrega", <span aria-hidden className="nh-skeleton mt-1 h-[14px] w-24" />)}
        {fila("Entrega con montaje", <span aria-hidden className="nh-skeleton mt-1 h-[14px] w-12" />)}
      </>}
      {fila("Devolución", "Gratis durante 30 días")}
    </div>
  );

  const m = medidas ?? { ancho: 228, fondo: 95, alto: 67, alturaAsiento: datoQueFalta ? null : 42, peso: datoQueFalta ? null : 64 };
  const falta = m.alturaAsiento === null || m.peso === null;
  const panelMedidas = (
    <div>
      {fila("Ancho", `${m.ancho} cm`)}
      {fila("Fondo", `${m.fondo} cm`)}
      {fila("Alto", `${m.alto} cm`)}
      {fila("Altura del asiento", m.alturaAsiento === null ? "Sin dato" : `${m.alturaAsiento} cm`, m.alturaAsiento === null)}
      {fila("Peso", m.peso === null ? "Sin dato" : `${m.peso} kg`, m.peso === null)}
      {falta && (
        <div className="flex flex-wrap items-center gap-3 pt-4">
          <p className="nh-muted text-[var(--muted-foreground)]">La marca no ha indicado algunas medidas. Pregúntale antes de comprar.</p>
          <button type="button" onClick={onPreguntar} className={enlace}>Preguntar a la marca</button>
        </div>
      )}
    </div>
  );

  const panelMateriales = (
    <div>
      {(materiales ?? [
        { etiqueta: "Estructura", valor: "Madera maciza de haya" },
        { etiqueta: "Tapizado", valor: "Bouclé, 90 % lana y 10 % poliamida" },
        { etiqueta: "Patas", valor: "Roble aceitado" },
        { etiqueta: "Cuidados", valor: "Aspirar con cepillo suave; limpieza en seco" },
      ]).map((x) => <div key={x.etiqueta}>{fila(x.etiqueta, x.valor)}</div>)}
    </div>
  );

  const paneles: Record<Pestana, React.JSX.Element> = { Medidas: panelMedidas, Materiales: panelMateriales, Envío: panelEnvio };

  return (
    <div className="flex w-full max-w-[696px] flex-col" style={{ fontFamily: "var(--font-sans)" }}>
      <div role="tablist" aria-label="Información de la pieza" onKeyDown={onKeyTabs} className="flex w-full border-b border-[var(--border)]">
        {PESTANAS.map((p, i) => {
          const sel = p === activa;
          return (
            <button
              key={p}
              ref={(el) => { tabsRef.current[i] = el; }}
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={sel}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={sel ? 0 : -1}
              onClick={() => setActiva(p)}
              className="group relative flex flex-col focus-visible:outline-none"
            >
              <span className="nh-button flex min-h-[41px] items-center justify-center rounded-t-[var(--radius)] px-4 text-[var(--link)] transition-colors duration-150 group-hover:bg-[var(--accent)] group-active:bg-[var(--accent)] group-active:opacity-80 group-focus-visible:ring-2 group-focus-visible:ring-inset group-focus-visible:ring-[var(--ring)]">
                {p}
              </span>
              <span className={`h-[3px] w-full transition-colors duration-200 ${sel ? "bg-[var(--primary)]" : "bg-transparent"}`} />
            </button>
          );
        })}
      </div>
      {PESTANAS.map((p, i) => (
        <div
          key={p}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={p !== activa}
          tabIndex={0}
          className="w-full pb-2 pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-[4px]"
        >
          {paneles[p]}
        </div>
      ))}
    </div>
  );
}
