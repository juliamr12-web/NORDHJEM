# Ticket de diseño — Descartar opciones sin abrir cada ficha


## 1. Contexto y objetivo

| Campo | Definición |
| --- | --- |
| Persona usuaria y situación | Persona que recorre una lista de resultados de varias marcas y quiere decidir rápido qué piezas merecen una mirada más detenida. Perfil tomado de las [5W](Contexto/5W.md), pendiente de investigación. |
| Problema actual | Si la lista solo muestra imagen y nombre, hay que abrir cada ficha para saber marca, precio y medidas, y volver. Es lento y hace perder el hilo. |
| JTBD relacionado | [JTBD-01 · Encontrar piezas de calidad sin recorrer muchas webs](Contexto/JTBD/JTBD-01/01-JTBD.md): cuando me mudo o redecoro una estancia, quiero buscar en un solo sitio muebles de diseño de distintas marcas y filtrarlos por estilo, medidas o precio, para encontrar opciones que encajen con mi hogar sin perder tiempo saltando de una web a otra. |
| Hipótesis relacionada | Propuesta, pendiente de añadir al [repositorio de hipótesis](2.%20Hipotesis.md) (que todavía recoge las de goodpoint): si la tarjeta de resultado muestra marca, precio y medidas, la persona descartará opciones desde la lista y abrirá menos fichas para llegar a las que le interesan. Este ticket evalúa la tarjeta; no el contenido de la ficha (JTBD-02). |
| User story | [US-01.05](Contexto/JTBD/JTBD-01/User%20stories/US-01.05.md): Como persona que está amueblando su casa, quiero ver la marca, el precio y las medidas de cada pieza en la lista de resultados, para descartar opciones sin tener que abrir cada ficha. |
| Resultado esperado | La persona lee marca, precio y medidas de cada pieza desde la lista, descarta las que no le sirven y abre solo las fichas que le interesan. |
| Evidencias disponibles | Únicamente el marco del proyecto (5W, JTBD-01 y US-01.05) y el [ticket US-01.01](ticket-US-01.01.md), que dejó fuera precio y medidas en la tarjeta. No hay investigación con usuarios. Expectativas, emociones y respuestas son hipótesis. |

## 2. Customer journey de la tarea

Recorrido propuesto. Las expectativas y emociones son hipótesis, no testimonios. Las referencias F1–F4 identifican los frames que deberá producir el diseñador; todavía no existen.

