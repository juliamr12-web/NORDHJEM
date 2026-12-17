# Ticket de diseño — Descartar las piezas que no caben en mi estancia


## 1. Contexto y objetivo

| Campo | Definición |
| --- | --- |
| Persona usuaria y situación | Persona que amuebla una estancia concreta y conoce (o puede medir) el hueco disponible: el ancho de una pared, el fondo junto a una ventana, la altura bajo un estante. Perfil tomado de las [5W](Contexto/5W.md), pendiente de investigación. |
| Problema actual | Cada marca da las medidas en formatos distintos y dentro de la ficha. Hay que abrir pieza a pieza para descubrir que no cabe, y el error se paga caro en muebles grandes. |
| JTBD relacionado | [JTBD-01 · Encontrar piezas de calidad sin recorrer muchas webs](Contexto/JTBD/JTBD-01/01-JTBD.md): cuando me mudo o redecoro una estancia, quiero buscar en un solo sitio muebles de diseño de distintas marcas y filtrarlos por estilo, medidas o precio, para encontrar opciones que encajen con mi hogar sin perder tiempo saltando de una web a otra. |
| Hipótesis relacionada | Propuesta, pendiente de añadir al [repositorio de hipótesis](2.%20Hipotesis.md) (que todavía recoge las de goodpoint): si la persona puede indicar el espacio que tiene y ver solo lo que cabe, descartará antes las opciones inviables y comprará con más seguridad. Este ticket evalúa el uso del filtro de medidas; no valida la simulación en la estancia (JTBD-04). |
| User story | [US-01.03](Contexto/JTBD/JTBD-01/User%20stories/US-01.03.md): Como persona que está amueblando su casa, quiero filtrar los resultados por medidas, para descartar las piezas que no caben en mi estancia. |
| Resultado esperado | La persona introduce el ancho, fondo o alto máximos que admite su espacio, ve solo las piezas que caben y entiende qué medida se está comparando. |
| Evidencias disponibles | Únicamente el marco del proyecto (5W, JTBD-01 y US-01.03). No hay datos sobre cómo miden las personas su espacio ni sobre la calidad de las medidas que envían las marcas. Expectativas, emociones y respuestas son hipótesis. |

## 2. Customer journey de la tarea

Recorrido propuesto. Las expectativas y emociones son hipótesis, no testimonios. Las referencias F1–F4 identifican los frames que deberá producir el diseñador; todavía no existen.

