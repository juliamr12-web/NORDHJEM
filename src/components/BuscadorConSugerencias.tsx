import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Search, X, Loader2 } from "lucide-react";

/* Buscador con sugerencias (157:1276)
   Estados: Cerrado · Vacío · Buscando · Con sugerencias · Sin coincidencias
   Patrón combobox con lista (WAI-ARIA): ↑ ↓ para moverse, Enter elige, Esc cierra. */
export type Sugerencia = { texto: string; tipo: "Tipo de pieza" | "Marca" };

type Props = {
  valor: string;
  sugerencias: Sugerencia[];
  onBuscar: (texto: string) => void;
  retardoMs?: number;
};

export default function BuscadorConSugerencias({ valor, sugerencias, onBuscar, retardoMs = 350 }: Props) {
  const [texto, setTexto] = useState(valor);
  const [abierto, setAbierto] = useState(false);
  const [buscando, setBuscando] = useState(false);
  const [activa, setActiva] = useState(-1);
  const id = useId();
  const timer = useRef<number | undefined>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setTexto(valor), [valor]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const coincidencias = useMemo(() => {
    const t = texto.trim().toLowerCase();
    if (!t) return [];
    return sugerencias.filter((s) => s.texto.toLowerCase().includes(t)).slice(0, 6);
  }, [texto, sugerencias]);

  function escribir(v: string) {
    setTexto(v);
    setActiva(-1);
    setAbierto(true);
    setBuscando(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setBuscando(false), retardoMs);
  }

  function elegir(v: string) {
    setTexto(v);
    setAbierto(false);
    onBuscar(v);
  }

  const estado: "Cerrado" | "Vacío" | "Buscando" | "Con sugerencias" | "Sin coincidencias" =
    !abierto ? "Cerrado" : !texto.trim() ? "Vacío" : buscando ? "Buscando" : coincidencias.length ? "Con sugerencias" : "Sin coincidencias";

  const mostrarLista = estado === "Con sugerencias" || estado === "Sin coincidencias" || estado === "Buscando";

  return (
    <div className="relative flex w-full flex-col gap-2">
      <label htmlFor={`${id}-input`} className="nh-small text-[var(--foreground)]">
        Buscar en todo el catálogo
      </label>
      <div className="flex h-[52px] items-center gap-[10px] rounded-[var(--radius)] border border-[var(--input)] bg-white pl-4 pr-2 transition-shadow focus-within:border-[var(--ring)] focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--ring)_20%,transparent)]">
        {estado === "Buscando"
          ? <Loader2 aria-hidden className="size-5 shrink-0 animate-spin text-[var(--muted-foreground)]" />
          : <Search aria-hidden className="size-5 shrink-0 text-[var(--foreground)]" strokeWidth={1.75} />}
        <input
          ref={inputRef}
          id={`${id}-input`}
          role="combobox"
          aria-expanded={mostrarLista}
          aria-controls={`${id}-lista`}
          aria-autocomplete="list"
          aria-activedescendant={activa >= 0 ? `${id}-op-${activa}` : undefined}
          autoComplete="off"
          placeholder="Sofá, mesa, HAY…"
          value={texto}
          onChange={(e) => escribir(e.target.value)}
          onFocus={() => setAbierto(true)}
          onBlur={() => window.setTimeout(() => setAbierto(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && coincidencias.length) { e.preventDefault(); setAbierto(true); setActiva((a) => (a + 1) % coincidencias.length); }
            else if (e.key === "ArrowUp" && coincidencias.length) { e.preventDefault(); setActiva((a) => (a <= 0 ? coincidencias.length - 1 : a - 1)); }
            else if (e.key === "Enter") { e.preventDefault(); elegir(activa >= 0 ? coincidencias[activa].texto : texto); }
            else if (e.key === "Escape") { setAbierto(false); }
          }}
          className="nh-paragraph min-w-0 flex-1 bg-transparent text-[var(--foreground)] outline-none placeholder:text-[var(--input-placeholder)]"
        />
        {texto && (
          <button
            type="button"
            aria-label="Borrar búsqueda"
            onClick={() => { setTexto(""); onBuscar(""); inputRef.current?.focus(); }}
            className="nh-focus flex size-9 items-center justify-center rounded-[var(--radius)] text-[var(--foreground)] hover:bg-[var(--accent)]"
          >
            <X aria-hidden className="size-4" />
          </button>
        )}
      </div>

      <ul
        id={`${id}-lista`}
        role="listbox"
        aria-label="Sugerencias"
        hidden={!mostrarLista}
        className="absolute left-0 right-0 top-[calc(100%+6px)] z-20 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white py-1 shadow-[0_8px_24px_rgba(54,69,79,0.12)]"
      >
        {estado === "Buscando" && (
          <li className="flex flex-col gap-2 px-4 py-3" aria-hidden>
            <span className="nh-skeleton h-[14px] w-40" />
            <span className="nh-skeleton h-[14px] w-28" />
          </li>
        )}
        {estado === "Sin coincidencias" && (
          <li className="nh-paragraph px-4 py-3 text-[var(--muted-foreground)]" role="option" aria-disabled>
            No encontramos «{texto}». Prueba con «sofá», «mesa» o el nombre de una marca.
          </li>
        )}
        {estado === "Con sugerencias" &&
          coincidencias.map((s, i) => (
            <li
              key={s.texto}
              id={`${id}-op-${i}`}
              role="option"
              aria-selected={i === activa}
              onMouseDown={(e) => { e.preventDefault(); elegir(s.texto); }}
              onMouseEnter={() => setActiva(i)}
              className={`flex cursor-pointer items-center justify-between border-l-[3px] px-4 py-[10px] ${i === activa ? "border-[var(--primary)] bg-[var(--muted)]" : "border-transparent"}`}
            >
              <span className="nh-paragraph text-[var(--foreground)]">{s.texto}</span>
              <span className="nh-muted text-[var(--muted-foreground)]">{s.tipo}</span>
            </li>
          ))}
      </ul>
      <p className="sr-only" aria-live="polite">
        {estado === "Con sugerencias" ? `${coincidencias.length} sugerencias` : estado === "Sin coincidencias" ? "Sin coincidencias" : ""}
      </p>
    </div>
  );
}
