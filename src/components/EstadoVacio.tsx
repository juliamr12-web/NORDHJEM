import { Ruler, SearchX } from "lucide-react";

/* Estado vacío (103:1116): Sin resultados · No cabe en tu hueco */
type Props = {
  variante: "Sin resultados" | "No cabe en tu hueco";
  onAccion: () => void;
  medidas?: string;
};

export default function EstadoVacio({ variante, onAccion, medidas }: Props) {
  const noCabe = variante === "No cabe en tu hueco";
  const Icono = noCabe ? Ruler : SearchX;
  return (
    <div role="status" className="flex w-full flex-col items-center gap-3 rounded-[var(--radius-xl)] border border-dashed border-[var(--cadet-grey)] px-6 py-16 text-center">
      <Icono aria-hidden className="size-8 text-[var(--muted-foreground)]" strokeWidth={1.5} />
      <h2 className="nh-h4 text-[var(--foreground)]">
        {noCabe ? `Ninguna pieza cabe en ${medidas}` : "No hay piezas con estos filtros"}
      </h2>
      <p className="nh-paragraph max-w-[420px] text-[var(--muted-foreground)]">
        {noCabe
          ? "Prueba con otras medidas o quita el filtro de hueco para ver todo el catálogo."
          : "Quita algún filtro para ver más piezas."}
      </p>
      <button type="button" onClick={onAccion} className="nh-button nh-focus mt-2 h-10 rounded-[var(--radius)] bg-[var(--primary)] px-4 text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">
        {noCabe ? "Quitar filtro de hueco" : "Borrar filtros"}
      </button>
    </div>
  );
}
