# Skill: custom properties y unidades CSS

## Variables obligatorias

Las variables de diseño se definen en el bloque `:root` del archivo compartido `css/index.css`.

La paleta y las tipografías oficiales del proyecto son las siguientes:

### Colores

- `--azul-marca: #4A88C4;`
- `--azul-claro: #70B8FC;`
- `--marfil: #FBF7EF;`
- `--blanco: #FFFFFF;`
- `--azul-oscuro: #244F78;`
- `--negro-puntual: #141414;`

### Tipografías

- `--font-display: "Instrument Serif", Georgia, serif;`
- `--font-body: "Instrument Sans", system-ui, sans-serif;`
- `--font-meta: "Inter", system-ui, sans-serif;`

### Tamaños de texto

Los tamaños se definen mediante custom properties. Se pueden usar valores fijos en `rem` o valores fluidos con `clamp()`.

Ejemplos del proyecto:

- `--texto-portada`
- `--texto-subtitulo`
- `--texto-marca-cabecera`
- `--texto-marca-pie`
- `--texto-serif`
- `--texto-sans`
- `--texto-signo`
- `--texto-categoria`
- `--texto-base`
- `--texto-pequeno`

### Espaciado

Los espacios se definen también como custom properties:

- `--espacio-1: 0.25rem;`
- `--espacio-2: 0.5rem;`
- `--espacio-3: 1rem;`
- `--espacio-4: 1.5rem;`
- `--espacio-5: 2rem;`
- `--espacio-6: 4rem;`

### Layout

- `--margen-pagina: 1rem;`
- `--ancho-max: 90rem;`

El margen de página cambia a `4rem` a partir del breakpoint de `768px`.

### Variable creada desde JavaScript

- `--escala` no está en `:root`: la define `js/index.js` a propósito para las animaciones. No es un error.

## Reglas

- Definir los colores, tipografías, tamaños, espaciados y medidas reutilizables como custom properties en `:root`.
- No inventar colores ni fuentes: utilizar la paleta y las tipografías oficiales del Figma.
- Evitar escribir colores y tipografías directamente en los selectores cuando exista una variable adecuada.
- Usar unidades relativas como `rem`, `em`, `%` y `vw`.
- Usar `px` únicamente dentro de media queries.
- Para tamaños de texto fluidos, usar `clamp()` cuando sea necesario.
- Mantener las variables claras, reutilizables y fáciles de revisar.
- Si una nueva página necesita una variable que todavía no existe, proponerla y explicar su función antes de añadirla.
- No usar `!important`. En el CSS actual hay 0.

## Excepciones conocidas (pendientes de revisar)

La auditoría del 20 de diciembre de 2026 detectó en `css/index.css`:

- 6 colores escritos fuera de `:root` (máscaras y sombras azules, un `#70B8FC` repetido y un blanco con transparencia). Se pueden pasar a variables nuevas.
- 3 medidas de `1px` en bordes fuera de las media queries. Se pueden pasar a `0.0625rem`.

Mientras no se corrijan, son excepciones: las reglas de arriba siguen siendo el objetivo del proyecto.