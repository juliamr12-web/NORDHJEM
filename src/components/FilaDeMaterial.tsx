import type { Composicion } from "../data/ficha";

/* Fila de material (147:1158): foto 72 px, parte, material y acabado,
   etiqueta de durabilidad (alta y media en success, como en Figma), certificado y cuidados. */
export default function FilaDeMaterial({ c }: { c: Composicion }) {
  return (
    <li className="flex gap-4 border-b border-[var(--border)] py-4">
      <img src={c.imagen} alt="" className="size-[72px] shrink-0 rounded-[var(--radius)] object-cover" />
      <div className="flex flex-col gap-[6px]">
        <p className="nh-overline text-[var(--muted-foreground)]">{c.parte}</p>
        <p className="nh-product-name text-[var(--foreground)]">{c.material}</p>
        <div className="flex flex-wrap gap-2">
          <span className={`nh-small rounded-full px-2 py-[2px] text-[var(--success-foreground)] bg-[var(--success)]`}>
            Durabilidad {c.durabilidad}
          </span>
          {c.certificado !== "—" && (
            <span className="nh-small rounded-full bg-[var(--muted)] px-2 py-[2px] text-[var(--foreground)]">{c.certificado}</span>
          )}
        </div>
        <p className="nh-muted text-[var(--muted-foreground)]">Cuidados: {c.cuidados}</p>
      </div>
    </li>
  );
}
