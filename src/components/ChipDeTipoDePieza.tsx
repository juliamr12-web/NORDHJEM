/* Chip de tipo de pieza_example: Seleccionado Sí/No × Por defecto/Hover/Foco/Presionado */
type Props = {
  nombre: string;
  contador: number;
  seleccionado: boolean;
  onClick: () => void;
};

export default function ChipDeTipoDePieza({ nombre, contador, seleccionado, onClick }: Props) {
  return (
    <button
      type="button"
      aria-pressed={seleccionado}
      onClick={onClick}
      className={[
        "nh-focus flex items-center gap-[6px] rounded-[var(--radius)] border px-[14px] py-2 font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]",
        seleccionado
          ? "border-[var(--white-linen)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
          : "border-[var(--alice-blue)] bg-[var(--alice-blue)] text-[var(--card-foreground)] hover:border-[var(--accent)] hover:bg-[var(--accent)]",
      ].join(" ")}
    >
      <span className="text-sm leading-5">{nombre}</span>
      <span className={`text-xs leading-4 ${seleccionado ? "opacity-80" : "text-[var(--muted-foreground)]"}`}>{contador}</span>
    </button>
  );
}
