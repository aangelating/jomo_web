# Skill: metodología BEM

## Formato

- Bloque: `.ficha`
- Elemento: `.ficha__picture`
- Modificador: `.ficha--viaje`

Los nombres del proyecto están en español. Los bloques pueden llevar guion: `ver-cards`, `ver-cards__titulo`.

## Reglas

- Un solo nivel de elemento: `.jomo__formulario`, nunca `.jomo__formulario__texto`.
- Los modificadores se añaden a la clase base: `class="ficha ficha--viaje"`.
- Nada de selectores por etiqueta anidados (`.ficha div p`).
- Especificidad baja: un solo selector de clase siempre que sea posible.
- Prohibido `!important`. En el CSS actual hay 0.

## Ejemplos reales del proyecto

- `nav__link` y `nav__link--activo`.
- `footer__marca`.
- `ficha ficha--viaje` y `ficha__picture--bilbao`.
- `ver-cards__contenido`, `ver-cards__titulo` y `ver-cards__subtitulo`.

## Ejemplo

    <section class="ficha ficha--viaje">
      <picture class="ficha__picture ficha__picture--bilbao">...</picture>
      <h2 class="ficha__titulo">Bilbao</h2>
      <p class="ficha__texto">Texto</p>
    </section>

## Clases que añade JavaScript

Algunas clases no aparecen en el HTML porque las añade `js/index.js` o `js/jomo.js`, por ejemplo `nav--abierto`, `footer__pista--bucle`, `manifiesto__picture--aterrizada` o `ver-cards__card--seleccionada`. No son código sobrante.

## Clases conservadas

La auditoría del 20 de diciembre de 2026 indicó 6 clases sin uso. La comprobación del 21 de diciembre de 2026 encontró 4:

- `lugares__chincheta`
- `lugares__chincheta--espana`
- `lugares__chincheta--japon`
- `lugares__chincheta--reinounido`

Se conservan intencionadamente por si se necesitan en el futuro. No hay que borrarlas.

Dentro de esas mismas reglas CSS sí se usan `chincheta_espana`, `chincheta_japon` y `chincheta_reinounido` en los mapas de Explorar.

## Comprobación

Antes de dar una clase por sobrante, comprobar con `grep` que no aparece en ningún HTML ni en ningún JavaScript. Algunas clases las añade JavaScript y no están visibles en el HTML.