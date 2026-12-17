import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ResultadosSofa from "./pages/ResultadosSofa";
import FichaDePieza from "./pages/FichaDePieza";
import Home from "./pages/Home";
import Componentes from "./pages/Componentes";

/* Rutas mínimas por hash para que funcione en cualquier hosting estático:
   #             → Home (portada con buscador, hueco, estancias y destacados)
   #buscar       → 01 Resultados sofá (JTBD 01)
   #pieza-<id>   → 01 Ficha de pieza (JTBD 02), se abre al pulsar una tarjeta
   #componentes  → galería de componentes y sus estados

   El listado no se desmonta al abrir una ficha (solo se oculta): así, al volver, siguen
   los mismos filtros, orden y página, el scroll donde estaba y el foco en la tarjeta
   que se abrió (pantalla «07 regreso desde la ficha» de Figma). */
type Ruta = { tipo: "home" } | { tipo: "resultados" } | { tipo: "pieza"; id: string } | { tipo: "componentes" };

function leerRuta(): Ruta {
  const h = window.location.hash.replace("#/", "#");
  if (h === "#componentes") return { tipo: "componentes" };
  const m = h.match(/^#pieza-(\w+)/);
  if (m) return { tipo: "pieza", id: m[1] };
  if (h === "#buscar") return { tipo: "resultados" };
  return { tipo: "home" };
}

export default function App() {
  const [ruta, setRuta] = useState<Ruta>(leerRuta);
  const scrollListado = useRef(0);
  const ultimaPieza = useRef<string | null>(null);
  const anterior = useRef<Ruta>(ruta);

  useEffect(() => {
    const f = () => {
      const nueva = leerRuta();
      if (anterior.current.tipo === "resultados" && nueva.tipo !== "resultados") scrollListado.current = window.scrollY;
      if (nueva.tipo === "pieza") ultimaPieza.current = nueva.id;
      setRuta(nueva);
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  useLayoutEffect(() => {
    const antes = anterior.current;
    anterior.current = ruta;
    if (ruta.tipo === "home") {
      document.title = "NORDHJEM · Muebles de diseño nórdico";
      if (antes.tipo !== "home") window.scrollTo(0, 0);
    } else if (ruta.tipo === "resultados" && antes.tipo === "home") {
      document.title = "NORDHJEM · Sofás";
      window.scrollTo(0, 0);
      document.querySelector<HTMLElement>("[data-ruta=resultados] h1")?.focus({ preventScroll: true });
    } else if (ruta.tipo === "pieza") {
      window.scrollTo(0, 0);
      document.title = "NORDHJEM · Ficha de pieza";
      document.querySelector<HTMLElement>("[data-ruta=pieza] h1")?.focus({ preventScroll: true });
    } else if (ruta.tipo === "resultados" && antes.tipo === "pieza") {
      document.title = "NORDHJEM · Sofás";
      window.scrollTo(0, scrollListado.current);
      const enlace = document.querySelector<HTMLAnchorElement>(`a[href="#pieza-${ultimaPieza.current}"]`);
      // Si la pieza ya no está en el listado (p. ej. cambió el hueco), el foco va al título
      (enlace ?? document.querySelector<HTMLElement>("[data-ruta=resultados] h1"))?.focus({ preventScroll: true });
    }
  }, [ruta]);

  if (ruta.tipo === "componentes") return <Componentes />;
  return (
    <>
      {ruta.tipo === "home" && <Home />}
      <div hidden={ruta.tipo !== "resultados"} data-ruta="resultados">
        <ResultadosSofa />
      </div>
      {ruta.tipo === "pieza" && <div data-ruta="pieza"><FichaDePieza id={ruta.id} /></div>}
    </>
  );
}