| Dimensión | P1 · Tener a mano el espacio disponible | P2 · Indicar las medidas máximas | P3 · Revisar lo que cabe | P4 · Ajustar las medidas o quitar el filtro |
| --- | --- | --- | --- | --- |
| **Objetivo de la persona** | Saber qué datos necesita para filtrar. | Decir cuánto espacio tiene. | Ver solo piezas viables. | Probar con un margen distinto o volver a ver todo. |
| **Acción y punto de contacto** | Mide el hueco en casa o recupera las medidas que ya tenía; abre el filtro de medidas en la lista de resultados. | Escribe ancho, fondo y/o alto máximos, o usa un control deslizante. | Recorre la lista filtrada y compara las medidas de cada pieza. | Cambia los valores o borra el filtro. |
| **Pregunta o expectativa** | Hipótesis: «¿Qué tengo que medir exactamente?». | Hipótesis: «¿En centímetros? ¿Tengo que rellenarlo todo?». | Hipótesis: «¿Esto cabe de verdad, incluido el respaldo o los brazos?». | Hipótesis: «¿Y si dejo unos centímetros de margen?». |
| **Dificultad y emoción** | Hipótesis: inseguridad por no saber qué es «fondo» o «alto» en cada mueble. | Hipótesis: frustración si se le obliga a rellenar las tres medidas. | Hipótesis: desconfianza si las medidas de la tarjeta no coinciden con lo que filtró. | Hipótesis: cansancio si tiene que volver a escribir todo. |
| **Respuesta esperada del producto** | Explicar con un esquema sencillo qué es ancho, fondo y alto para ese tipo de mueble. | Aceptar una sola medida o varias, en centímetros, y aplicar como máximo el valor indicado. | Mostrar las medidas de cada pieza en la tarjeta (US-01.05) y el filtro activo. | Conservar los valores para editarlos y permitir quitar el filtro de una vez. |
| **Alcance de este ticket** | Diseñar: ayuda visual sobre qué medir. Medir la estancia: fuera (lo hace la persona). | Diseñar: campos de medida máxima por dimensión. | Existente/otro ticket: medidas en la tarjeta (US-01.05). Diseñar el indicador de filtro activo. | Diseñar: editar y quitar el filtro. |
| **Estados y recuperación** | Sin medidas: el filtro está vacío y no afecta a la lista. | Valor no numérico o fuera de rango razonable: explicar el formato esperado sin borrar lo escrito. | Pieza sin medidas en el catálogo: no se muestra con el filtro activo y se indica cuántas se han excluido por ese motivo. Sin resultados: sugerir ampliar una medida concreta. | Error al actualizar: mantener valores y permitir reintentar. |
| **Criterio de aceptación** | CA-P1.1: Cuando abre el filtro, entonces ve qué representa cada dimensión para ese tipo de mueble. | CA-P2.1: Dado que solo indica el ancho, cuando aplica el filtro, entonces la lista se filtra solo por ancho. CA-P2.2: Ante un valor no válido, se explica cómo corregirlo y no se pierde lo escrito. | CA-P3.1: Dado un ancho máximo de X cm, cuando se actualiza la lista, entonces ninguna pieza supera X cm de ancho. CA-P3.2: Si se excluyen piezas sin medidas, se informa de cuántas. | CA-P4.1: Cuando reabre el filtro, entonces encuentra los valores que había puesto. CA-P4.2: Al quitar el filtro vuelve a ver todos los resultados de su búsqueda. |
| **Accesibilidad e interacción** | El esquema tiene descripción textual equivalente. | Campos con etiqueta y unidad visibles; teclado numérico en móvil; si hay deslizador, también campo de texto. | Anunciar el nuevo número de resultados. | Botón de quitar filtro con nombre accesible. |
| **Restricción o dependencia** | Necesita un esquema de dimensiones por tipo de mueble. | Las marcas deben enviar medidas en un formato normalizado (cm, ancho × fondo × alto). | Depende de US-01.05 para mostrar medidas en la tarjeta. Medidas variables (mesas extensibles, módulos) pendientes de definir. | Convive con los filtros de estilo y precio. |
| **Diseño y validación del paso** | F1: filtro de medidas con esquema. Observar si entienden qué medir. | F2: campos, errores de formato. Pedir que introduzcan el hueco de un ejemplo dado. | F3: resultados filtrados y piezas excluidas. Pedir que confirmen que una pieza cabe. | F4: edición y borrado del filtro. |

## 3. Límites y condiciones comunes

| Condición | Definición |
| --- | --- |
| Inicio y final del recorrido | Inicio: persona con resultados de búsqueda y las medidas de su espacio. Final satisfactorio: ve solo piezas que caben y confía en ello. Final alternativo: entiende por qué no hay resultados y amplía alguna medida. |
| Exclusiones globales | Medir la estancia con la cámara o con realidad aumentada; simular la pieza en la estancia (JTBD-04); comprobar si la pieza pasa por puertas o escaleras; medidas mínimas. |
| Restricciones compartidas | Web responsive; centímetros como unidad única. Mismo patrón de filtros que estilo y precio. Sistema de diseño pendiente. |
| Criterios transversales | CA-T1: el filtro nunca muestra como válida una pieza que supere alguna medida indicada. CA-T2: aplicar o quitar el filtro no borra la búsqueda ni otros filtros. CA-T3: operable con teclado y lector de pantalla. |
| Preguntas abiertas | ¿Cómo se tratan las piezas extensibles o modulares? (producto; bloquea P3 para esas categorías). ¿Guardamos las medidas de la persona para otras búsquedas? (producto; no bloquea). ¿Las marcas garantizan medidas exactas? (negocio; afecta a la confianza). |

## 4. Entrega y validación del conjunto

| Campo | Definición |
| --- | --- |
| Entregables | Frames F1–F4 en ordenador y móvil con estados (vacío, error de formato, piezas excluidas, sin resultados). Prototipo navegable de fidelidad media con al menos tres tipos de mueble con esquema de medidas. |
| Archivo de diseño | Pendiente de crear. |
| Método y participantes | Test de usabilidad moderado con 5–6 personas que hayan comprado un mueble grande online o tengan pensado hacerlo. |
| Tarea de evaluación | «Tienes un hueco de 210 cm de ancho y 90 cm de fondo para el sofá. Encuentra opciones que quepan». |
| Señal de éxito | Al menos 5 de 6 participantes aplican el filtro con las medidas correctas y eligen una pieza que efectivamente cabe. Umbrales por confirmar. |
| Resultado y decisión | Completar después de validar. |
