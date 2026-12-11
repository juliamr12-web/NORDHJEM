import { CheckCircle2, Info, X } from "lucide-react";

/* Notificación (103:1179): Éxito · Información · Aviso · Error, Visible/Cerrada.
   Aquí se usa para confirmar favoritos (actualización optimista con «Deshacer»). */
type Props = {
  tipo?: "Éxito" | "Información";
  mensaje: string;
  accion?: { etiqueta: string; onClick: () => void };
  onCerrar: () => void;
};

export default function Notificacion({ tipo = "Éxito", mensaje, accion, onCerrar }: Props) {
  const Icono = tipo === "Éxito" ? CheckCircle2 : Info;
  return (
    <div role="status" className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-[var(--radius)] bg-[var(--primary)] py-2 pl-4 pr-2 text-[var(--primary-foreground)] shadow-lg">
      <Icono aria-hidden className="size-[18px]" />
      <span className="nh-paragraph">{mensaje}</span>
      {accion && (
        <button type="button" onClick={accion.onClick} className="nh-button rounded-[6px] px-2 py-1 underline underline-offset-2 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white">
          {accion.etiqueta}
        </button>
      )}
      <button type="button" aria-label="Cerrar aviso" onClick={onCerrar} className="flex size-8 items-center justify-center rounded-[6px] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white">
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
