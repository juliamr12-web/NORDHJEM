# Opportunity Solution Tree — JTBD-01

**Job:** [JTBD-01 — Encontrar piezas de calidad sin recorrer muchas webs](01-JTBD.md)

> [!info] Qué es esto
> Árbol de oportunidades y soluciones (Teresa Torres, *Continuous Discovery Habits*) hecho con la skill *opportunity-solution-tree* a partir del análisis del JTBD-01, sus cuatro problem statements, la [Protopersona](../../Protopersona.md) y el [Análisis de competidores](../../Competidores/Análisis%20de%20competidores.md). NORDHJEM aún no tiene usuarios ni datos, así que el resultado, las puntuaciones y las cifras son **supuestos para validar**, no mediciones.

## Árbol

```mermaid
graph TD
    R["Resultado: lista corta de candidatas en una sola sesión"]
    R --> O1["O1. No sé si he visto todo lo que hay"]
    R --> O2["O2. No puedo descartar con los mismos criterios"]
    R --> O3["O3. Solo veo las marcas que ya conozco"]
    O1 --> S11["1.1 Catálogo multimarca con una sola búsqueda"]
    O1 --> S12["1.2 Lista de candidatas sin registro"]
    O1 --> S13["1.3 Buscar por estancia"]
    O2 --> S21["2.1 Filtro ¿Cabe en mi hueco? ⭐ POC"]
    O2 --> S22["2.2 Tarjeta con precio final y medidas"]
    O2 --> S23["2.3 Estilos con nombre común"]
    O3 --> S31["3.1 Si te gusta HAY, mira también…"]
    O3 --> S32["3.2 Buscar por foto de Instagram o Pinterest"]
    O3 --> S33["3.3 Ficha breve de cada marca"]
```

## Resultado deseado

**Resultado:** que quien llega a NORDHJEM a amueblar una estancia salga de su primera sesión con una lista corta de piezas que le encajan, en lugar de semanas saltando entre webs.

**Métrica objetivo:** el 30 % de las personas que hacen una búsqueda guarda al menos 2 candidatas en su primera sesión, y llega a esa lista en menos de 30 minutos. **[SUPUESTO — VALIDAR]** No hay línea base; la primera medición saldrá del experimento.

**Por qué importa:**
- Es el dolor más intenso del JTBD-01 y la razón de ser de NORDHJEM: hoy Julia tarda semanas y varias noches en llegar a dos o tres opciones ([PS-01.02](Problem%20Statment/PS-01.02.md)).
- Guardar candidatas es la puerta a los demás JTBD: sin lista corta no hay combinar (JTBD-03), comparar (JTBD-05) ni comprar (JTBD-06).
- Es lo que Julia quiere llevar a su pareja: «pocas opciones bien filtradas, no veinte pestañas».

## Mapa de oportunidades

### O1. No sé si he visto todo lo que hay

**Problema:** la oferta de diseño está repartida entre las webs de muchas marcas. Julia repite la misma búsqueda en cada una, nada de lo que hace en una le sirve en la siguiente, y nunca sabe cuándo dejar de buscar.

**Evidencia:** [PS-01.01](Problem%20Statment/PS-01.01.md) y [PS-01.02](Problem%20Statment/PS-01.02.md); cita de la protopersona sobre las veinte pestañas. Connox ya junta 40.000 productos, pero en inglés, y ningún competidor guarda la búsqueda para retomarla otro día (no visto).

**Soluciones:**
1. **Catálogo multimarca con una sola búsqueda.** Un buscador sobre piezas de muchas marcas de gama media-alta, que diga cuántas piezas y marcas está viendo («38 sofás de 14 marcas») para dar la sensación de haberlo visto todo. ([US-01.01](User%20stories/US-01.01.md))
2. **Lista de candidatas sin registro.** Guardar piezas y búsquedas con un clic, sin crear cuenta, y encontrarlas al volver otro día. Sustituye las notas y capturas.
3. **Buscar por estancia.** Empezar por «Amueblo un salón-comedor» y ver los resultados agrupados por tipo de pieza (sofá, mesa, sillas, lámpara, estantería) en una sola sesión.

