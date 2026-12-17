import { Star } from "lucide-react";
import { formatoMedia } from "../data/ficha";

/* Valoración (146:1168): estrellas + media + nº de opiniones.
   Tamaño Normal (16 px) o Grande (resumen de opiniones). Con onVerOpiniones el recuento es un botón. */
type Props = {
  media: number;
  total?: number;
  tamano?: "Normal" | "Pequeña" | "Grande";
  mostrarMedia?: boolean;
  onVerOpiniones?: () => void;
};

export function Estrellas({ valor, tamano = 16 }: { valor: number; tamano?: number }) {
  return (
    <span className="relative inline-flex" role="img" aria-label={`${formatoMedia(valor)} de 5 estrellas`}>
      <span className="flex gap-[2px] text-[var(--accent)]">
        {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden fill="currentColor" strokeWidth={0} style={{ width: tamano, height: tamano }} />)}
      </span>
      <span className="absolute inset-0 flex gap-[2px] overflow-hidden text-[var(--foreground)]" style={{ width: `${(valor / 5) * 100}%` }}>
        {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden className="shrink-0" fill="currentColor" strokeWidth={0} style={{ width: tamano, height: tamano }} />)}
      </span>
    </span>
  );
}

export default function Valoracion({ media, total, tamano = "Normal", mostrarMedia = true, onVerOpiniones }: Props) {
  const px = tamano === "Grande" ? 22 : tamano === "Pequeña" ? 14 : 16;
  const recuento = total !== undefined && `(${total} ${total === 1 ? "opinión" : "opiniones"})`;
  return (
    <div className="flex items-center gap-2 text-[var(--foreground)]">
      <Estrellas valor={media} tamano={px} />
      {mostrarMedia && <span className="nh-product-name" aria-hidden>{formatoMedia(media)}</span>}
      {recuento && (onVerOpiniones ? (
        <button type="button" onClick={onVerOpiniones} className="nh-muted nh-focus rounded-[4px] text-[var(--muted-foreground)] underline-offset-2 hover:underline">
          {recuento}
        </button>
      ) : (
        <span className="nh-muted text-[var(--muted-foreground)]">{recuento}</span>
      ))}
    </div>
  );
}
