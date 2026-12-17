# Ticket de diseño — Encontrar en un solo catálogo el mueble que busco


## 1. Contexto y objetivo

| Campo | Definición |
| --- | --- |
| Persona usuaria y situación | Persona que se ha mudado o está redecorando una estancia y busca un tipo de mueble concreto (por ejemplo, un sofá o una mesa de comedor) de diseño y calidad. Consulta la web con calma desde casa, en ordenador o móvil. Perfil tomado de las [5W](Contexto/5W.md), pendiente de investigación. |
| Problema actual | Para ver la oferta de diseño de distintas marcas tiene que visitar la web de cada una, con buscadores, categorías y fichas diferentes. Pierde tiempo, le cuesta comparar y puede quedarse con una visión incompleta de las opciones. |
| JTBD relacionado | [JTBD-01 · Encontrar piezas de calidad sin recorrer muchas webs](Contexto/JTBD/JTBD-01/01-JTBD.md): cuando me mudo o redecoro una estancia, quiero buscar en un solo sitio muebles de diseño de distintas marcas y filtrarlos por estilo, medidas o precio, para encontrar opciones que encajen con mi hogar sin perder tiempo saltando de una web a otra. |
| Hipótesis relacionada | Propuesta, pendiente de añadir al [repositorio de hipótesis](2.%20Hipotesis.md) (que todavía recoge las de goodpoint): si la persona puede ver en una sola búsqueda piezas de varias marcas, encontrará antes opciones que le interesen y preferirá NORDHJEM a recorrer las webs de cada marca. Este ticket evalúa la búsqueda y la primera lectura de resultados; no demuestra preferencia sostenida ni intención de compra. |
| User story | [US-01.01](Contexto/JTBD/JTBD-01/User%20stories/US-01.01.md): Como persona que está amueblando su casa, quiero buscar un tipo de mueble en un catálogo que reúna piezas de distintas marcas, para ver todas las opciones sin tener que visitar la web de cada marca. |
| Resultado esperado | La persona busca un tipo de mueble, obtiene resultados de varias marcas en una misma lista, entiende cuántas opciones hay y de qué marcas proceden, y abre la ficha de una pieza que le interesa. |
| Evidencias disponibles | Únicamente el marco del proyecto ([5W](Contexto/5W.md), JTBD-01 y US-01.01). No hay investigación con usuarios, datos de catálogo ni producto existente revisado. Todas las expectativas, emociones y respuestas siguientes son hipótesis y requisitos de diseño propuestos. |

## 2. Customer journey de la tarea

Recorrido propuesto. Las expectativas y emociones son hipótesis, no testimonios. Las referencias F1–F4 identifican los frames que deberá producir el diseñador; todavía no existen.

| Dimensión | P1 · Buscar un tipo de mueble | P2 · Recorrer los resultados de varias marcas | P3 · Elegir una pieza que encaja | P4 · Abrir la ficha o seguir buscando |
| --- | --- | --- | --- | --- |
| **Objetivo de la persona** | Expresar qué tipo de mueble necesita sin saber qué marcas lo ofrecen. | Hacerse una idea de toda la oferta disponible de ese tipo de mueble. | Identificar las piezas que le interesan entre marcas distintas. | Ver una pieza en detalle o volver a la lista sin perder lo que ya ha visto. |
| **Acción y punto de contacto** | Escribe en el buscador de la web (por ejemplo, «sofá») o elige una categoría sugerida. | Desplaza la lista de resultados del catálogo único. | Compara visualmente imágenes, nombres y marcas en la lista y selecciona una pieza. | Abre la ficha de la pieza y vuelve a la lista. |
| **Pregunta o expectativa** | Hipótesis: «¿Encontraré aquí lo mismo que en las webs de las marcas, sin tener que saber cómo llaman ellas a cada mueble?». | Hipótesis: «¿Cuántas opciones hay y de qué marcas son? ¿Están todas o solo algunas?». | Hipótesis: «¿De qué marca es esta pieza? ¿Puedo distinguirla de otras parecidas?». | Hipótesis: «Si vuelvo, ¿seguiré donde estaba?». |
| **Dificultad y emoción** | Hipótesis: incertidumbre si el término no coincide con el nombre que usan las marcas (p. ej. «chaise longue» frente a «sofá con diván»). | Hipótesis: sensación de desorden o de que una marca domina la lista; desconfianza si no queda claro qué marcas están incluidas. | Hipótesis: confusión si piezas parecidas de marcas distintas no se diferencian. | Hipótesis: frustración si al volver se pierde la posición o la búsqueda. |
| **Respuesta esperada del producto** | Aceptar términos habituales y sinónimos, sugerir tipos de mueble mientras escribe y no exigir conocer la marca. | Mostrar en una sola lista resultados de todas las marcas, indicar el número de resultados y las marcas que aparecen, con un orden comprensible. | Mostrar en cada resultado una imagen, el nombre de la pieza y su marca de forma reconocible. | Abrir la ficha de la pieza y, al volver, conservar la búsqueda y la posición en la lista. |
| **Alcance de este ticket** | Diseñar: buscador, sugerencias y entrada por categoría. | Diseñar: lista de resultados multimarca, recuento y orden por defecto. | Diseñar: tarjeta de resultado con imagen, nombre y marca. Precio y medidas en la tarjeta: fuera (US-01.05). | Existente/fuera: la ficha de producto es parte del JTBD-02. Diseñar solo la transición y el regreso a la lista. |
| **Estados y recuperación** | Sin término; término sin coincidencias exactas: proponer sinónimos o categorías cercanas. | Cargando; sin resultados: explicar que no hay piezas de ese tipo y sugerir otra búsqueda o categoría; error de carga: permitir reintentar sin reescribir la búsqueda. | Imagen no disponible: mostrar un marcador que mantenga visible el nombre y la marca. | Ficha no disponible: avisar y volver a la lista con la búsqueda intacta. |
| **Criterio de aceptación** | CA-P1.1: Dado que la persona no conoce las marcas, cuando escribe un tipo de mueble habitual, entonces obtiene resultados sin tener que indicar ninguna marca. CA-P1.2: Dado un término sin coincidencias exactas, cuando lanza la búsqueda, entonces recibe sugerencias de términos o categorías relacionados. | CA-P2.1: Dado un tipo de mueble que ofrecen varias marcas, cuando consulta los resultados, entonces ve piezas de distintas marcas en la misma lista. CA-P2.2: Cuando se muestran resultados, entonces se indica cuántos hay y de qué marcas proceden. | CA-P3.1: En cada resultado se identifica la marca de la pieza sin abrir la ficha. | CA-P4.1: Dado que ha abierto una ficha desde la lista, cuando vuelve, entonces encuentra la misma búsqueda y la misma posición. |
| **Accesibilidad e interacción** | Buscador con etiqueta visible y nombre accesible; sugerencias navegables con teclado y anunciadas a lectores de pantalla. | Anunciar el número de resultados al actualizarse; orden de lectura coherente en ordenador y móvil. | Texto alternativo en las imágenes que incluya tipo de mueble y marca; la marca no puede depender solo de un logotipo. | Al volver, el foco regresa a la tarjeta desde la que se abrió la ficha. |
| **Restricción o dependencia** | Necesita una taxonomía común de tipos de mueble y sinónimos para todas las marcas. | Depende de cómo se integren los catálogos de las marcas (formato, frecuencia de actualización) y de los acuerdos con ellas sobre el orden de aparición. | Requiere imágenes y nombres normalizados de cada marca. | Depende del diseño de la ficha de producto (JTBD-02). |
| **Diseño y validación del paso** | F1: buscador vacío, con sugerencias y sin coincidencias. Observar qué términos usan las personas para buscar sin ayuda. | F2: lista de resultados, cargando, sin resultados y error. Pedir que digan cuántas marcas ofrecen ese mueble. | F3: tarjeta de resultado. Pedir que señalen dos piezas parecidas de marcas distintas. | F4: transición a la ficha y regreso. Comprobar si retoman la búsqueda sin repetirla. |

