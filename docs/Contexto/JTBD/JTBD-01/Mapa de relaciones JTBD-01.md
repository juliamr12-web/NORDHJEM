# Mapa de relaciones entre entidades · JTBD-01

Cómo se relacionan las 10 entidades de [Entidades JTBD-01](Entidades%20JTBD-01.md). La **Pieza** es el centro del catálogo; el **Visitante** es el centro de lo que Julia hace (buscar y guardar).

## Diagrama

```mermaid
erDiagram
    MARCA ||--o{ PIEZA : "fabrica o vende (1:N)"
    TIPO_DE_PIEZA ||--o{ PIEZA : "clasifica (1:N)"
    PIEZA }o--|{ ESTILO : "se etiqueta con (N:M)"
    MARCA }o--o{ ESTILO : "estilo principal (N:M)"
    MARCA ||--o{ MARCA_PARECIDA : "marca buscada (1:N)"
    MARCA ||--o{ MARCA_PARECIDA : "marca sugerida (1:N)"
    ESTANCIA }|--|{ TIPO_DE_PIEZA : "incluye (N:M)"

    VISITANTE ||--|{ LISTA_DE_CANDIDATAS : "tiene (1:N)"
    VISITANTE ||--o{ BUSQUEDA : "hace (1:N)"
    LISTA_DE_CANDIDATAS ||--o{ CANDIDATA : "contiene (1:N)"
    PIEZA ||--o{ CANDIDATA : "se guarda como (1:N)"
    BUSQUEDA |o--o{ CANDIDATA : "origina (1:N)"

    BUSQUEDA }o--o| TIPO_DE_PIEZA : "filtra por (N:1)"
    BUSQUEDA }o--o| ESTANCIA : "empieza por (N:1)"
    BUSQUEDA }o--o{ ESTILO : "filtra por estilo (N:M)"
    BUSQUEDA }o--o{ MARCA : "filtra por marca (N:M)"
    BUSQUEDA }o--o{ PIEZA : "devuelve, calculada (N:M)"
```

> [!info] Cómo leer las líneas
> `||` exactamente uno · `|o` cero o uno · `}|` uno o más · `}o` cero o más. Por ejemplo, `MARCA ||--o{ PIEZA` se lee «una marca tiene cero o más piezas, y cada pieza es de una sola marca». Cada línea lleva además su cardinalidad entre paréntesis: 1:1, 1:N, N:1 o N:M.

## Relaciones

| Desde | Relación | Hacia | Cardinalidad | Para qué sirve |
| --- | --- | --- | :-: | --- |
| Marca | fabrica o vende | Pieza | 1 : N | Contar «38 sofás de 14 marcas» (S1-01-01) y enlazar la ficha de marca (S1-03-03) |
| Tipo de pieza | clasifica | Pieza | 1 : N | Buscar «sofá» y agrupar resultados por tipo (S1-01-01, S1-01-03) |
| Pieza | se etiqueta con | Estilo | N : M | Filtrar por estilo común en todas las marcas (S1-02-03) |
| Marca | tiene como estilo principal | Estilo | N : M | Encontrar marcas de estilo parecido (S1-03-01) |
| Marca | se parece a (vía Marca parecida) | Marca | N : M | Bloque «Si te gusta HAY, mira también…» (S1-03-01) |
| Estancia | incluye | Tipo de pieza | N : M | «Amueblo un salón-comedor» con un bloque por tipo de pieza (S1-01-03) |
| Visitante | tiene | Lista de candidatas | 1 : N | Guardar sin registrarse en varias listas con nombre (Salón, Dormitorio…) (S1-01-02) |
| Visitante | hace | Búsqueda | 1 : N | Retomar búsquedas otro día y medir la primera sesión |
| Lista de candidatas | contiene | Candidata | 1 : N | La lista corta que Julia lleva a su pareja; en la vista «Todas» cada candidata lleva la etiqueta de su lista |
| Pieza | se guarda como | Candidata | 1 : N | Ver foto, marca, precio y medidas de lo guardado |
| Búsqueda | origina | Candidata | 1 : N (opcional) | Saber si la pieza se guardó desde el filtro «¿Cabe en mi hueco?» (POC) |
| Búsqueda | filtra por | Tipo de pieza, Estancia, Estilo, Marca | N : 1 / N : M | Aplicar los mismos criterios a todas las marcas (PS-01.03) |
| Búsqueda | devuelve (se calcula, no se guarda) | Pieza | N : M | Mostrar resultados y contadores («12 sofás caben en tu hueco») |

## Relaciones de cada entidad

Cada entidad con todas las demás con las que se relaciona. La cardinalidad se lee desde la entidad del título: «Pieza → Marca N:1» quiere decir «muchas piezas son de una marca».

### Pieza
- **Marca · N:1**: cada pieza es de una sola marca; una marca tiene muchas piezas.
- **Tipo de pieza · N:1**: cada pieza es de un solo tipo (sofá, mesa…).
- **Estilo · N:M**: una pieza tiene uno o más estilos y un estilo etiqueta muchas piezas.
- **Candidata · 1:N**: la misma pieza puede estar guardada como candidata en muchas listas.
- **Búsqueda · N:M (calculada)**: una pieza aparece en muchas búsquedas y una búsqueda devuelve muchas piezas.

