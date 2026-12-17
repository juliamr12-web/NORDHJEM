import { ThumbsUp } from "lucide-react";
import { formatoFecha, type Opinion } from "../data/ficha";
import { Estrellas } from "./Valoracion";

/* Tarjeta de opinión (146:1212): estrellas, «Compra verificada», tiempo de uso, título, texto,
   fotos opcionales, autor · ciudad · fecha y «¿Te ha sido útil?» (botón conmutador, +1). */
type Props = {
  opinion: Opinion;
  util: boolean;
  onUtil: () => void;
  onFoto?: (src: string) => void;
};

export default function TarjetaDeOpinion({ opinion: o, util, onUtil, onFoto }: Props) {
  return (
    <li className="flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--cadet-grey)] bg-[var(--card)] px-6 py-5">
      <div className="flex flex-wrap items-center gap-3">
        <Estrellas valor={o.estrellas} tamano={15} />
        <span className="nh-small rounded-full bg-[var(--success)] px-2 py-[2px] text-[var(--success-foreground)]">Compra verificada</span>
        <span className="nh-small rounded-full bg-[var(--muted)] px-2 py-[2px] text-[var(--foreground)]">{o.uso}</span>
      </div>
      <h3 className="nh-h4 text-[var(--foreground)]">{o.titulo}</h3>
      <p className="nh-paragraph text-[var(--foreground)]">{o.texto}</p>
      {o.fotos.length > 0 && (
        <ul className="flex gap-2">
          {o.fotos.map((src, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => onFoto?.(src)}
                aria-label={`Ver foto ${i + 1} de ${o.autor}`}
                className="nh-focus block overflow-hidden rounded-[var(--radius)] transition-opacity hover:opacity-85"
              >
                <img src={src} alt="" loading="lazy" className="size-[88px] object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="nh-muted text-[var(--muted-foreground)]">{o.autor} · {o.ciudad} · {formatoFecha(o.fecha)}</p>
        <button
          type="button"
          aria-pressed={util}
          onClick={onUtil}
          className={`nh-small nh-focus flex h-8 items-center gap-[6px] rounded-[6px] px-2 transition-colors ${util ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "text-[var(--foreground)] hover:bg-[var(--accent)]"}`}
        >
          {util && <ThumbsUp aria-hidden className="size-[14px]" fill="currentColor" strokeWidth={0} />}
          ¿Te ha sido útil? ({o.util + (util ? 1 : 0)})
        </button>
      </div>
    </li>
  );
}

export function TarjetaDeOpinionCargando() {
  return (
    <li aria-hidden className="flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--border)] bg-white px-6 py-5">
      <span className="nh-skeleton h-4 w-64" />
      <span className="nh-skeleton h-5 w-48" />
      <span className="nh-skeleton h-4 w-full" />
      <span className="nh-skeleton h-4 w-3/4" />
      <span className="nh-skeleton h-3 w-40" />
    </li>
  );
}
