# NORDHJEM

Prototipo web de NORDHJEM, plataforma multimarca de muebles de diseño nórdico.

La primera pantalla es **01 · Resultados de búsqueda «sofá»** (página «JTBD 01» del Figma, nodo `154:1256`), construida con los componentes y estados de la *Examples Library* y los componentes de Figma Make (filtro ¿Cabe en mi hueco? y Tabs).

## Arrancar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

- `#/` → Resultados sofá (listado completo, filtros, paginación, favoritos)
- `#/componentes` → galería de componentes con todos sus estados

## Estructura

| Carpeta | Qué hay |
| --- | --- |
| `src/tokens/tokens.css` | Variables de Figma (Primitives / Semantic) y estilos de texto Jost (`.nh-h1`, `.nh-paragraph`…) |
| `src/components/` | Un componente por archivo, con sus estados documentados arriba del archivo |
| `src/pages/` | Pantallas: `ResultadosSofa.tsx`, `Componentes.tsx` |
| `src/data/catalogo.ts` | Datos de ejemplo (Pieza, Marca, Estilo, Tipo de pieza) |
| `docs/` | Copia del vault de Obsidian: 5W, protopersona, competidores, JTBD, user stories, problem statements, OST y tickets de diseño |

## Componentes y estados

| Componente | Estados |
| --- | --- |
| NavigationMenu | Por defecto, Hover, Foco, Activo · contador de favoritos |
| Breadcrumb | Enlace (Por defecto, Hover, Foco), Página actual |
| BuscadorConSugerencias | Cerrado, Vacío, Buscando, Con sugerencias, Sin coincidencias |
| ChipDeTipoDePieza | Seleccionado Sí/No × Hover, Foco, Presionado |
| FiltroCabeEnMiHueco (Figma Make) | Vacío, Editando, Error, Aplicando, Aplicado, Sin resultados · Normal/Compacto |
| BotonDeFiltro + ListaDeOpciones | Por defecto, Abierto, Activo |
| FiltroDePrecio | Por defecto, Error |
| ChipDeFiltroAplicado | Por defecto, Hover, Foco |
| TarjetaDePieza | Guardada No/Sí, Hover, Foco, Cargando (esqueleto) |
| Paginacion | Primera/Última página, Muchas páginas, Una página, Cargando, Error, Móvil |
| EstadoVacio | Sin resultados, No cabe en tu hueco |
| SugerenciaDeMarca | Por defecto, Hover, Foco |
| Notificacion | Éxito/Información, con «Deshacer» |
| TabsPieza (Figma Make) | Medidas (dato que falta), Materiales, Envío (Sin código postal, Calculando, Error, Fuera de zona) |

## Pendiente

- Las fotos de `public/img/piezas/` son provisionales (Unsplash). Hay que cambiarlas por las fotos de las tarjetas del Figma.
- Logos de marca: de momento iniciales.
