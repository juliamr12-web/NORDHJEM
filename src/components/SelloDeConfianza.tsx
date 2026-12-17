/* Sello de confianza (147:1170): overline + dato + nota.
   Tamaño Mitad (cuadrícula 2×2 de la cabecera) o Ancho (columna Origen y fabricación). */
type Props = { etiqueta: string; titulo: string; nota: string };

export default function SelloDeConfianza({ etiqueta, titulo, nota }: Props) {
  return (
    <div className="flex flex-col gap-1 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--muted)] px-4 py-[14px]">
      <p className="nh-overline text-[var(--muted-foreground)]">{etiqueta}</p>
      <p className="nh-product-name text-[var(--foreground)]">{titulo}</p>
      <p className="nh-muted text-[var(--muted-foreground)]">{nota}</p>
    </div>
  );
}