### Marca
- **Pieza · 1:N**: una marca tiene muchas piezas.
- **Estilo · N:M**: una marca tiene uno o varios estilos principales, compartidos con otras marcas.
- **Marca parecida · 1:N (dos veces)**: una marca aparece en muchas filas como marca buscada y en muchas como marca sugerida.
- **Marca (a sí misma) · N:M**: a través de Marca parecida, cada marca se parece a varias y varias se parecen a ella.
- **Búsqueda · N:M**: una búsqueda puede filtrar por varias marcas y una marca se filtra en muchas búsquedas.

### Marca parecida
- **Marca (buscada) · N:1**: cada fila apunta a una marca de partida (p. ej. HAY).
- **Marca (sugerida) · N:1**: y a una marca que se sugiere.

### Tipo de pieza
- **Pieza · 1:N**: un tipo agrupa muchas piezas.
- **Estancia · N:M**: un tipo de pieza está en varias estancias (la lámpara en el salón y en el dormitorio) y una estancia incluye varios tipos.
- **Búsqueda · 1:N**: un tipo de pieza se filtra en muchas búsquedas; cada búsqueda filtra como mucho por uno.

### Estancia
- **Tipo de pieza · N:M**: una estancia incluye varios tipos de pieza y un tipo está en varias estancias.
- **Búsqueda · 1:N**: muchas búsquedas empiezan por la misma estancia; cada búsqueda, como mucho por una.

### Estilo
- **Pieza · N:M**: un estilo etiqueta muchas piezas y una pieza puede tener varios estilos.
- **Marca · N:M**: un estilo describe varias marcas y una marca puede tener varios.
- **Búsqueda · N:M**: una búsqueda puede filtrar por varios estilos.

### Visitante
- **Lista de candidatas · 1:N**: un visitante puede tener varias listas con nombre; cada lista es de un solo visitante.
- **Búsqueda · 1:N**: un visitante hace muchas búsquedas.

### Búsqueda
- **Visitante · N:1**: cada búsqueda es de un solo visitante.
- **Tipo de pieza · N:1 (opcional)**: filtra por un tipo de pieza o por ninguno.
- **Estancia · N:1 (opcional)**: empieza por una estancia o por ninguna.
- **Estilo · N:M**: filtra por cero o más estilos.
- **Marca · N:M**: filtra por cero o más marcas.
- **Pieza · N:M (calculada)**: devuelve muchas piezas.
- **Candidata · 1:N**: desde una búsqueda se pueden guardar muchas candidatas.

### Lista de candidatas
- **Visitante · N:1**: pertenece a un solo visitante, que puede tener otras listas.
- **Candidata · 1:N**: contiene muchas candidatas.

### Candidata
- **Lista de candidatas · N:1**: cada candidata está en una sola lista, cuyo nombre se muestra como etiqueta.
- **Pieza · N:1**: cada candidata es una sola pieza.
- **Búsqueda · N:1 (opcional)**: viene de una búsqueda o de ninguna (si se guardó desde la ficha).

## Matriz de cardinalidades

Se lee de la fila a la columna: la celda Pieza / Marca = N:1 significa «muchas piezas, una marca». Las celdas con «—» son entidades sin relación directa.

| | Pieza | Marca | Marca parecida | Tipo de pieza | Estancia | Estilo | Visitante | Búsqueda | Lista de candidatas | Candidata |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Pieza** | — | N:1 | — | N:1 | — | N:M | — | N:M* | — | 1:N |
| **Marca** | 1:N | N:M** | 1:N | — | — | N:M | — | N:M | — | — |
| **Marca parecida** | — | N:1 | — | — | — | — | — | — | — | — |
| **Tipo de pieza** | 1:N | — | — | — | N:M | — | — | 1:N | — | — |
| **Estancia** | — | — | — | N:M | — | — | — | 1:N | — | — |
| **Estilo** | N:M | N:M | — | — | — | — | — | N:M | — | — |
| **Visitante** | — | — | — | — | — | — | — | 1:N | 1:N | — |
| **Búsqueda** | N:M* | N:M | — | N:1 | N:1 | N:M | N:1 | — | — | 1:N |
| **Lista de candidatas** | — | — | — | — | — | — | N:1 | — | — | 1:N |
| **Candidata** | N:1 | — | — | — | — | — | — | N:1 | N:1 | — |

\* Calculada: la búsqueda devuelve piezas, pero no se guarda como tabla.
\** Marca consigo misma, a través de Marca parecida.

## El recorrido del POC

```mermaid
flowchart LR
    V[Visitante] -->|hace| B["Búsqueda<br/>sofá · 230 × 95 cm · ≤ 3.000 €"]
    B -->|devuelve| P["Piezas que caben<br/>ancho ≤ 230 · fondo ≤ 95"]
    M[Marca] --- P
    P -->|Guardar| C[Candidata]
    C --> L[Lista de candidatas]
    V --- L
```

Julia hace una búsqueda con las medidas de su hueco, ve solo las piezas que caben (con su marca y su precio final) y guarda las que le gustan. Cada candidata recuerda de qué búsqueda vino, así que se puede medir el resultado del OST: guardar al menos 2 candidatas en la primera sesión.
