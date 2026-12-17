import { Heart, Search, User, ChevronDown } from "lucide-react";

/* Navigation Menu_example (Examples Library 139:…)
   Estados de cada elemento: Por defecto · Hover · Foco · Activo (indicador inferior). */
const ENLACES = ["Salón", "Comedor", "Dormitorio", "Exterior"];

type Props = {
  favoritos: number;
  activo?: string;
  onBuscar?: () => void;
};

export default function NavigationMenu({ favoritos, activo, onBuscar }: Props) {
  const elemento = (etiqueta: string, desplegable = false) => {
    const sel = etiqueta === activo;
    return (
      <li key={etiqueta} className="flex flex-col items-stretch">
        <a
          href={etiqueta === "Salón" ? "#buscar" : "#"}
          aria-current={sel ? "page" : undefined}
          aria-haspopup={desplegable || undefined}
          className="nh-button nh-focus flex h-[34px] items-center gap-1 rounded-[var(--radius)] px-3 text-[var(--link)] transition-colors duration-150 hover:bg-[var(--accent)]"
        >
          {etiqueta}
          {desplegable && <ChevronDown aria-hidden className="size-4" />}
        </a>
        <span className={`h-[2px] w-full ${sel ? "bg-[var(--primary)]" : "bg-transparent"}`} />
      </li>
    );
  };

  const botonIcono =
    "nh-focus flex size-[39px] items-center justify-center rounded-[var(--radius)] border border-[var(--cadet-grey)] bg-white text-[var(--foreground)] transition-colors hover:bg-[var(--accent)]";

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-6 lg:px-[124px]">
        <div className="flex items-center gap-8">
          <a href="#" className="nh-focus rounded-[4px] text-[18px] font-semibold leading-7 tracking-[1.44px] text-[var(--foreground)]">
            NORDHJEM
          </a>
          <nav aria-label="Navegación principal" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {ENLACES.map((e) => elemento(e))}
              {elemento("Marcas", true)}
              {elemento("Inspiración")}
            </ul>
          </nav>
        </div>
        <nav aria-label="Utilidades" className="flex items-center gap-2">
          <button type="button" aria-label="Buscar" onClick={onBuscar} className={botonIcono}>
            <Search aria-hidden className="size-5" strokeWidth={1.75} />
          </button>
          <a href="#" aria-label="Mi perfil" className={botonIcono}>
            <User aria-hidden className="size-5" strokeWidth={1.75} />
          </a>
          <a
            href="#"
            className="nh-button nh-focus flex h-[39px] items-center gap-2 rounded-[var(--radius)] bg-[var(--ash-grey)] px-[14px] text-[var(--card-foreground)] transition-opacity hover:opacity-85"
          >
            <Heart aria-hidden className="size-[18px]" strokeWidth={1.75} />
            <span className="hidden sm:inline">Mis favoritos</span>
            {favoritos > 0 && (
              <span className="nh-small rounded-full bg-[var(--primary)] px-[7px] py-px text-[var(--primary-foreground)]">
                <span className="sr-only">, </span>{favoritos}
              </span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}