## 3. Límites y condiciones comunes

| Condición | Definición |
| --- | --- |
| Inicio y final del recorrido | Inicio: persona en la web de NORDHJEM que quiere un tipo de mueble concreto. Final satisfactorio: ha visto resultados de varias marcas y abre la ficha de una pieza que le interesa. Final alternativo: entiende por qué no hay resultados y sabe cómo reformular la búsqueda. |
| Exclusiones globales | Filtros por estilo, medidas y precio (US-01.02, US-01.03, US-01.04); precio y medidas en la tarjeta de resultado (US-01.05); contenido de la ficha de producto (JTBD-02); simulación en la estancia (JTBD-04); comparador (JTBD-05); carrito y compra (JTBD-06). |
| Restricciones compartidas | Web responsive para ordenador y móvil. Diseño atemporal coherente con un catálogo de diseño de calidad. La plataforma no debe favorecer visualmente a una marca frente a otra sin una regla explícita. Sistema de diseño de NORDHJEM pendiente de definir. |
| Criterios transversales | CA-T1: en todo el recorrido, la marca de cada pieza es identificable sin abrir su ficha. CA-T2: el flujo puede completarse solo con teclado y con lector de pantalla. CA-T3: en ningún estado se pierde la búsqueda introducida. |
| Preguntas abiertas | ¿Cuántas marcas y piezas habrá en el lanzamiento? (negocio; bloquea los volúmenes de los ejemplos). ¿Qué criterio de orden por defecto se usará: relevancia, novedades, alternancia de marcas? (producto; bloquea P2). ¿Hay acuerdos comerciales que condicionen la visibilidad de las marcas? (negocio; no bloquea el primer prototipo). |

## 4. Entrega y validación del conjunto

| Campo | Definición |
| --- | --- |
| Entregables | Flujo de búsqueda y frames F1–F4 en ordenador y móvil, con los estados de cada paso (vacío, sugerencias, cargando, sin resultados, error, imagen no disponible). Prototipo navegable de fidelidad media con contenido realista de al menos tres marcas. |
| Archivo de diseño | Pendiente de crear. |
| Método y participantes | Test de usabilidad moderado con 5–6 personas que se hayan mudado o hayan redecorado una estancia en el último año y que hayan comprado o buscado muebles de diseño online. |
| Tarea de evaluación | «Te acabas de mudar y necesitas un sofá para el salón. Busca qué opciones hay y elige una que te gustaría ver con más detalle». |
| Señal de éxito | Al menos 5 de 6 participantes encuentran resultados y abren una ficha sin ayuda, y saben decir de qué marcas proceden las opciones vistas. Umbrales por confirmar con el equipo antes de evaluar. |
| Resultado y decisión | Completar después de validar. |
