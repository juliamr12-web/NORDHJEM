import { Heart } from "lucide-react";
import { formatoPrecio, type Pieza } from "../data/catalogo";

/* Tarjeta de pieza_example (63:482 / Examples Library)
   Guardada No/Sí · Estado Por defecto/Hover/Foco · variante Cargando (esqueleto 280×364)
   El corazón es un botón aparte del enlace a la ficha (no se anidan elementos interactivos). */
type Props = {
  pieza: Pieza;
  guardada: boolean;
  onGuardar: () => void;
};

export default function TarjetaDePieza({ pieza, guardada, onGuardar }: Props) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--cadet-grey)] bg-[var(--card)] transition-shadow duration-150 focus-within:ring-2 focus-within:ring-[var(--ring)] focus-within:ring-offset-2 hover:shadow-[0_6px_20px_rgba(54,69,79,0.12)]">
      <div className="relative h-[210px] w-full overflow-hidden bg-[var(--muted)]">
        <img
          src={pieza.imagen}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <button
          type="button"
          aria-pressed={guardada}
          aria-label={guardada ? `Quitar ${pieza.nombre} de favoritos` : `Guardar ${pieza.nombre} en favoritos`}
          onClick={onGuardar}
          className={[
            "nh-focus absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full transition-[background-color,transform] duration-150 active:scale-90",
            guardada ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "bg-[var(--background)] text-[var(--foreground)] hover:bg-white",
          ].join(" ")}
        >
          <Heart aria-hidden className="size-[18px]" fill={guardada ? "currentColor" : "none"} strokeWidth={1.75} />
        </button>
      </div>
      <div className="flex flex-col gap-[6px] p-4">
        <span className="w-fit rounded-[4px] bg-[var(--primary)] px-2 py-[2px] text-[10px] font-medium uppercase leading-4 text-[var(--success-foreground)]">
          {pieza.estilo}
        </span>
        <p className="nh-overline text-[var(--muted-foreground)]">{pieza.marca}</p>
        <h3 className="nh-product-name text-[var(--card-foreground)]">
          {/* El enlace cubre toda la tarjeta (patrón «tarjeta con enlace principal») */}
          <a href={`#/pieza/${pieza.id}`} className="outline-none after:absolute after:inset-0 after:content-['']">
            {pieza.nombre}
          </a>
        </h3>
        <p className="nh-muted text-[var(--muted-foreground)]">
          {pieza.ancho} × {pieza.fondo} × {pieza.alto} cm
        </p>
        <p className="flex items-baseline gap-[6px]">
          <span className="nh-price text-[var(--card-foreground)]">{formatoPrecio(pieza.precio)}</span>
          <span className="nh-muted text-[var(--muted-foreground)]">con envío</span>
        </p>
      </div>
    </li>
  );
}

export function TarjetaDePiezaCargando() {
  return (
    <li aria-hidden className="flex h-[364px] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-white">
      <span className="nh-skeleton h-[210px] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-4">
        <span className="nh-skeleton h-4 w-16" />
        <span className="nh-skeleton h-3 w-12" />
        <span className="nh-skeleton h-4 w-44" />
        <span className="nh-skeleton h-3 w-28" />
        <span className="nh-skeleton h-5 w-20" />
      </div>
    </li>
  );
}
