# Entidades básicas del dominio · JTBD-01

Entidades mínimas para resolver los problemas de negocio del JTBD-01 (encontrar piezas de calidad sin recorrer muchas webs), a partir del Opportunity Solution Tree, sus problem statements (PS-01.01 a PS-01.04) y las soluciones S1-01-01 a S1-03-03. El POC es el filtro «¿Cabe en mi hueco?».

Fuentes: [Opportunity Solution Tree](../Contexto/JTBD/JTBD-01/Opportunity%20Solution%20Tree.md) · [JTBD-01](../Contexto/JTBD/JTBD-01/01-JTBD.md)

<table>
<thead><tr><th>Nombre</th><th>Uso</th><th>Parámetros</th><th>Descripción de parámetro</th><th>Relaciones</th></tr></thead>
<tbody>
<tr class="first"><td rowspan="13" class="nombre"><strong>Pieza</strong></td><td rowspan="13">El mueble que Julia busca, filtra, compara y guarda. Es el centro del catálogo multimarca (S1-01-01) y lleva las medidas normalizadas y el precio final que necesitan el filtro «¿Cabe en mi hueco?» (S1-02-01, POC) y la tarjeta de resultado (S1-02-02).</td><td><code>id_pieza</code></td><td>Identificador único de la pieza en NORDHJEM.</td><td rowspan="13">Pertenece a 1 Marca (N:1). Es de 1 Tipo de pieza (N:1). Tiene 1 o más Estilos (N:M). Aparece en 0 o más Listas de candidatas a través de Candidata (1:N).</td></tr>
<tr><td><code>nombre</code></td><td>Nombre comercial de la pieza (p. ej. «Mags Soft»).</td></tr>
<tr><td><code>id_marca</code></td><td>Marca que la fabrica o vende.</td></tr>
<tr><td><code>id_tipo_pieza</code></td><td>Tipo de mueble: sofá, mesa, silla, lámpara, estantería…</td></tr>
<tr><td><code>ancho_cm</code></td><td>Ancho en centímetros, normalizado para todas las marcas. Lo usa el filtro de hueco.</td></tr>
<tr><td><code>fondo_cm</code></td><td>Fondo en centímetros, normalizado. Lo usa el filtro de hueco.</td></tr>
<tr><td><code>alto_cm</code></td><td>Alto en centímetros, normalizado. Se muestra en la tarjeta.</td></tr>
<tr><td><code>precio_eur</code></td><td>Precio de la pieza en euros, sin envío.</td></tr>
<tr><td><code>coste_envio_es_eur</code></td><td>Coste de envío a España. Sumado al precio da el precio final de la tarjeta.</td></tr>
<tr><td><code>envia_a_espana</code></td><td>Sí/No. Las piezas que no se envían a España no se muestran.</td></tr>
<tr><td><code>imagen_principal</code></td><td>Foto que se muestra en la tarjeta y en la lista de candidatas.</td></tr>
<tr><td><code>url_origen</code></td><td>Enlace a la ficha en la web de la marca o tienda.</td></tr>
<tr><td><code>disponible</code></td><td>Sí/No. Si la pieza sigue a la venta.</td></tr>
<tr class="first"><td rowspan="8" class="nombre"><strong>Marca</strong></td><td rowspan="8">Quién fabrica o vende la pieza. Permite decir «38 sofás de 14 marcas» (S1-01-01), recomendar marcas parecidas (S1-03-01) y mostrar la ficha breve que da confianza en una marca nueva (S1-03-03).</td><td><code>id_marca</code></td><td>Identificador único de la marca.</td><td rowspan="8">Tiene 1 o más Piezas (1:N). Tiene 1 o más Estilos principales (N:M). Se relaciona con otras Marcas parecidas (N:M, reflexiva: Marca parecida).</td></tr>
<tr><td><code>nombre</code></td><td>Nombre de la marca (HAY, Muuto, &amp;Tradition…).</td></tr>
<tr><td><code>logo</code></td><td>Imagen del logo para el bloque de marcas parecidas.</td></tr>
<tr><td><code>pais_origen</code></td><td>País de origen de la marca.</td></tr>
<tr><td><code>anio_fundacion</code></td><td>Año en que se fundó.</td></tr>
<tr><td><code>rango_precio</code></td><td>Gama de precio: media, media-alta o alta. Sirve para agrupar marcas del mismo nivel.</td></tr>
<tr><td><code>motivo_seleccion</code></td><td>Texto breve de por qué está en NORDHJEM.</td></tr>
<tr><td><code>url_web</code></td><td>Web oficial de la marca.</td></tr>
<tr class="first"><td rowspan="4" class="nombre"><strong>Marca parecida</strong></td><td rowspan="4">Relación entre dos marcas de nivel y estilo parecidos. Alimenta el bloque «Si te gusta HAY, mira también…» (S1-03-01) y ataca el problema de ver siempre las mismas marcas (PS-01.04).</td><td><code>id_marca</code></td><td>Marca que Julia ya busca (p. ej. HAY).</td><td rowspan="4">Une 2 Marcas (N:1 con cada una).</td></tr>
<tr><td><code>id_marca_parecida</code></td><td>Marca que se le sugiere.</td></tr>
<tr><td><code>orden</code></td><td>Posición en el bloque de sugerencias (se muestran 3).</td></tr>
<tr><td><code>motivo</code></td><td>Por qué se parecen: mismo rango de precio, mismo estilo…</td></tr>
<tr class="first"><td rowspan="3" class="nombre"><strong>Tipo de pieza</strong></td><td rowspan="3">La categoría del mueble. Organiza la búsqueda («sofá»), los filtros y los bloques de la búsqueda por estancia (S1-01-03).</td><td><code>id_tipo_pieza</code></td><td>Identificador único del tipo.</td><td rowspan="3">Agrupa 0 o más Piezas (1:N). Pertenece a 1 o más Estancias (N:M).</td></tr>
<tr><td><code>nombre</code></td><td>Nombre en singular y plural (sofá / sofás).</td></tr>
<tr><td><code>usa_filtro_hueco</code></td><td>Sí/No. Si tiene sentido el filtro de ancho y fondo (sofás, mesas, estanterías sí; lámparas de techo no).</td></tr>
<tr class="first"><td rowspan="3" class="nombre"><strong>Estancia</strong></td><td rowspan="3">La habitación que Julia amuebla. Es el punto de partida «Amueblo un salón-comedor» y ordena los resultados por tipo de pieza (S1-01-03).</td><td><code>id_estancia</code></td><td>Identificador único de la estancia.</td><td rowspan="3">Incluye 1 o más Tipos de pieza (N:M).</td></tr>
<tr><td><code>nombre</code></td><td>Salón-comedor, dormitorio, despacho…</td></tr>
<tr><td><code>tipos_de_pieza</code></td><td>Lista ordenada de tipos de pieza que se muestran como bloques (sofá, mesa, sillas, lámpara, estantería).</td></tr>
<tr class="first"><td rowspan="4" class="nombre"><strong>Estilo</strong></td><td rowspan="4">Vocabulario común de NORDHJEM para que todas las marcas se filtren igual aunque cada una llame a los estilos a su manera (S1-02-03, PS-01.03).</td><td><code>id_estilo</code></td><td>Identificador único del estilo.</td><td rowspan="4">Etiqueta 0 o más Piezas (N:M). Describe 0 o más Marcas (N:M).</td></tr>
<tr><td><code>nombre</code></td><td>Nombre común: nórdico, mid-century, minimal…</td></tr>
<tr><td><code>imagen_ejemplo</code></td><td>Foto de ejemplo para el selector visual.</td></tr>
<tr><td><code>sinonimos</code></td><td>Palabras que usan las marcas y que equivalen a este estilo («escandinavo», «nordic»…).</td></tr>
<tr class="first"><td rowspan="4" class="nombre"><strong>Visitante</strong></td><td rowspan="4">La persona que usa NORDHJEM sin registrarse. Permite guardar búsquedas y candidatas y recuperarlas otro día en el mismo navegador (S1-01-02), cumpliendo el factor de adopción «poder buscar sin registrarse».</td><td><code>id_visitante</code></td><td>Identificador anónimo guardado en el navegador.</td><td rowspan="4">Tiene 1 o más Listas de candidatas (1:N). Hace 0 o más Búsquedas (1:N).</td></tr>
<tr><td><code>codigo_postal</code></td><td>Código postal escrito o detectado, para calcular el envío (S1-02-02).</td></tr>
<tr><td><code>fecha_primera_visita</code></td><td>Cuándo entró por primera vez. Sirve para medir la primera sesión.</td></tr>
<tr><td><code>fecha_ultima_visita</code></td><td>Cuándo volvió por última vez.</td></tr>
<tr class="first"><td rowspan="14" class="nombre"><strong>Búsqueda</strong></td><td rowspan="14">Lo que Julia pide y los filtros que aplica: texto, hueco, presupuesto, estilo. Reúne en una sola consulta los criterios que hoy repite en cada web (PS-01.02, PS-01.03) y permite medir el resultado del OST (tiempo hasta la lista corta).</td><td><code>id_busqueda</code></td><td>Identificador único de la búsqueda.</td><td rowspan="14">Pertenece a 1 Visitante (N:1). Puede usar 1 Tipo de pieza, 1 Estancia, varios Estilos y varias Marcas como filtros (N:1 y N:M). Devuelve 0 o más Piezas (se calcula, no se guarda).</td></tr>
<tr><td><code>id_visitante</code></td><td>Quién la hizo.</td></tr>
<tr><td><code>texto</code></td><td>Lo que escribió en el buscador («sofá», «HAY»…).</td></tr>
<tr><td><code>id_tipo_pieza</code></td><td>Tipo de pieza filtrado, si hay.</td></tr>
<tr><td><code>id_estancia</code></td><td>Estancia elegida, si empezó por estancia.</td></tr>
<tr><td><code>hueco_ancho_max_cm</code></td><td>Ancho máximo del hueco escrito en «¿Cabe en mi hueco?».</td></tr>
<tr><td><code>hueco_fondo_max_cm</code></td><td>Fondo máximo del hueco escrito en «¿Cabe en mi hueco?».</td></tr>
<tr><td><code>precio_max_eur</code></td><td>Presupuesto máximo por pieza, con envío incluido.</td></tr>
<tr><td><code>estilos</code></td><td>Estilos elegidos en el filtro.</td></tr>
<tr><td><code>marcas</code></td><td>Marcas elegidas en el filtro.</td></tr>
<tr><td><code>num_resultados</code></td><td>Cuántas piezas devuelve («12 sofás caben en tu hueco»).</td></tr>
<tr><td><code>num_marcas</code></td><td>De cuántas marcas son esas piezas («de 14 marcas»).</td></tr>
<tr><td><code>fecha</code></td><td>Cuándo se hizo.</td></tr>
<tr><td><code>guardada</code></td><td>Sí/No. Si la guardó para retomarla otro día.</td></tr>
<tr class="first"><td rowspan="5" class="nombre"><strong>Lista de candidatas</strong></td><td rowspan="5">Una lista con nombre («Salón», «Dormitorio», «Ideas»…) donde Julia agrupa lo que guarda. Cada visitante puede tener varias, y la vista general «Todas» las junta con una etiqueta del nombre de la lista en cada candidata. Sustituye las notas y capturas (S1-01-02) y mide el resultado del OST: guardar al menos 2 candidatas en la primera sesión.</td><td><code>id_lista</code></td><td>Identificador único de la lista.</td><td rowspan="5">Pertenece a 1 Visitante (N:1). Contiene 0 o más Candidatas (1:N).</td></tr>
<tr><td><code>id_visitante</code></td><td>Dueña de la lista. Un visitante puede tener varias listas.</td></tr>
<tr><td><code>nombre</code></td><td>Nombre que le da Julia («Salón», «Dormitorio»…). Se muestra como etiqueta en cada candidata de la vista general.</td></tr>
<tr><td><code>fecha_creacion</code></td><td>Cuándo guardó la primera pieza.</td></tr>
<tr><td><code>fecha_actualizacion</code></td><td>Cuándo la cambió por última vez.</td></tr>
<tr class="first"><td rowspan="5" class="nombre"><strong>Candidata</strong></td><td rowspan="5">Cada pieza guardada en la lista, con el momento en que se guardó y desde qué búsqueda. Permite recuperar foto, marca, precio y medidas sin apuntarlos a mano.</td><td><code>id_lista</code></td><td>Lista en la que está.</td><td rowspan="5">Pertenece a 1 Lista de candidatas (N:1). Apunta a 1 Pieza (N:1). Viene de 0 o 1 Búsqueda (N:1).</td></tr>
<tr><td><code>id_pieza</code></td><td>Pieza guardada.</td></tr>
<tr><td><code>id_busqueda</code></td><td>Búsqueda desde la que la guardó. Sirve para saber, por ejemplo, si venía del filtro de hueco.</td></tr>
<tr><td><code>fecha_guardado</code></td><td>Cuándo la guardó. Con la primera visita da el tiempo hasta la lista corta.</td></tr>
<tr><td><code>nota</code></td><td>Comentario opcional de Julia («para el hueco junto a la ventana»).</td></tr>
</tbody></table>
