import type { ReactNode } from "react";
import FiltroCabeEnMiHueco, { type EstadoFiltro } from "../components/FiltroCabeEnMiHueco";
import TabsPieza from "../components/TabsPieza";
import Paginacion from "../components/Paginacion";
import TarjetaDePieza, { TarjetaDePiezaCargando } from "../components/TarjetaDePieza";
import EstadoVacio from "../components/EstadoVacio";
import ChipDeTipoDePieza from "../components/ChipDeTipoDePieza";
import { PIEZAS } from "../data/catalogo";
import { fichaDe } from "../data/ficha";
import GaleriaDePieza from "../components/GaleriaDePieza";
import Valoracion from "../components/Valoracion";
import SelloDeConfianza from "../components/SelloDeConfianza";
import FilaDeMaterial from "../components/FilaDeMaterial";
import ResumenDeOpiniones from "../components/ResumenDeOpiniones";
import TarjetaDeOpinion, { TarjetaDeOpinionCargando } from "../components/TarjetaDeOpinion";

/* Galería de componentes con todos sus estados (equivale a la Examples Library de Figma) */
const ESTADOS_FILTRO: { estado: EstadoFiltro; ancho?: string; fondo?: string }[] = [
  { estado: "Vacío" },
  { estado: "Editando", ancho: "230" },
  { estado: "Error", ancho: "2300" },
  { estado: "Aplicando", ancho: "230", fondo: "95" },
  { estado: "Aplicado", ancho: "230", fondo: "95" },
  { estado: "Sin resultados", ancho: "60", fondo: "40" },
];

const Bloque = ({ titulo, children }: { titulo: string; children: ReactNode }) => (
  <section className="flex flex-col gap-4 border-t border-[var(--border)] pt-8">
    <h2 className="nh-h2 text-[var(--foreground)]">{titulo}</h2>
    {children}
  </section>
);
const Etiqueta = ({ children }: { children: ReactNode }) => (
  <span className="nh-small text-[var(--muted-foreground)]">{children}</span>
);

export default function Componentes() {
  const nada = () => {};
  return (
    <main className="mx-auto flex max-w-[1192px] flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-2">
        <a href="#" className="nh-button w-fit text-[var(--link)] underline underline-offset-2">‹ Volver a Resultados sofá</a>
        <h1 className="nh-h1 text-[var(--foreground)]">Componentes de NORDHJEM</h1>
        <p className="nh-paragraph text-[var(--muted-foreground)]">Cada componente con sus estados, como en la Examples Library de Figma.</p>
      </header>

      <Bloque titulo="Filtro ¿Cabe en mi hueco?">
        <Etiqueta>Interactivo · Normal (prueba 60 × 40 para ver «Sin resultados»)</Etiqueta>
        <FiltroCabeEnMiHueco />
        <Etiqueta>Interactivo · Compacto</Etiqueta>
        <FiltroCabeEnMiHueco tamano="Compacto" />
        <div className="flex flex-wrap items-start gap-8">
          {ESTADOS_FILTRO.map((g) => (
            <div key={g.estado} className="flex flex-col gap-2">
              <Etiqueta>{g.estado}</Etiqueta>
              <FiltroCabeEnMiHueco estadoInicial={g.estado} anchoInicial={g.ancho ?? ""} fondoInicial={g.fondo ?? ""} retardoMs={g.estado === "Aplicando" ? 1e9 : 1200} />
            </div>
          ))}
        </div>
      </Bloque>

      <Bloque titulo="Tabs de la ficha de pieza">
        <Etiqueta>Interactivo (código postal 07001 = fuera de zona, 00000 = error)</Etiqueta>
        <TabsPieza />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-2"><Etiqueta>Medidas · Dato que falta</Etiqueta><TabsPieza datoQueFalta /></div>
          <div className="flex flex-col gap-2"><Etiqueta>Envío · Sin código postal</Etiqueta><TabsPieza pestanaInicial="Envío" estadoEnvioInicial="Sin código postal" /></div>
          <div className="flex flex-col gap-2"><Etiqueta>Envío · Error</Etiqueta><TabsPieza pestanaInicial="Envío" estadoEnvioInicial="Error" /></div>
          <div className="flex flex-col gap-2"><Etiqueta>Envío · Fuera de zona</Etiqueta><TabsPieza pestanaInicial="Envío" estadoEnvioInicial="Fuera de zona" codigoPostalInicial="07001" /></div>
        </div>
      </Bloque>

      <Bloque titulo="Tarjeta de pieza">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
          <TarjetaDePieza pieza={PIEZAS[0]} guardada={false} onGuardar={nada} />
          <TarjetaDePieza pieza={PIEZAS[1]} guardada onGuardar={nada} />
          <TarjetaDePiezaCargando />
        </ul>
      </Bloque>

      <Bloque titulo="Chip de tipo de pieza">
        <div className="flex gap-2">
          <ChipDeTipoDePieza nombre="Sofás" contador={31} seleccionado onClick={nada} />
          <ChipDeTipoDePieza nombre="Sofás cama" contador={6} seleccionado={false} onClick={nada} />
        </div>
      </Bloque>

      <Bloque titulo="Paginación">
        {[
          { e: "Primera página", p: 1, t: 31 },
          { e: "Muchas páginas", p: 6, t: 300 },
          { e: "Última página", p: 13, t: 300 },
          { e: "Una página (solo recuento)", p: 1, t: 9 },
        ].map((x) => (
          <div key={x.e} className="flex flex-col gap-1"><Etiqueta>{x.e}</Etiqueta><Paginacion pagina={x.p} total={x.t} porPagina={24} onCambiar={nada} /></div>
        ))}
        <div className="flex flex-col gap-1"><Etiqueta>Cargando</Etiqueta><Paginacion pagina={2} total={31} porPagina={24} cargando onCambiar={nada} /></div>
        <div className="flex flex-col gap-1"><Etiqueta>Error</Etiqueta><Paginacion pagina={2} total={31} porPagina={24} error onCambiar={nada} onReintentar={nada} /></div>
      </Bloque>

      <FichaJTBD02 />

      <Bloque titulo="Estado vacío">
        <EstadoVacio variante="Sin resultados" onAccion={nada} />
        <EstadoVacio variante="No cabe en tu hueco" medidas="60 × 40 cm" onAccion={nada} />
      </Bloque>
    </main>
  );
}

