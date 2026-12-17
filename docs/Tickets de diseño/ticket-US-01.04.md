# Ticket de diseño — Centrarme en lo que encaja con mi presupuesto


## 1. Contexto y objetivo

| Campo | Definición |
| --- | --- |
| Persona usuaria y situación | Persona que amuebla o redecora con un presupuesto aproximado por pieza. Busca diseño de calidad y está dispuesta a invertir, pero dentro de un límite. Perfil tomado de las [5W](Contexto/5W.md), pendiente de investigación. |
| Problema actual | En una lista multimarca los precios varían mucho. Ver piezas muy por encima del presupuesto distrae y frustra; ir marca por marca para comparar precios es lento. |
| JTBD relacionado | [JTBD-01 · Encontrar piezas de calidad sin recorrer muchas webs](Contexto/JTBD/JTBD-01/01-JTBD.md): cuando me mudo o redecoro una estancia, quiero buscar en un solo sitio muebles de diseño de distintas marcas y filtrarlos por estilo, medidas o precio, para encontrar opciones que encajen con mi hogar sin perder tiempo saltando de una web a otra. |
| Hipótesis relacionada | Propuesta, pendiente de añadir al [repositorio de hipótesis](2.%20Hipotesis.md) (que todavía recoge las de goodpoint): si la persona puede fijar un rango de precio y ver solo lo que encaja, explorará con más calma y llegará antes a opciones que puede permitirse. Este ticket evalúa el filtro de precio; no valida la política de precios ni promociones. |
| User story | [US-01.04](Contexto/JTBD/JTBD-01/User%20stories/US-01.04.md): Como persona que está amueblando su casa, quiero filtrar los resultados por rango de precio, para centrarme en las piezas que se ajustan a mi presupuesto. |
| Resultado esperado | La persona fija un precio mínimo y/o máximo, ve solo las piezas dentro del rango y entiende qué incluye el precio mostrado. |
| Evidencias disponibles | Únicamente el marco del proyecto (5W, JTBD-01 y US-01.04). No hay datos de precios del catálogo ni de presupuestos habituales. Expectativas, emociones y respuestas son hipótesis. |

## 2. Customer journey de la tarea

Recorrido propuesto. Las expectativas y emociones son hipótesis, no testimonios. Las referencias F1–F4 identifican los frames que deberá producir el diseñador; todavía no existen.

