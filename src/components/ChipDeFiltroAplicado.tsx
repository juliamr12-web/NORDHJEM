import { X } from "lucide-react";

/* Chip de filtro aplicado (156:1171): botón Quitar de 24 px con aria-label */
type Props = { etiqueta: string; onQuitar: () => void };

export default function ChipDeFiltroAplicado({ etiqueta, onQuitar }: Props) {
  return (
    <li className="flex h-[30px] items-center gap-[6px] rounded-[var(--radius)] bg-[var(--secondary)] pl-3 pr-1">
      <span className="nh-small text-[var(--secondary-foreground)]">{etiqueta}</span>
      <button
        type="button"
        aria-label={`Quitar ${etiqueta.toLowerCase()}`}
        onClick={onQuitar}
        className="nh-focus flex size-6 items-center justify-center rounded-[6px] text-[var(--secondary-foreground)] hover:bg-white/60"
      >
        <X aria-hidden className="size-[14px]" />
      </button>
    </li>
  );
}
