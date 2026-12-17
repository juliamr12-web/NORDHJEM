import { useId, useState } from "react";

/* Filtro de precio (156:1229): Por defecto · Error (mínimo mayor que máximo, o no es un número) */
type Props = {
  min: number | null;
  max: number | null;
  onAplicar: (min: number | null, max: number | null) => void;
};

export default function FiltroDePrecio({ min, max, onAplicar }: Props) {
  const [desde, setDesde] = useState(min?.toString() ?? "");
  const [hasta, setHasta] = useState(max?.toString() ?? "");
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  function aplicar() {
    const a = desde ? Number(desde) : null;
    const b = hasta ? Number(hasta) : null;
    if (a !== null && b !== null && a > b) { setError("El precio mínimo no puede ser mayor que el máximo."); return; }
    setError(null);
    onAplicar(a, b);
  }

  const campo = (etiqueta: string, valor: string, set: (v: string) => void) => (
    <label className="flex flex-1 flex-col gap-1">
      <span className="nh-small text-[var(--card-foreground)]">{etiqueta}</span>
      <span className={`flex h-10 items-center rounded-[var(--radius)] bg-white px-3 ${error ? "border-2 border-[var(--destructive)]" : "border border-[var(--cadet-grey)] focus-within:border-2 focus-within:border-[var(--ring)]"}`}>
        <input
          inputMode="numeric"
          value={valor}
          placeholder="—"
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => { set(e.target.value.replace(/\D/g, "").slice(0, 5)); setError(null); }}
          onKeyDown={(e) => e.key === "Enter" && aplicar()}
          className="nh-paragraph w-full min-w-0 bg-transparent text-[var(--foreground)] outline-none"
        />
        <span className="nh-muted text-[var(--muted-foreground)]">€</span>
      </span>
    </label>
  );

  return (
    <div className="flex w-[280px] flex-col gap-3">
      <p className="nh-small text-[var(--muted-foreground)]">Precio con envío</p>
      <div className="flex gap-3">
        {campo("Desde", desde, setDesde)}
        {campo("Hasta", hasta, setHasta)}
      </div>
      {error && <p id={`${id}-error`} role="alert" className="nh-muted text-[var(--destructive)]">{error}</p>}
      <div className="flex justify-between">
        <button type="button" onClick={() => { setDesde(""); setHasta(""); setError(null); onAplicar(null, null); }} className="nh-button nh-focus rounded-[var(--radius)] px-2 py-2 text-[var(--link)] underline underline-offset-2">
          Quitar
        </button>
        <button type="button" onClick={aplicar} className="nh-button nh-focus h-10 rounded-[var(--radius)] bg-[var(--primary)] px-4 text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] active:scale-[0.98]">
          Aplicar
        </button>
      </div>
    </div>
  );
}
