# Ticket de diseño — Quedarme solo con las piezas de mi estilo


## 1. Contexto y objetivo

| Campo | Definición |
| --- | --- |
| Persona usuaria y situación | Persona que se ha mudado o está redecorando y ya tiene una decoración o un estilo en mente (nórdico, mid-century, industrial…). Ha buscado un tipo de mueble y tiene delante resultados de muchas marcas. Perfil tomado de las [5W](Contexto/5W.md), pendiente de investigación. |
| Problema actual | Cada marca describe el estilo con sus propias palabras o no lo indica. Revisar una lista larga pieza a pieza para descartar las que no encajan es lento y cansa. |
| JTBD relacionado | [JTBD-01 · Encontrar piezas de calidad sin recorrer muchas webs](Contexto/JTBD/JTBD-01/01-JTBD.md): cuando me mudo o redecoro una estancia, quiero buscar en un solo sitio muebles de diseño de distintas marcas y filtrarlos por estilo, medidas o precio, para encontrar opciones que encajen con mi hogar sin perder tiempo saltando de una web a otra. |
| Hipótesis relacionada | Propuesta, pendiente de añadir al [repositorio de hipótesis](2.%20Hipotesis.md) (que todavía recoge las de goodpoint): si la persona puede filtrar por un estilo reconocible y común a todas las marcas, reducirá la lista a opciones que encajan con su hogar y confiará en el catálogo. Este ticket evalúa la comprensión y el uso del filtro; no valida la taxonomía de estilos definitiva. |
| User story | [US-01.02](Contexto/JTBD/JTBD-01/User%20stories/US-01.02.md): Como persona que está amueblando su casa, quiero filtrar los resultados por estilo, para quedarme solo con las piezas que encajan con la decoración de mi hogar. |
| Resultado esperado | La persona aplica uno o varios estilos, ve cuántos resultados quedan, reconoce que las piezas mostradas encajan con el estilo elegido y puede quitar el filtro con facilidad. |
| Evidencias disponibles | Únicamente el marco del proyecto (5W, JTBD-01 y US-01.02). No hay investigación con usuarios ni taxonomía de estilos acordada con las marcas. Expectativas, emociones y respuestas son hipótesis y requisitos propuestos. |

## 2. Customer journey de la tarea

Recorrido propuesto. Las expectativas y emociones son hipótesis, no testimonios. Las referencias F1–F4 identifican los frames que deberá producir el diseñador; todavía no existen.

