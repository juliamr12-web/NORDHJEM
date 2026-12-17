import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/* Botón de filtro (156:1170): Por defecto · Abierto · Activo
   Abre un panel (disclosure con aria-expanded). Esc o clic fuera lo cierra y devuelve el foco. */
type Props = {
  etiqueta: string;
  activo?: boolean;
  alinear?: "izquierda" | "derecha";
  children: (cerrar: () => void) => ReactNode;
};

export default function BotonDeFiltro({ etiqueta, activo = false, alinear = "izquierda", children }: Props) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => { if (!raiz.current?.contains(e.target as Node)) setAbierto(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setAbierto(false); boton.current?.focus(); } };
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", fuera); document.removeEventListener("keydown", esc); };
  }, [abierto]);

  const cerrar = () => { setAbierto(false); boton.current?.focus(); };

  return (
    <div ref={raiz} className="relative">
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={`${id}-panel`}
        onClick={() => setAbierto((a) => !a)}
        className={[
          "nh-button nh-focus flex h-9 items-center gap-[6px] whitespace-nowrap rounded-[var(--radius)] border pl-[14px] pr-[10px] transition-colors duration-150",
          activo
            ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
            : abierto
              ? "border-[var(--primary)] bg-[var(--accent)] text-[var(--foreground)]"
              : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--accent)]",
        ].join(" ")}
      >
        {etiqueta}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-150 ${abierto ? "rotate-180" : ""}`} />
      </button>
      {abierto && (
        <div
          id={`${id}-panel`}
          className={`absolute top-[calc(100%+6px)] z-20 min-w-[240px] rounded-[var(--radius-xl)] border border-[var(--border)] bg-white p-4 shadow-[0_8px_24px_rgba(54,69,79,0.12)] ${alinear === "derecha" ? "right-0" : "left-0"}`}
        >
          {children(cerrar)}
        </div>
      )}
    </div>
  );
}

/* Lista de casillas reutilizable para Marca, Estilo, Material y Color */
export function ListaDeOpciones<T extends string>({
  leyenda, opciones, seleccion, contar, onCambiar,
}: {
  leyenda: string;
  opciones: readonly T[];
  seleccion: T[];
  contar?: (o: T) => number;
  onCambiar: (s: T[]) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="nh-small mb-2 text-[var(--muted-foreground)]">{leyenda}</legend>
      {opciones.map((o) => {
        const marcado = seleccion.includes(o);
        const n = contar?.(o);
        return (
          <label key={o} className="nh-paragraph flex min-h-9 cursor-pointer items-center gap-3 rounded-[var(--radius)] px-2 text-[var(--foreground)] hover:bg-[var(--muted)]">
            <input
              type="checkbox"
              checked={marcado}
              onChange={() => onCambiar(marcado ? seleccion.filter((s) => s !== o) : [...seleccion, o])}
              className="size-4 accent-[var(--primary)]"
            />
            <span className="flex-1">{o}</span>
            {n !== undefined && <span className="nh-muted text-[var(--muted-foreground)]">{n}</span>}
          </label>
        );
      })}
    </fieldset>
  );
}
