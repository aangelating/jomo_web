# Skill: animación de imágenes con scroll

- Cada imagen que se mueve lleva `data-vuelo="nombre"` y su hueco de destino `data-destino="nombre"`.
- Se anima con `transform: translate() scale()`, nunca con `top` ni `left`.
- Se alinea por el centro y se escala con `Math.min` para no recortar.
- Se recalcula en `load`, `resize` y al cargar las fuentes.
- Con `prefers-reduced-motion`, la imagen aparece ya colocada.
- Al llegar, la imagen recibe `pointer-events: none` para no tapar el enlace.