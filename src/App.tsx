import { useEffect, useState } from "react";
import ResultadosSofa from "./pages/ResultadosSofa";
import Componentes from "./pages/Componentes";

/* Rutas mínimas por hash para que funcione en cualquier hosting estático:
   #            → 01 Resultados sofá (JTBD 01)
   #componentes → galería de componentes y sus estados */
export default function App() {
  const [ruta, setRuta] = useState(() => window.location.hash);
  useEffect(() => {
    const f = () => setRuta(window.location.hash);
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return ruta.replace("#/", "#") === "#componentes" ? <Componentes /> : <ResultadosSofa />;
}
