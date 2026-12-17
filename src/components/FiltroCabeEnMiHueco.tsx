import { useEffect, useId, useRef, useState } from "react";
import { Ruler, Check, Loader2 } from "lucide-react";

/* Máquina de estados (skill state-machine)
   Vacío --foco/escribir--> Editando
   Editando --Aplicar (inválido)--> Error
   Editando --Aplicar (válido)--> Aplicando
   Error --foco/escribir--> Editando
   Aplicando --resultados>0--> Aplicado
   Aplicando --resultados=0--> Sin resultados
   Aplicado | Sin resultados --foco/escribir--> Editando
   Aplicado | Sin resultados --Quitar--> Vacío                         */
export type EstadoFiltro =
  | "Vacío" | "Editando" | "Error" | "Aplicando" | "Aplicado" | "Sin resultados";

const MIN = 20;
const MAX = 500;

// Catálogo de ejemplo: medidas de sofás en cm (ancho × fondo)
const SOFAS = [
  [180, 90], [200, 95], [210, 88], [220, 95], [160, 85], [240, 100],
  [190, 92], [175, 80], [230, 98], [205, 90], [150, 82], [215, 94],
  [260, 105], [280, 110], [300, 160],
];
export function contarQueCaben(ancho: number, fondo: number) {
  return SOFAS.filter(([a, f]) => a <= ancho && f <= fondo).length;
}

type Props = {
  tamano?: "Normal" | "Compacto";
  /** Fuerza un estado (galería). Si se omite, el componente es interactivo. */
  estadoInicial?: EstadoFiltro;
  anchoInicial?: string;
  fondoInicial?: string;
  /** Retardo simulado de la búsqueda (skill loading-states) */
  retardoMs?: number;
  onAplicar?: (ancho: number, fondo: number, resultados: number) => void;
  onQuitar?: () => void;
  /** Cuenta las piezas que caben (por defecto, el catálogo de ejemplo) */
  contar?: (ancho: number, fondo: number) => number;
};

