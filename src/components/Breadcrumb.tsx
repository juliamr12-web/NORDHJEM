/* Breadcrumb_example: Enlace (Por defecto/Hover/Foco) · Separador · Página actual */
type Props = { migas: { etiqueta: string; href?: string }[] };

export default function Breadcrumb({ migas }: Props) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-[2px]">
        {migas.map((m, i) => {
          const ultima = i === migas.length - 1;
          return (
            <li key={m.etiqueta} className="flex items-center gap-[2px]">
              {ultima ? (
                <span aria-current="page" className="nh-product-name px-1 text-[var(--foreground)]">
                  {m.etiqueta}
                </span>
              ) : (
                <a
                  href={m.href ?? "#"}
                  className="nh-paragraph nh-focus flex min-h-6 items-center rounded-[var(--radius)] px-1 text-[var(--link)] underline underline-offset-2 hover:bg-[var(--accent)] hover:no-underline"
                >
                  {m.etiqueta}
                </a>
              )}
              {!ultima && <span aria-hidden className="nh-paragraph px-[2px] text-[var(--muted-foreground)]">›</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