| Dimensión | P1 · Ver el abanico de precios | P2 · Fijar el rango | P3 · Revisar lo que entra en el presupuesto | P4 · Ajustar o quitar el rango |
| --- | --- | --- | --- | --- |
| **Objetivo de la persona** | Hacerse una idea de qué cuesta ese tipo de mueble. | Indicar cuánto quiere gastar. | Ver solo opciones asumibles. | Ampliar el presupuesto si hay pocas opciones o volver a ver todo. |
| **Acción y punto de contacto** | Abre el filtro de precio en la lista de resultados. | Mueve un control de rango o escribe mínimo y máximo. | Recorre la lista filtrada. | Cambia los valores o quita el filtro. |
| **Pregunta o expectativa** | Hipótesis: «¿Cuánto cuesta, en general, un sofá de diseño aquí?». | Hipótesis: «¿Puedo poner solo un máximo?». | Hipótesis: «¿Este precio incluye el envío? ¿Es el precio final?». | Hipótesis: «¿Cuántas opciones más tendría con 200 € más?». |
| **Dificultad y emoción** | Hipótesis: desorientación si no tiene referencia de precios. | Hipótesis: frustración con deslizadores imprecisos en móvil. | Hipótesis: desconfianza si el precio cambia después en la ficha o en el carrito. | Hipótesis: desánimo si quedan muy pocas opciones. |
| **Respuesta esperada del producto** | Mostrar el precio mínimo y máximo de los resultados actuales (y, si es útil, la distribución). | Permitir indicar solo mínimo, solo máximo o ambos, con campo de texto además del control. | Mostrar el precio en cada tarjeta (US-01.05), aclarar qué incluye y señalar el rango activo. | Mostrar cuántos resultados hay al ajustar el rango antes de aplicarlo. |
| **Alcance de este ticket** | Diseñar: resumen del abanico de precios. | Diseñar: control de rango con campos editables. | Existente/otro ticket: precio en la tarjeta (US-01.05). Diseñar indicador de filtro y aclaración de qué incluye el precio. | Diseñar: edición, vista previa del recuento y borrado. |
| **Estados y recuperación** | Pocos resultados: el abanico puede ser estrecho; se indica igualmente. | Mínimo mayor que máximo: avisar y no aplicar hasta corregirlo. | Sin resultados en el rango: indicar el precio más bajo disponible y ofrecer ampliar. Pieza con precio desde/variable según acabado: se filtra por el precio desde y se indica. | Error al actualizar: mantener valores y permitir reintentar. |
| **Criterio de aceptación** | CA-P1.1: Cuando abre el filtro, entonces ve el precio mínimo y máximo de los resultados actuales. | CA-P2.1: Puede aplicar el filtro indicando solo un máximo. CA-P2.2: Si el mínimo supera al máximo, se explica el error y la lista no cambia. | CA-P3.1: Dado un rango, cuando se actualiza la lista, entonces todos los precios mostrados están dentro de él. CA-P3.2: Se indica si el precio incluye IVA y envío. | CA-P4.1: Al ajustar el rango, ve cuántos resultados obtendrá antes de aplicarlo. CA-P4.2: Al quitar el filtro vuelve a todos los resultados de su búsqueda. |
| **Accesibilidad e interacción** | El abanico se comunica en texto, no solo con un gráfico. | Control de rango operable con teclado y campos numéricos equivalentes; teclado numérico en móvil. | Anunciar el nuevo número de resultados. | Botón de quitar filtro con nombre accesible. |
| **Restricción o dependencia** | Necesita precios actualizados de todas las marcas en una moneda (€). | Rango de precios del catálogo pendiente de conocer. | Política de IVA y envío por marca pendiente; acabados que cambian el precio (JTBD-03). | Convive con los filtros de estilo y medidas. |
| **Diseño y validación del paso** | F1: filtro con abanico de precios. Observar si les sirve de referencia. | F2: control y errores. Pedir que pongan solo un máximo. | F3: lista filtrada y aclaración del precio. Preguntar qué creen que incluye el precio. | F4: ajuste con recuento previo y sin resultados. |

## 3. Límites y condiciones comunes

| Condición | Definición |
| --- | --- |
| Inicio y final del recorrido | Inicio: persona con resultados de búsqueda y un presupuesto aproximado. Final satisfactorio: ve solo piezas dentro de su presupuesto y entiende qué incluye el precio. Final alternativo: entiende que no hay opciones en su rango y decide ampliarlo. |
| Exclusiones globales | Ordenar por precio (posible ticket aparte); promociones, descuentos y financiación; coste total de un pedido con varias piezas (JTBD-06); comparar precios entre piezas (JTBD-05). |
| Restricciones compartidas | Web responsive; euros como única moneda. Mismo patrón de filtros que estilo y medidas. Sistema de diseño pendiente. |
| Criterios transversales | CA-T1: el precio que se filtra es el mismo que se muestra en la tarjeta y en la ficha. CA-T2: aplicar o quitar el filtro no borra la búsqueda ni otros filtros. CA-T3: operable con teclado y lector de pantalla. |
| Preguntas abiertas | ¿El precio mostrado incluye envío? Puede variar por marca (negocio; bloquea CA-P3.2). ¿Cómo se filtran piezas con precio según acabado? (producto; bloquea P3 para esas piezas). |

## 4. Entrega y validación del conjunto

| Campo | Definición |
| --- | --- |
| Entregables | Frames F1–F4 en ordenador y móvil con estados (vacío, error de rango, precio variable, sin resultados). Prototipo navegable de fidelidad media con precios realistas de tres marcas. |
| Archivo de diseño | Pendiente de crear. |
| Método y participantes | Test de usabilidad moderado con 5–6 personas que hayan comprado o buscado muebles de diseño online. Puede combinarse con la sesión de US-01.02 y US-01.03. |
| Tarea de evaluación | «Quieres gastar como mucho 1.500 € en una butaca. Encuentra opciones que puedas permitirte». |
| Señal de éxito | Al menos 5 de 6 participantes aplican el rango sin ayuda y describen correctamente qué incluye el precio mostrado. Umbrales por confirmar. |
| Resultado y decisión | Completar después de validar. |