export default function FiltroCabeEnMiHueco({
  tamano = "Normal",
  estadoInicial = "Vacío",
  anchoInicial = "",
  fondoInicial = "",
  retardoMs = 1200,
  onAplicar,
  onQuitar,
  contar = contarQueCaben,
}: Props) {
  const [estado, setEstado] = useState<EstadoFiltro>(estadoInicial);
  const [ancho, setAncho] = useState(anchoInicial);
  const [fondo, setFondo] = useState(fondoInicial);
  const [resultados, setResultados] = useState(() =>
    estadoInicial === "Aplicado" ? contar(+anchoInicial, +fondoInicial) : 0);
  const [errorCampo, setErrorCampo] = useState<"ancho" | "fondo" | null>(
    estadoInicial === "Error" ? "ancho" : null);
  const timer = useRef<number | undefined>(undefined);
  const id = useId();
  const anchoRef = useRef<HTMLInputElement>(null);
  const fondoRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const aplicando = estado === "Aplicando";
  const aplicado = estado === "Aplicado" || estado === "Sin resultados";
  const error = estado === "Error";

  function editar() {
    if (aplicando) return;
    if (estado !== "Editando") setEstado("Editando");
    setErrorCampo(null);
  }

  function aplicar() {
    if (aplicando) return;
    const a = Number(ancho), f = Number(fondo);
    const malAncho = !ancho || isNaN(a) || a < MIN || a > MAX;
    const malFondo = !fondo || isNaN(f) || f < MIN || f > MAX;
    if (malAncho || malFondo) {
      setErrorCampo(malAncho ? "ancho" : "fondo");
      setEstado("Error");
      (malAncho ? anchoRef : fondoRef).current?.focus();
      return;
    }
    setEstado("Aplicando");
    timer.current = window.setTimeout(() => {
      const n = contar(a, f);
      setResultados(n);
      setEstado(n > 0 ? "Aplicado" : "Sin resultados");
      onAplicar?.(a, f, n);
    }, retardoMs);
  }

  function quitar() {
    setAncho(""); setFondo(""); setResultados(0); setErrorCampo(null);
    setEstado("Vacío");
    onQuitar?.();
  }

  const mensajeError =
    errorCampo === "fondo"
      ? `El fondo debe estar entre ${MIN} y ${MAX} cm.`
      : `El ancho debe estar entre ${MIN} y ${MAX} cm.`;

  const ayuda = error
    ? mensajeError
    : tamano === "Compacto" && estado === "Aplicado"
      ? `${resultados} ${resultados === 1 ? "pieza cabe" : "piezas caben"} en tu hueco de ${ancho} × ${fondo} cm.`
    : tamano === "Compacto" && estado === "Sin resultados"
      ? `Ninguna pieza cabe en ${ancho} × ${fondo} cm. Prueba con otras medidas.`
    : aplicado
      ? "Solo ves piezas que caben en tu hueco. Cambia las medidas si quieres probar otras."
      : "Escribe el ancho y el fondo máximos de tu hueco.";

  const campo = (
    etiqueta: string,
    valor: string,
    set: (v: string) => void,
    ref: React.RefObject<HTMLInputElement | null>,
    clave: "ancho" | "fondo",
  ) => {
    const conError = error && errorCampo === clave;
    return (
      <label className="flex min-w-0 flex-1 flex-col gap-[6px]">
        <span className="nh-small text-[var(--card-foreground)]">{etiqueta}</span>
        <span
          className={[
            "group relative flex h-10 items-center justify-between rounded-[var(--radius)] bg-[var(--input-bg)] px-3 transition-[border-color,box-shadow] duration-150",
            conError
              ? "border-2 border-[var(--destructive)]"
              : aplicado
                ? "border-[1.5px] border-[var(--primary)]"
                : aplicando
                  ? "border border-[var(--muted-foreground)]"
                  : "border border-[var(--cadet-grey)] hover:border-[var(--ring)] focus-within:border-2 focus-within:border-[var(--ring)] focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--ring)_20%,transparent)]",
          ].join(" ")}
        >
          <input
            ref={ref}
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="0"
            value={valor}
            disabled={aplicando}
            aria-invalid={conError || undefined}
            aria-describedby={`${id}-ayuda`}
            onFocus={editar}
            onChange={(e) => { set(e.target.value.replace(/\D/g, "").slice(0, 4)); editar(); }}
            onKeyDown={(e) => e.key === "Enter" && aplicar()}
            className={[
              "w-full min-w-0 bg-transparent outline-none placeholder:text-[var(--input-placeholder)] disabled:cursor-progress",
              aplicado ? "nh-product-name text-[var(--card-foreground)]" : "nh-paragraph text-[var(--foreground)]",
            ].join(" ")}
          />
          <span className="flex shrink-0 items-center gap-[6px]">
            <span className="nh-muted text-[var(--muted-foreground)]">cm</span>
            {aplicado && <Check aria-hidden className="size-[14px] text-[var(--primary)]" strokeWidth={2.5} />}
          </span>
        </span>
      </label>
    );
  };

  const botonAplicar = (
    <button
      type="button"
      onClick={aplicar}
      disabled={aplicando}
      aria-busy={aplicando}
      className={[
        "nh-button flex h-10 items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 text-[var(--primary-foreground)] transition-[background-color,transform,opacity] duration-150",
        "hover:bg-[var(--primary-hover)] active:scale-[0.98] active:bg-[var(--primary-pressed)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--filtro-bg)]",
        "disabled:cursor-progress disabled:opacity-70 disabled:hover:bg-[var(--primary)] disabled:active:scale-100",
        tamano === "Compacto" ? "w-[140px]" : "w-full",
      ].join(" ")}
    >
      {aplicando && <Loader2 aria-hidden className="size-4 animate-spin" />}
      {aplicando ? "Buscando piezas que caben…" : "Aplicar"}
    </button>
  );

  const titulo = (
    <div className="flex items-center gap-2">
      <Ruler aria-hidden className="size-[18px] text-[var(--card-foreground)]" />
      <h3 className="nh-h4 text-[var(--card-foreground)]">¿Cabe en mi hueco?</h3>
    </div>
  );

  const ayudaEl = (
    <p
      id={`${id}-ayuda`}
      role={error ? "alert" : undefined}
      aria-live={error ? undefined : "polite"}
      className={`nh-muted ${error ? "text-[var(--destructive)]" : "text-[var(--muted-foreground)]"}`}
    >
      {ayuda}
    </p>
  );

  const contenedor = [
    "rounded-[var(--radius-xl)] border bg-[var(--filtro-bg)] p-5 transition-colors duration-200",
    aplicado ? "border-[var(--primary)]" : "border-[var(--ring)]",
  ].join(" ");

  if (tamano === "Compacto") {
    return (
      <section aria-label="¿Cabe en mi hueco?" className={`${contenedor} flex w-full flex-wrap items-end gap-4 md:flex-nowrap md:gap-6`}>
        <div className="flex min-w-0 flex-1 basis-full flex-col justify-center gap-1 self-center md:basis-auto">
          {titulo}
          {ayudaEl}
        </div>
        <div className="flex w-full gap-3 md:w-[340px]">
          {campo("Ancho máx.", ancho, setAncho, anchoRef, "ancho")}
          {campo("Fondo máx.", fondo, setFondo, fondoRef, "fondo")}
        </div>
        {aplicado ? (
          <button
            type="button"
            onClick={quitar}
            className="nh-button flex h-10 w-[140px] items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--primary)] bg-transparent text-[var(--primary)] transition-colors hover:bg-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
          >
            Quitar filtro
          </button>
        ) : botonAplicar}
      </section>
    );
  }

  function resultadoEl() {
    if (estado === "Sin resultados") {
      return (
        <div className="flex w-full items-center gap-2 rounded-[var(--radius)] bg-[var(--warning)] px-3 py-2">
          <p className="nh-small text-[var(--warning-foreground)]">
            Ningún sofá cabe en {ancho} × {fondo} cm. Prueba con otras medidas.
          </p>
        </div>
      );
    }
    return (
      <div className="flex w-full items-center gap-2 rounded-[var(--radius)] bg-[var(--success)] px-3 py-2">
        <Check aria-hidden className="size-[14px] text-[var(--success-foreground)]" strokeWidth={2.5} />
        <p className="nh-small text-[var(--success-foreground)]">
          {resultados} {resultados === 1 ? "sofá cabe" : "sofás caben"} en tu hueco
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="¿Cabe en mi hueco?"
      aria-busy={aplicando}
      className={`${contenedor} flex w-[360px] flex-col items-start gap-[10px]`}
    >
      <div className="flex w-full items-center justify-between">
        {titulo}
        {aplicado && (
          <button
            type="button"
            onClick={quitar}
            title="Quitar filtro"
            className="nh-small group flex items-center gap-1 rounded-[var(--radius)] bg-[var(--success)] px-2 py-[2px] text-[var(--success-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
          >
            <Check aria-hidden className="size-[14px]" strokeWidth={2.5} />
            <span className="group-hover:hidden">Filtro activo</span>
            <span className="hidden group-hover:inline">Quitar filtro</span>
          </button>
        )}
      </div>
      {ayudaEl}
      <div className="flex w-full items-start gap-3">
        {campo("Ancho máx.", ancho, setAncho, anchoRef, "ancho")}
        {campo("Fondo máx.", fondo, setFondo, fondoRef, "fondo")}
      </div>
      <div aria-live="polite" className="w-full">
        {aplicado ? resultadoEl() : botonAplicar}
      </div>
    </section>
  );
}
