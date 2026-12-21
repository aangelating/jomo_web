# CSS: variables y propiedades personalizadas

## Objetivo

Mantener los valores reutilizables del proyecto en un único lugar para facilitar su mantenimiento y evitar repeticiones innecesarias.

## Ubicación de las variables

Las custom properties se declaran en `:root` dentro de `css/index.css`.

Se utilizan para:

- Colores.
- Tipografías.
- Tamaños de texto.
- Espaciados.
- Otros valores compartidos cuando resulta útil.

## Uso de colores

Los colores del proyecto deben utilizar variables CSS siempre que correspondan a valores reutilizables.

Paleta principal:

| Variable | Color | Uso |
|---|---|---|
| `--azul-marca` | `#4A88C4` | Marca y elementos principales |
| `--azul-claro` | `#70B8FC` | Acentos y elementos secundarios |
| `--marfil` | `#FBF7EF` | Fondo principal |
| `--blanco` | `#FFFFFF` | Fondos y elementos claros |
| `--azul-oscuro` | `#244F78` | Texto y controles |
| `--negro-puntual` | `#141414` | Uso puntual en las comas del manifiesto |

No introducir colores nuevos sin comprobar antes si existe una variable que pueda reutilizarse.

## Tipografías

El proyecto utiliza:

- Instrument Serif.
- Instrument Sans.
- Inter.

Las tipografías deben utilizar las variables definidas en `:root`:

- `--font-display`.
- `--font-body`.
- `--font-meta`.

## Unidades

- Utilizar `rem` para tamaños de texto, espacios y dimensiones.
- Utilizar unidades relativas cuando sea posible.
- Los valores en `px` se reservan para las media queries, según las reglas del proyecto.
- No utilizar `!important`.

## Excepciones y comprobaciones

La comprobación del 21 de diciembre de 2026 confirmó:

- 0 `!important`.
- 0 valores `px` fuera de media queries.
- 0 colores hex fuera de `:root`/media queries.

Variables añadidas en ajustes posteriores:

- `--tracking-serif: -0.0157em`.
- `--tracking-sans: -0.03em`.
- `--interlineado-manifiesto: 1.1`.
- `--arriba-titulo`.
- `--tamano-titulo`.

`--escala` es una excepción intencionada: se establece dinámicamente desde `js/index.js` para controlar la animación del manifiesto.

## Buenas prácticas

- No duplicar variables con el mismo valor sin una razón clara.
- Utilizar nombres descriptivos.
- No crear variables para valores que solo se utilizan una vez si no aportan claridad.
- Comprobar que todas las variables utilizadas están definidas o se establecen intencionadamente desde JavaScript.
- `--escala` es una excepción intencionada: se establece dinámicamente desde `js/index.js` para controlar la animación del manifiesto.