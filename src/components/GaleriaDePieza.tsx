import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Foto } from "../data/ficha";

/* Galería de la ficha (148:553): foto grande 680×386 + 4 miniaturas de detalle 161×120.
   Interacción: clic en miniatura, flechas ‹ › sobre la foto, ← → / Inicio / Fin en las miniaturas,
   y «Ampliar» abre la foto en un diálogo (Esc o clic fuera para cerrar).
   Las fotos de detalle (más pequeñas) se muestran centradas sobre el fondo lino, con su pie. */
export default function GaleriaDePieza({ fotos, nombre }: { fotos: Foto[]; nombre: string }) {
  const [i, setI] = useState(0);
  const miniaturas = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogo = useRef<HTMLDialogElement>(null);
  const foto = fotos[i];
  const ir = (n: number) => setI((n + fotos.length) % fotos.length);

  function onKey(e: KeyboardEvent) {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % fotos.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + fotos.length) % fotos.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = fotos.length - 1;
    else return;
    e.preventDefault();
    setI(n);
    miniaturas.current[n]?.focus();
  }

  const flecha = "nh-focus absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--foreground)] shadow-sm opacity-0 transition-opacity duration-150 hover:bg-white focus-visible:opacity-100 group-hover:opacity-100";

  return (
    <div className="flex flex-col gap-3" aria-roledescription="galería" aria-label={`Fotos de ${nombre}`}>
      <div className="group relative aspect-[680/386] w-full overflow-hidden rounded-[var(--radius-xl)] bg-[var(--white-linen)]">
        {foto.detalle ? (
          <figure className="flex size-full flex-col items-center justify-center gap-3 p-6">
            <img key={foto.src} src={foto.src} alt={foto.alt} className="nh-aparecer h-[70%] max-h-[240px] w-auto rounded-[var(--radius)] object-cover shadow-sm" />
            <figcaption className="nh-muted text-center text-[var(--muted-foreground)]">{foto.alt}</figcaption>
          </figure>
        ) : (
          <img key={foto.src} src={foto.src} alt={foto.alt} className="nh-aparecer size-full object-cover" />
        )}
        <button type="button" aria-label="Foto anterior" onClick={() => ir(i - 1)} className={`${flecha} left-3`}>
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <button type="button" aria-label="Foto siguiente" onClick={() => ir(i + 1)} className={`${flecha} right-3`}>
          <ChevronRight aria-hidden className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => dialogo.current?.showModal()}
          className="nh-small nh-focus absolute bottom-3 right-3 flex h-8 items-center gap-[6px] rounded-full bg-white/90 px-3 text-[var(--foreground)] shadow-sm hover:bg-white"
        >
          <Expand aria-hidden className="size-[14px]" /> Ampliar
        </button>
        <span className="nh-small absolute bottom-3 left-3 rounded-full bg-[var(--primary)]/80 px-2 py-[2px] text-[var(--primary-foreground)]" aria-live="polite">
          {i + 1} / {fotos.length}
        </span>
      </div>

      <div role="group" aria-label="Elegir foto" onKeyDown={onKey} className="grid grid-cols-4 gap-3">
        {fotos.slice(1).map((f, k) => {
          const n = k + 1;
          const sel = n === i;
          return (
            <button
              key={f.src}
              ref={(el) => { miniaturas.current[n] = el; }}
              type="button"
              aria-pressed={sel}
              aria-label={f.alt}
              tabIndex={sel || (i === 0 && n === 1) ? 0 : -1}
              onClick={() => setI(sel ? 0 : n)}
              className={`nh-focus relative aspect-[161/120] overflow-hidden rounded-[var(--radius)] transition-[box-shadow,opacity] duration-150 ${sel ? "ring-2 ring-[var(--primary)] ring-offset-2" : "opacity-90 hover:opacity-100"}`}
            >
              <img src={f.src} alt="" className="size-full scale-[1.04] object-cover" />
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogo}
        aria-label={foto.alt}
        onClick={(e) => { if (e.target === dialogo.current) dialogo.current.close(); }}
        className="m-auto max-h-[90vh] max-w-[min(1100px,92vw)] overflow-visible rounded-[var(--radius-xl)] bg-[var(--white-linen)] p-0 backdrop:bg-[var(--primary)]/70"
      >
        <img src={foto.src} alt={foto.alt} className={`max-h-[85vh] rounded-[var(--radius-xl)] ${foto.detalle ? "w-[min(360px,85vw)]" : "w-[min(960px,92vw)]"} object-cover`} />
        <button
          type="button"
          aria-label="Cerrar"
          onClick={() => dialogo.current?.close()}
          className="nh-focus absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-full bg-white text-[var(--foreground)] shadow"
        >
          <X aria-hidden className="size-5" />
        </button>
      </dialog>
    </div>
  );
}