### O2. No puedo descartar con los mismos criterios

**Problema:** cada marca filtra y nombra las cosas a su manera. Unas no dejan filtrar por medidas, otras esconden el precio o lo dan sin envío, y los estilos se llaman distinto en cada web. Julia tiene que abrir ficha por ficha y teme enamorarse de algo que no cabe.

**Evidencia:** [PS-01.03](Problem%20Statment/PS-01.03.md). Según el análisis de competidores, ni Connox ni Nordicnest filtran por medidas ni por estilo, y ninguno muestra las medidas en la tarjeta del resultado. Es el hueco más claro del JTBD-01.

**Soluciones:**
1. **Filtro «¿Cabe en mi hueco?».** Julia escribe el ancho y el fondo máximos de su hueco y solo ve las piezas que caben, con medidas normalizadas en centímetros para todas las marcas. ([US-01.03](User%20stories/US-01.03.md))
2. **Tarjeta con precio final y medidas.** Cada resultado muestra marca, precio con envío a España y medidas, para descartar sin abrir la ficha. ([US-01.04](User%20stories/US-01.04.md), [US-01.05](User%20stories/US-01.05.md))
3. **Estilos con nombre común.** NORDHJEM etiqueta todas las piezas con un vocabulario propio de estilos (nórdico, mid-century, minimal…) y un filtro visual con fotos de ejemplo. ([US-01.02](User%20stories/US-01.02.md))

### O3. Solo veo las marcas que ya conozco

**Problema:** Julia busca siempre en las mismas tres o cuatro webs (HAY, Muuto, &Tradition). Descubre otras marcas por casualidad y, cuando lo hace, no sabe si son del mismo nivel.

**Evidencia:** [PS-01.04](Problem%20Statment/PS-01.04.md). Pamono es el único que ayuda a descubrir, pero a precios de coleccionista; los demás recomiendan por popularidad.

**Soluciones:**
1. **«Si te gusta HAY, mira también…».** Junto a los resultados, marcas de nivel y estilo parecidos a las que ya busca.
2. **Buscar por foto de Instagram o Pinterest.** Sube la captura de una pieza que vio en redes y NORDHJEM le dice qué es y le enseña otras parecidas.
3. **Ficha breve de cada marca.** Origen, años, rango de precio y por qué está en NORDHJEM, para que una marca nueva le dé confianza (enlaza con el JTBD-02).

## Evaluación de soluciones

**Criterios:** Viabilidad (1 = meses de trabajo, 5 = días o semanas) · Impacto (1 = apenas mueve el resultado, 5 = lo mueve mucho) · Encaje (1 = a Julia le da igual, 5 = es justo lo que pide).

| Solución | Viabilidad | Impacto | Encaje | Total | Por qué |
| --- | :-: | :-: | :-: | :-: | --- |
| 2.1 Filtro «¿Cabe en mi hueco?» | 3 | 5 | 5 | **13** | Ataca el límite duro de Julia (las medidas) y nadie lo tiene. Exige normalizar medidas de cada marca |
| 2.2 Tarjeta con precio final y medidas | 4 | 4 | 5 | **13** | Patrón conocido y barato; casi imprescindible para que 2.1 funcione |
| 1.2 Lista de candidatas sin registro | 4 | 3 | 4 | 11 | Fácil (guardado local) y quita las capturas, pero no reduce la búsqueda |
| 1.3 Buscar por estancia | 3 | 4 | 4 | 11 | Encaja con cómo amuebla Julia, pero depende de tener el catálogo |
| 1.1 Catálogo multimarca | 2 | 4 | 4 | 10 | Base del producto, pero exige acuerdos con marcas y Connox ya lo hace |
| 2.3 Estilos con nombre común | 3 | 3 | 4 | 10 | Etiquetar estilos es subjetivo y costoso de mantener |
| 3.1 Marcas parecidas | 4 | 3 | 3 | 10 | Barato, pero ayuda más a descubrir que a decidir rápido |
| 3.3 Ficha breve de marca | 4 | 2 | 3 | 9 | Más útil para el JTBD-02 que para este resultado |
| 3.2 Buscar por foto | 1 | 3 | 4 | 8 | Atractivo, pero es reconocimiento de imagen: meses de trabajo |