| Dimensión | P1 · Ver resultados de una búsqueda | P2 · Elegir uno o varios estilos | P3 · Revisar los resultados filtrados | P4 · Ajustar o quitar el filtro |
| --- | --- | --- | --- | --- |
| **Objetivo de la persona** | Darse cuenta de que puede acotar la lista por estilo. | Indicar qué estilo encaja con su casa. | Confirmar que lo que queda encaja con lo que buscaba. | Ampliar o cambiar la selección sin empezar de cero. |
| **Acción y punto de contacto** | Consulta la lista de resultados (ticket US-01.01) y localiza los filtros. | Abre el filtro de estilo y marca una o varias opciones. | Recorre la lista filtrada. | Desmarca un estilo, cambia a otro o borra todos los filtros. |
| **Pregunta o expectativa** | Hipótesis: «¿Puedo ver solo lo que va con mi casa?». | Hipótesis: «¿Qué significa cada estilo? ¿El mío está aquí?». | Hipótesis: «¿De verdad todo esto es de ese estilo?». | Hipótesis: «¿Cómo vuelvo a verlo todo?». |
| **Dificultad y emoción** | Hipótesis: si el filtro no se ve, sigue revisando a mano y se cansa. | Hipótesis: duda ante nombres de estilo que no conoce o que se solapan. | Hipótesis: desconfianza si aparecen piezas que no reconoce como de ese estilo. | Hipótesis: frustración si quitar el filtro borra también la búsqueda. |
| **Respuesta esperada del producto** | Mostrar el filtro de estilo junto a los resultados, visible sin desplazarse. | Ofrecer estilos con nombre claro y una imagen o descripción breve de ejemplo; indicar cuántas piezas hay en cada uno. | Actualizar la lista y el recuento, y mostrar el filtro activo de forma visible. | Permitir quitar cada estilo por separado o todos a la vez, conservando la búsqueda. |
| **Alcance de este ticket** | Existente: la lista de resultados (US-01.01). Diseñar la ubicación del filtro. | Diseñar: selector de estilos con ejemplos y recuentos. | Diseñar: indicador de filtros activos y recuento actualizado. | Diseñar: quitar estilos y borrar filtros. |
| **Estados y recuperación** | Sin búsqueda previa: el filtro también puede usarse sobre una categoría. | Estilo sin piezas en la búsqueda actual: mostrarlo deshabilitado o con recuento 0 en vez de ocultarlo. | Sin resultados tras combinar filtros: explicar qué filtro lo provoca y ofrecer quitarlo. | Error al actualizar: mantener la selección y permitir reintentar. |
| **Criterio de aceptación** | CA-P1.1: Dado un listado de resultados, cuando la persona lo consulta, entonces encuentra el filtro de estilo sin abrir otra pantalla. | CA-P2.1: Cuando abre el filtro, entonces cada estilo muestra un nombre y un ejemplo visual o descripción. CA-P2.2: Puede seleccionar más de un estilo a la vez. | CA-P3.1: Dado un estilo seleccionado, cuando se actualiza la lista, entonces solo aparecen piezas de ese estilo y el recuento cambia. CA-P3.2: Los filtros activos se ven sin abrir el panel de filtros. | CA-P4.1: Cuando quita todos los filtros, entonces vuelve a ver todos los resultados de su búsqueda sin reescribirla. |
| **Accesibilidad e interacción** | El filtro es alcanzable con teclado antes de la lista. | Casillas con etiqueta accesible; el ejemplo visual tiene texto alternativo y el estilo no se comunica solo con la imagen. | Anunciar el nuevo número de resultados a lectores de pantalla. | Cada etiqueta de filtro activo tiene un botón de quitar con nombre accesible («Quitar estilo nórdico»). |
| **Restricción o dependencia** | Depende de la lista de resultados de US-01.01. | Requiere una taxonomía de estilos común a todas las marcas y que cada pieza esté clasificada. | La calidad del filtro depende de cómo se clasifiquen las piezas (marca, equipo de NORDHJEM o ambos). | Los filtros deben convivir con medidas y precio (US-01.03, US-01.04). |
| **Diseño y validación del paso** | F1: resultados con el filtro visible, en ordenador y móvil. Observar si lo encuentran sin ayuda. | F2: selector de estilos con ejemplos. Pedir que elijan el estilo de su casa y expliquen por qué. | F3: lista filtrada y filtros activos. Preguntar si las piezas encajan con lo esperado. | F4: quitar filtros y estado sin resultados. Pedir que vuelvan a ver todo. |

## 3. Límites y condiciones comunes

| Condición | Definición |
| --- | --- |
| Inicio y final del recorrido | Inicio: persona con una lista de resultados o una categoría abierta. Final satisfactorio: ve solo piezas del estilo o estilos elegidos y sabe cómo quitar el filtro. Final alternativo: entiende por qué no hay resultados y amplía la selección. |
| Exclusiones globales | Definir la taxonomía de estilos definitiva; recomendaciones de estilo personalizadas o tests de estilo; filtros por medidas y precio (US-01.03, US-01.04); combinar piezas (JTBD-03). |
| Restricciones compartidas | Web responsive para ordenador y móvil; en móvil los filtros pueden ir en un panel aparte. Mismo patrón de filtros para estilo, medidas y precio. Sistema de diseño de NORDHJEM pendiente de definir. |
| Criterios transversales | CA-T1: los filtros activos son siempre visibles y se pueden quitar uno a uno. CA-T2: aplicar o quitar filtros nunca borra la búsqueda. CA-T3: el flujo puede completarse con teclado y lector de pantalla. |
| Preguntas abiertas | ¿Qué estilos habrá y quién clasifica cada pieza? (producto y marcas; bloquea F2). ¿Una pieza puede tener varios estilos? (producto; no bloquea el prototipo). ¿El filtro se aplica al momento o con un botón «Aplicar» en móvil? (diseño; se decide en el prototipo). |

## 4. Entrega y validación del conjunto

| Campo | Definición |
| --- | --- |
| Entregables | Frames F1–F4 en ordenador y móvil con estados (sin selección, con selección, recuento 0, sin resultados, error). Prototipo navegable de fidelidad media con al menos cinco estilos y piezas de tres marcas. |
| Archivo de diseño | Pendiente de crear. |
| Método y participantes | Test de usabilidad moderado con 5–6 personas que hayan amueblado o redecorado una estancia en el último año. Puede hacerse en la misma sesión que US-01.01. |
| Tarea de evaluación | «Quieres una mesa de comedor que vaya con el resto de tu salón. Busca opciones que encajen con su estilo». |
| Señal de éxito | Al menos 5 de 6 participantes aplican el filtro de estilo sin ayuda y dicen que las piezas resultantes encajan con lo que buscaban. Umbrales por confirmar antes de evaluar. |
| Resultado y decisión | Completar después de validar. |
