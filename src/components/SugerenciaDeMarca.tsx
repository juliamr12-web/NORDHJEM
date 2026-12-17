import type { Marca } from "../data/catalogo";

/* Sugerencia de marca_example (set 189:1460): Por defecto · Hover · Foco */
export default function SugerenciaDeMarca({ marca }: { marca: Marca }) {
  const iniciales = marca.nombre.replace(/[^A-Za-zÅÄÖåäö]/g, "").slice(0, 2).toUpperCase();
  return (
    <li className="flex min-w-0 flex-1 items-center gap-3 rounded-[var(--radius-xl)] border border-[var(--border)] bg-white p-[14px] transition-colors hover:border-[var(--cadet-grey)]">
      <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--white-linen)] text-sm font-semibold text-[var(--foreground)]">
        {iniciales}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <div className="flex items-center gap-2">
          <span className="nh-h4 text-[var(--card-foreground)]">{marca.nombre}</span>
          <span className="nh-caption rounded-[var(--radius)] bg-[var(--secondary)] px-[6px] py-px text-[var(--secondary-foreground)]">{marca.rango}</span>
        </div>
        <span className="text-xs leading-4 text-[var(--card-foreground)]">{marca.estilo}</span>
        <span className="nh-caption text-[var(--muted-foreground)]">{marca.pais} · {marca.piezas} piezas</span>
      </div>
      <a href="#" className="nh-button nh-focus shrink-0 rounded-[var(--radius)] bg-[var(--charcoal-grey)] px-3 py-[6px] text-[var(--white-linen)] hover:bg-[var(--primary-hover)]">
        Ir a la marca<span className="sr-only"> {marca.nombre}</span>
      </a>
    </li>
  );
}