## POC seleccionado

**Oportunidad:** O2. No puedo descartar con los mismos criterios
**Solución:** 2.1 Filtro «¿Cabe en mi hueco?», con las medidas visibles en la tarjeta del resultado (2.2) para poder comprobarlo.

**Hipótesis:**
Si Julia puede escribir las medidas de su hueco y ver solo los muebles de diseño que caben, con medidas y precio final en cada resultado, entonces llegará a una lista corta de 3 sofás que caben en menos de 10 minutos (frente a más de 25 buscando en Connox y webs de marca) y sin elegir ninguno que no quepa, porque dejará de abrir ficha por ficha para comprobar medidas.

**Experimento:**
- **Tipo:** prototipo navegable + test de usabilidad comparativo. NORDHJEM no tiene tráfico, así que un A/B no es posible todavía.
- **Participantes:** 6–8 personas que se hayan mudado o redecorado en el último año y hayan comprado online una pieza de diseño de más de 500 € (el mismo perfil del plan de validación de la protopersona).
- **Tarea:** «Tu salón tiene un hueco de 230 × 95 cm y un presupuesto de 3.000 € para el sofá. Elige tres que te gusten». La mitad empieza en Connox y webs de marca y luego en el prototipo; la otra mitad al revés.
- **Prototipo:** listado de unos 40 sofás reales de 10–12 marcas, con medidas reales normalizadas, hecho en Figma.
- **Duración:** una semana para el prototipo y una para las sesiones (45 minutos cada una).
- **Criterios de éxito:**
  - Al menos 5 de cada 6 participantes terminan la tarea en el prototipo en menos de 10 minutos.
  - Ningún sofá elegido en el prototipo se sale del hueco; en las webs actuales, contar cuántos sí.
  - Al menos 4 de cada 6 dicen, sin preguntarles, que el filtro les ahorra trabajo o que lo usarían.

**Puntuación:** Viabilidad 3 · Impacto 5 · Encaje 5 · **Total 13**

**Por qué este POC:**
- Es el hueco más claro frente a la competencia: ni Connox ni Nordicnest filtran por medidas ni las muestran en el resultado.
- Ataca el error más caro de Julia: un sofá que no cabe es una devolución pesada y cara.
- Se puede probar con un prototipo y 40 productos, sin catálogo real ni acuerdos con marcas.

**Alternativa:** 1.2 Lista de candidatas sin registro. Si el filtro de medidas no convence, es la forma más barata de atacar las capturas y las notas a mano.

**No recomendado como POC:** 3.2 Buscar por foto. Es atractivo, pero cuesta meses y no acerca a la lista corta.

## Siguientes pasos

1. **Preparar el experimento:** elegir 40 sofás reales de 10–12 marcas, normalizar sus medidas y diseñar en Figma el listado con el filtro y las tarjetas (puede salir de los tickets de [US-01.03](User%20stories/US-01.03.md) y [US-01.05](User%20stories/US-01.05.md)).
2. **Reclutar y hacer las sesiones:** 6–8 participantes, 45 minutos cada una, grabando tiempo, elecciones y comentarios.
3. **Medir:** tiempo hasta la lista de 3, sofás elegidos que no caben y frases espontáneas sobre el filtro.
4. **Decidir:** si se cumplen los criterios, pasar el filtro y las tarjetas a diseño final. Si no, probar la alternativa 1.2 y revisar si el dolor real era otro.