/* Componentes de la ficha de pieza (JTBD-02) */
function FichaJTBD02() {
  const f = fichaDe("p1")!;
  const nada = () => {};
  return (
    <>
      <Bloque titulo="Galería de pieza">
        <Etiqueta>Interactiva: miniaturas, flechas ‹ ›, ← → en las miniaturas y «Ampliar»</Etiqueta>
        <div className="max-w-[680px]"><GaleriaDePieza fotos={f.fotos} nombre={f.pieza.nombre} /></div>
      </Bloque>
      <Bloque titulo="Valoración">
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col gap-1"><Etiqueta>Normal</Etiqueta><Valoracion media={4.6} total={38} /></div>
          <div className="flex flex-col gap-1"><Etiqueta>Con enlace a opiniones</Etiqueta><Valoracion media={4.6} total={38} onVerOpiniones={nada} /></div>
          <div className="flex flex-col gap-1"><Etiqueta>Pequeña, sin media</Etiqueta><Valoracion media={3.2} tamano="Pequeña" mostrarMedia={false} /></div>
        </div>
      </Bloque>
      <Bloque titulo="Sello de confianza">
        <div className="grid max-w-[464px] grid-cols-2 gap-3">
          <SelloDeConfianza etiqueta="Diseño" titulo={f.disenador} nota={f.disenadorNota} />
          <SelloDeConfianza etiqueta="Origen" titulo={`Fabricado en ${f.origenPais}`} nota={f.origenNota} />
        </div>
      </Bloque>
      <Bloque titulo="Fila de material">
        <ul className="max-w-[688px]">{f.composicion.map((c) => <FilaDeMaterial key={c.parte} c={c} />)}</ul>
      </Bloque>
      <Bloque titulo="Resumen de opiniones">
        <div className="flex flex-wrap items-start gap-8">
          <div className="flex w-[360px] flex-col gap-1"><Etiqueta>Por defecto</Etiqueta>
            <ResumenDeOpiniones media={4.6} total={38} reparto={[26, 8, 3, 1, 0]} conFotos={14} masDeUnAno={17} estrellas={null} soloFotos={false} soloLargo={false} onEstrellas={nada} onFotos={nada} onLargo={nada} /></div>
          <div className="flex w-[360px] flex-col gap-1"><Etiqueta>Filtrando 4 estrellas + Con fotos</Etiqueta>
            <ResumenDeOpiniones media={4.6} total={38} reparto={[26, 8, 3, 1, 0]} conFotos={14} masDeUnAno={17} estrellas={4} soloFotos soloLargo={false} onEstrellas={nada} onFotos={nada} onLargo={nada} /></div>
        </div>
      </Bloque>
      <Bloque titulo="Tarjeta de opinión">
        <ul className="flex max-w-[784px] flex-col gap-4">
          <Etiqueta>Con fotos</Etiqueta>
          <TarjetaDeOpinion opinion={f.opiniones[0]} util={false} onUtil={nada} />
          <Etiqueta>Marcada como útil</Etiqueta>
          <TarjetaDeOpinion opinion={f.opiniones[1]} util onUtil={nada} />
          <Etiqueta>Cargando</Etiqueta>
          <TarjetaDeOpinionCargando />
        </ul>
      </Bloque>
    </>
  );
}
