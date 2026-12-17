# NORDHJEM

Prototipo web de NORDHJEM, plataforma multimarca de muebles de diseño nórdico.

La primera pantalla es **01 · Resultados de búsqueda «sofá»** (página «JTBD 01» del Figma, nodo `154:1256`), construida con los componentes y estados de la *Examples Library* y los componentes de Figma Make (filtro ¿Cabe en mi hueco? y Tabs).

## Arrancar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

- `#` → Home: buscador, búsquedas rápidas, ¿Cabe en mi hueco?, estancias, tipos de pieza, destacados y marcas
- `#buscar` → Resultados sofá (listado completo, filtros, paginación, favoritos)
- `#pieza-p1` … `#pieza-p37` → Ficha de pieza (se abre al pulsar cualquier tarjeta)
- `#componentes` → galería de componentes con todos sus estados

## Publicar en GitHub Pages

`.github/workflows/pages.yml` construye la web y la publica en GitHub Pages cada vez que cambia `main`. Para activarlo:

1. **Settings → Pages → Source: «GitHub Actions»**.
2. GitHub Pages solo funciona en repositorios **públicos** con el plan gratuito (en privados hace falta GitHub Pro).
3. La dirección será `https://juliamr12-web.github.io/NORDHJEM/`.

## Estructura

| Carpeta | Qué hay |
| --- | --- |
| `src/tokens/tokens.css` | Variables de Figma (Primitives / Semantic) y estilos de texto Jost (`.nh-h1`, `.nh-paragraph`…) |
| `src/components/` | Un componente por archivo, con sus estados documentados arriba del archivo |
| `src/pages/` | Pantallas: `Home.tsx`, `ResultadosSofa.tsx`, `FichaDePieza.tsx`, `Componentes.tsx` |
| `src/estado/tienda.ts` | Estado compartido entre pantallas (favoritos, hueco, código postal), guardado en localStorage |
| `src/data/ficha.ts` | Datos de la ficha: diseñador, origen, garantía, composición (Pieza × Material) y opiniones |
| `src/data/catalogo.ts` | Datos de ejemplo (Pieza, Marca, Estilo, Tipo de pieza) |
| `docs/` | Copia del vault de Obsidian: 5W, protopersona, competidores, JTBD, user stories, problem statements, OST y tickets de diseño |

## Home

No hay home en Figma: está montada con los componentes de la Examples Library y fotos sacadas de las pantallas de JTBD 01 (tarjetas de estancia y de tipo de pieza, en `public/img/home/`). Todo lo que se busca en la home abre el listado (`#buscar`) con esa búsqueda aplicada; las tarjetas destacadas abren la ficha. Las estancias y tipos que aún no tienen catálogo muestran «Próximamente».

## Ficha de pieza (JTBD 02)

Pantalla «01 · Ficha de pieza» de Figma (página «JTBD 02», nodo `148:453`). Se abre al pulsar una tarjeta del listado y, al volver (breadcrumb, «Volver a los resultados» o el botón atrás del navegador), el listado conserva filtros, página, scroll y foco en la tarjeta.

Qué se puede hacer:

- **Galería**: miniaturas, flechas ‹ ›, teclas ← → / Inicio / Fin y «Ampliar» (diálogo).
- **Guardar en favoritos**: se refleja en el listado y en el contador del menú, con «Deshacer».
- **¿Cabe en tu hueco?**: usa las medidas del filtro del listado; se pueden cambiar en la ficha y el plano a escala se actualiza (y el listado también).
- **Medidas y envío** (Tabs): medidas reales de la pieza, «Sin dato» cuando la marca no lo da, y código postal (07001 = fuera de zona, 00000 = error). «Cambiar» junto al precio abre la pestaña Envío.
- **Opiniones**: filtrar por estrellas (clic en las barras), «Con fotos», «Más de 1 año de uso», ordenar, «¿Te ha sido útil?», ver fotos y cargar más.
- **Sigue comparando**: otros sofás del mismo estilo que caben en tu hueco.

Las fotos de `public/img/ficha/` salen de la pantalla de Figma (capturas a su tamaño, por eso los detalles se ven en pequeño).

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
| TabsPieza (Figma Make) | Medidas (dato que falta), Materiales, Envío (Sin código postal, Calculando, Error, Fuera de zona) · acepta los datos de cada pieza |
| GaleriaDePieza | Foto / Detalle, miniatura seleccionada, flechas, Ampliar (diálogo) |
| Valoracion | Normal, Pequeña, Grande · con o sin enlace a opiniones |
| SelloDeConfianza | Diseño, Origen, Garantía, Devolución, Certificaciones |
| FilaDeMaterial | Durabilidad alta/media, con o sin certificado |
| ResumenDeOpiniones | Por defecto, filtrando por estrellas, Con fotos, Más de 1 año (activos) |
| TarjetaDeOpinion | Con/sin fotos, Útil sí/no, Cargando |

## Pendiente

- Las fotos de `public/img/piezas/` son provisionales (Unsplash). Hay que cambiarlas por las fotos de las tarjetas del Figma.
- Logos de marca: de momento iniciales.
