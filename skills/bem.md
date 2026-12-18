# Skill: metodología BEM

## Formato
- Bloque: `.card`
- Elemento: `.card__title`
- Modificador: `.card--featured`

## Reglas
- Un solo nivel de elemento: `.card__title`, nunca `.card__body__title`.
- Los modificadores se añaden a la clase base: `class="card card--featured"`.
- Nada de selectores por etiqueta anidados (`.card div p`).
- Especificidad baja: un solo selector de clase siempre que sea posible.
- Prohibido `!important`.

## Ejemplo
<article class="card card--featured">
  <h3 class="card__title">Título</h3>
  <p class="card__text">Texto</p>
</article>