| Dimensión | P1 · Recorrer la lista | P2 · Leer lo esencial de una pieza | P3 · Descartar o quedarse con una pieza | P4 · Abrir la ficha de las que interesan |
| --- | --- | --- | --- | --- |
| **Objetivo de la persona** | Echar un vistazo rápido a muchas opciones. | Saber de un vistazo de qué marca es, cuánto cuesta y cuánto mide. | Reducir mentalmente la lista a unas pocas candidatas. | Profundizar solo en las que valen la pena. |
| **Acción y punto de contacto** | Desplaza la lista de resultados en ordenador o móvil. | Lee la tarjeta de una pieza. | Sigue de largo o se detiene en la pieza. | Abre la ficha y vuelve a la lista. |
| **Pregunta o expectativa** | Hipótesis: «¿Puedo comparar sin entrar en cada una?». | Hipótesis: «¿Cuánto cuesta y cabe en mi salón?». | Hipótesis: «Esta no, esta quizá». | Hipótesis: «Quiero ver más fotos y detalles». |
| **Dificultad y emoción** | Hipótesis: saturación si las tarjetas están muy cargadas. | Hipótesis: confusión si las medidas aparecen en formatos distintos según la marca. | Hipótesis: olvido de las piezas que le interesaban si la lista es larga. | Hipótesis: frustración si al volver pierde la posición (cubierto por US-01.01). |
| **Respuesta esperada del producto** | Tarjetas uniformes para todas las marcas, con jerarquía clara y lectura rápida. | Mostrar marca, nombre, precio y medidas (ancho × fondo × alto en cm) siempre en el mismo orden y formato. | Mantener la lista estable al desplazarse. | Abrir la ficha y volver a la misma posición (US-01.01). |
| **Alcance de este ticket** | Diseñar: densidad y retícula de la lista. | Diseñar: contenido y jerarquía de la tarjeta. | Fuera: guardar favoritos o comparar (JTBD-05). | Existente: transición y regreso (US-01.01). |
| **Estados y recuperación** | Cargando: tarjetas de esqueleto con el mismo tamaño final. | Dato no disponible: indicar «Medidas no disponibles» o «Precio a consultar» sin dejar huecos vacíos. Precio desde/variable: indicar «desde». | No aplica. | Ficha no disponible: ver US-01.01. |
| **Criterio de aceptación** | CA-P1.1: Todas las tarjetas siguen la misma estructura independientemente de la marca. | CA-P2.1: Cada tarjeta muestra marca, precio y medidas sin abrir la ficha. CA-P2.2: Las medidas se muestran en cm y en orden ancho × fondo × alto en todas las marcas. CA-P2.3: Si falta un dato, se indica explícitamente. | CA-P3.1: En una prueba, la persona descarta piezas por precio o medidas sin abrir su ficha. | CA-P4.1: Al volver de la ficha, la tarjeta de la que salió sigue visible. |
| **Accesibilidad e interacción** | Contraste suficiente sobre imágenes; tarjetas legibles a 200 % de zoom. | El orden de lectura de la tarjeta es: nombre, marca, precio, medidas. Las medidas tienen un texto accesible completo («210 cm de ancho, 90 de fondo, 80 de alto»). | Toda la tarjeta es un único enlace con nombre accesible claro. | El foco vuelve a la tarjeta de origen (US-01.01). |
| **Restricción o dependencia** | Mismo componente que en US-01.01. | Datos normalizados de las marcas (precio en €, medidas en cm). Mismo precio que filtra US-01.04 y mismas medidas que US-01.03. | No aplica. | Ficha de producto (JTBD-02). |
| **Diseño y validación del paso** | F1: lista en ordenador y móvil. Observar velocidad de lectura. | F2: tarjeta con datos completos, incompletos y precio «desde». Preguntar qué entienden de cada dato. | F3: lista larga. Pedir que elijan tres candidatas sin abrir fichas. | F4: ida y vuelta a la ficha. |

## 3. Límites y condiciones comunes

| Condición | Definición |
| --- | --- |
| Inicio y final del recorrido | Inicio: persona con una lista de resultados. Final satisfactorio: ha descartado opciones desde la lista y abre solo las fichas de sus candidatas. Final alternativo: un dato falta y la persona entiende que debe abrir la ficha para consultarlo. |
| Exclusiones globales | Contenido de la ficha (JTBD-02); favoritos y comparador (JTBD-05); valoraciones en la tarjeta (US-02.04); añadir al carrito desde la lista (JTBD-06). |
| Restricciones compartidas | Web responsive; en móvil, una o dos columnas sin perder ningún dato esencial. Euros y centímetros. Sistema de diseño pendiente. |
| Criterios transversales | CA-T1: marca, precio y medidas coinciden con los de la ficha y con los usados por los filtros. CA-T2: la tarjeta es igual para todas las marcas. CA-T3: operable con teclado y lector de pantalla. |
| Preguntas abiertas | ¿Mostramos medidas en móvil o solo el ancho? (diseño; se decide con el prototipo). ¿Logotipo o nombre de la marca? (diseño y marcas; no bloquea). ¿El precio incluye envío? (negocio; compartida con US-01.04). |

## 4. Entrega y validación del conjunto

| Campo | Definición |
| --- | --- |
| Entregables | Componente de tarjeta con sus variantes (completo, dato ausente, precio desde, cargando) y la lista en ordenador y móvil. Prototipo navegable con al menos 20 piezas de tres marcas. |
| Archivo de diseño | Pendiente de crear. |
| Método y participantes | Test de usabilidad moderado con 5–6 personas que hayan buscado muebles online. Medir cuántas fichas abren para llegar a sus candidatas. |
| Tarea de evaluación | «Tienes 1.200 € y 180 cm de pared para un aparador. Elige tres opciones que te interesen». |
| Señal de éxito | Al menos 5 de 6 participantes eligen candidatas válidas abriendo menos fichas que piezas descartadas, y leen correctamente precio y medidas. Umbrales por confirmar. |
| Resultado y decisión | Completar después de validar. |
