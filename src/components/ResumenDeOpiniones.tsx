import { formatoMedia } from "../data/ficha";
import { Estrellas } from "./Valoracion";

/* Resumen de opiniones (146:1213)
   Barras por estrellas: son botones que filtran la lista (aria-pressed). Los chips «Con fotos» y
   «Más de 1 año de uso» también filtran. Estados de barra/chip: Por defecto · Hover · Foco · Activo. */
type Props = {
  media: number;
  total: number;
  reparto: number[]; // [5★, 4★, 3★, 2★, 1★]
  conFotos: number;
  masDeUnAno: number;
  estrellas: number | null;
  soloFotos: boolean;
  soloLargo: boolean;
  onEstrellas: (e: number | null) => void;
  onFotos: () => void;
  onLargo: () => void;
};

export default function ResumenDeOpiniones(p: Props) {
  const max = Math.max(1, ...p.reparto);
  const chip = (activo: boolean) =>
    `nh-small nh-focus h-8 rounded-full border px-3 transition-colors ${activo ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]" : "border-[var(--accent)] bg-[var(--white-linen)] text-[var(--foreground)] hover:bg-[var(--accent)]"}`;
  return (
    <div className="flex flex-col gap-5 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--white-linen)] p-6">
      <div className="flex items-center gap-3 text-[var(--foreground)]">
        <span className="text-[44px] font-semibold leading-[48px]">{formatoMedia(p.media)}</span>
        <div className="flex flex-col gap-1">
          <Estrellas valor={p.media} tamano={22} />
          <span className="nh-muted text-[var(--muted-foreground)]">{p.total} opiniones</span>
        </div>
      </div>

      <ul className="flex flex-col gap-1" aria-label="Filtrar por estrellas">
        {p.reparto.map((n, i) => {
          const e = 5 - i;
          const activo = p.estrellas === e;
          return (
            <li key={e}>
              <button
                type="button"
                aria-pressed={activo}
                disabled={n === 0}
                aria-label={`${e} ${e === 1 ? "estrella" : "estrellas"}: ${n} opiniones`}
                onClick={() => p.onEstrellas(activo ? null : e)}
                className={`nh-focus grid h-8 w-full grid-cols-[14px_1fr_28px] items-center gap-3 rounded-[6px] px-1 text-[var(--foreground)] transition-colors disabled:cursor-default ${activo ? "bg-[var(--accent)]" : "enabled:hover:bg-[var(--accent)]/60"}`}
              >
                <span className="nh-small text-left">{e}</span>
                <span className="h-[6px] overflow-hidden rounded-full bg-[var(--card)]">
                  <span className="block h-full rounded-full bg-[var(--primary)] transition-[width] duration-300" style={{ width: `${(n / max) * 100}%` }} />
                </span>
                <span className="nh-muted text-right text-[var(--muted-foreground)]">{n}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={p.soloFotos} onClick={p.onFotos} className={chip(p.soloFotos)}>Con fotos ({p.conFotos})</button>
        <button type="button" aria-pressed={p.soloLargo} onClick={p.onLargo} className={chip(p.soloLargo)}>Más de 1 año de uso ({p.masDeUnAno})</button>
      </div>

      <p className="nh-muted text-[var(--muted-foreground)]">Solo publicamos opiniones de compras confirmadas por la marca o la tienda.</p>
    </div>
  );
}
