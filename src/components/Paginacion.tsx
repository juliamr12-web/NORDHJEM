import { Loader2 } from "lucide-react";

/* Paginación_example (139:2054)
   Variantes: Escritorio · Pocas páginas · Una página (solo recuento) · Primera/Última página
   · Cargando · Error (Reintentar) · Móvil. Anterior/Siguiente desactivados al 60 % de opacidad. */
type Props = {
  pagina: number;
  total: number; // número de piezas
  porPagina: number;
  cargando?: boolean;
  error?: boolean;
  onCambiar: (p: number) => void;
  onReintentar?: () => void;
};

function paginasVisibles(actual: number, ultima: number): (number | "…")[] {
  if (ultima <= 7) return Array.from({ length: ultima }, (_, i) => i + 1);
  const set = new Set([1, ultima, actual - 1, actual, actual + 1].filter((n) => n >= 1 && n <= ultima));
  const orden = [...set].sort((a, b) => a - b);
  const res: (number | "…")[] = [];
  orden.forEach((n, i) => { if (i && n - orden[i - 1] > 1) res.push("…"); res.push(n); });
  return res;
}

export default function Paginacion({ pagina, total, porPagina, cargando, error, onCambiar, onReintentar }: Props) {
  const ultima = Math.max(1, Math.ceil(total / porPagina));
  const desde = total === 0 ? 0 : (pagina - 1) * porPagina + 1;
  const hasta = Math.min(pagina * porPagina, total);
  const recuento = `Piezas ${desde}–${hasta} de ${total}`;

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 pt-4">
        <p className="nh-paragraph text-[var(--destructive)]">No hemos podido cargar la página {pagina}.</p>
        <button type="button" onClick={onReintentar} className="nh-button nh-focus h-11 rounded-[var(--radius)] border border-[var(--border)] px-4 text-[var(--link)] hover:bg-[var(--accent)]">
          Reintentar
        </button>
      </div>
    );
  }

  if (ultima === 1) {
    return <p className="nh-paragraph pt-4 text-center text-[var(--foreground)]">{total === 1 ? "1 pieza" : `${total} piezas`}</p>;
  }

  const base = "nh-button nh-focus flex h-11 min-w-11 items-center justify-center rounded-[var(--radius)] px-2 transition-[background-color,transform] duration-150";
  const flecha = (dir: "Anterior" | "Siguiente") => {
    const destino = dir === "Anterior" ? pagina - 1 : pagina + 1;
    const desactivado = destino < 1 || destino > ultima || cargando;
    return (
      <li>
        <button
          type="button"
          disabled={desactivado}
          aria-label={`${dir === "Anterior" ? "Página anterior" : "Página siguiente"}`}
          onClick={() => onCambiar(destino)}
          className={`${base} gap-1 border border-[var(--border)] px-3 text-[var(--link)] enabled:hover:bg-[var(--accent)] enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:text-[var(--muted-foreground)] disabled:opacity-60`}
        >
          {dir === "Anterior" ? <>‹ <span className="hidden sm:inline">Anterior</span></> : <><span className="hidden sm:inline">Siguiente</span> ›</>}
        </button>
      </li>
    );
  };

  return (
    <nav aria-label="Paginación" className="flex flex-col items-center gap-3 pt-4">
      <ul className="flex items-center gap-2">
        {flecha("Anterior")}
        {paginasVisibles(pagina, ultima).map((n, i) =>
          n === "…" ? (
            <li key={`e${i}`} aria-hidden className="nh-button flex h-11 min-w-8 items-center justify-center text-[var(--muted-foreground)]">…</li>
          ) : (
            <li key={n} className="hidden sm:block">
              {n === pagina ? (
                <span aria-current="page" className={`${base} bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]`}>
                  {cargando ? <Loader2 aria-label="Cargando" className="size-4 animate-spin" /> : n}
                </span>
              ) : (
                <button
                  type="button"
                  disabled={cargando}
                  aria-label={`Página ${n}`}
                  onClick={() => onCambiar(n)}
                  className={`${base} border border-[var(--border)] text-[var(--link)] hover:bg-[var(--accent)] active:scale-[0.97] disabled:opacity-60`}
                >
                  {n}
                </button>
              )}
            </li>
          ),
        )}
        <li className="nh-paragraph px-2 sm:hidden">{pagina} de {ultima}</li>
        {flecha("Siguiente")}
      </ul>
      <p className="nh-paragraph text-[var(--foreground)]" aria-live="polite">
        {cargando ? "Cargando…" : `Página ${pagina} de ${ultima} · ${recuento}`}
      </p>
    </nav>
  );
}
