# PROMPT: construir la home de JOMO (PEC 06, proyecto con IA)

## Quién soy y cómo quiero que trabajes
Soy estudiante de Diseño web (vengo de Bellas Artes y animación 2D, sin experiencia previa en programación). Tengo que entregar la PEC 06 el 22 de diciembre de 2026. No se acepta una entrega generada por IA sin revisión y adaptación, así que necesito entender cada parte del código.

Reglas de trabajo, siempre:
1. NO modifiques mis archivos directamente. Entrégame el código escrito en el chat, archivo por archivo, con el nombre de cada archivo.
2. Entrégame los archivos ENTEROS, listos para copiar y pegar. Nada de trozos ni de "añade esto aquí".
3. Explica brevemente, en lenguaje sencillo, qué hace cada parte.
4. Si algo del diseño no lo sabes, pregúntame o márcalo como suposición. No inventes medidas ni textos sin avisar.
5. Al final de cada sesión, dame un resumen de 5 líneas (qué se ha hecho y qué queda) para pasárselo a la siguiente IA.
6. Si te adjunto archivos, parte de ellos. No empieces de cero.

## El proyecto
JOMO (Joy of Missing Out): blog personal minimalista de recomendaciones (películas y series, libros, lugares y actividades) para desconectar de las redes sociales.

Páginas: Home (index.html), Ver (ver.html), Leer (libros.html), Explorar (lugares.html, con mapa en imagen y chinchetas), JOMO/sobre el blog (jomo.html) y fichas individuales.
Diseño en Figma: https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1
El frame de referencia de esta tarea es "HOME - a" (1440 px de ancho).

## Reglas técnicas obligatorias
- HTML semántico y correcto, lang="es", un solo h1 por página, alt en las imágenes.
- CSS plano (sin Sass). Se usa una hoja compartida, css/index.css, y un JS compartido, js/index.js. No crees archivos nuevos salvo que te lo pida.
- Metodología BEM para todas las clases.
- Custom properties en :root para colores, fuentes, tamaños y espacios.
- Sin !important y con especificidad baja (un solo selector de clase siempre que se pueda).
- Unidades relativas (rem, em, %, vw). px SOLO dentro de media queries.
- Mobile first. Punto de ruptura principal: 768px. Márgenes de página: 1rem en móvil y 4rem en escritorio (equivalen a las medidas del Figma, pero se expresan en rem).
- Nombres de archivos sin espacios, mayúsculas, tildes ni números (excepto README.md, PLAN.md y AGENTS.md).
- Imágenes en la carpeta media/. Cada imagen va dentro de un <picture>.
- Open Graph y favicon en el head.
- Accesibilidad básica: foco visible, aria-expanded en el menú, prefers-reduced-motion respetado.

## Diseño real (leído del Figma, NO uses otra paleta)
Colores:
- --azul-marca #4A88C4 (logo, titulares, navegación activa)
- --azul-claro #70B8FC (textos secundarios, acentos, enlaces inactivos)
- --marfil #FBF7EF (fondo de la página, cabecera y pie)
- --blanco #FFFFFF (fondo del hero)
- --azul-oscuro #244F78 (texto y controles)
- --negro-puntual #141414 (solo las comas del manifiesto)

Tipografías (Google Fonts):
- Instrument Serif Regular: marca y titulares (--font-display)
- Instrument Sans 400/600/700: texto, menú y etiquetas (--font-body)
- Inter 300/400: pie, metadatos y newsletter (--font-meta)

## Estructura de la home (frame "HOME - a")
1. Cabecera (112 px): logo JOMO en Instrument Serif 64 px azul marca a la izquierda. Menú a la derecha: Home (Bold, azul marca, página activa), Ver, Leer, Explorar, JOMO (Regular, azul claro), 16 px, separación de 55 px. En móvil, menú plegable con botón "Menú" y cierre con Escape.
2. Hero (fondo blanco, 1440x1024): "JOMO" en 130 px azul marca (es el h1); debajo, "Joy of Missing Out, desconectar para conectar" en Instrument Sans 20 px azul claro, interlineado 184% y espaciado de letras 12%; dos fotos superpuestas (home_first.png y home_second.png) en la parte inferior. En escritorio la composición usa porcentajes del lienzo de 1440x1024.
3. Manifiesto (4 versos centrados): mezcla de palabras en Instrument Serif 70 px azul marca y frases en Instrument Sans 40 px azul claro, interlineado 110%, tracking -3,2 px:
   - "Desconectar" (serif) "para" (sans) "conectar." (serif)
   - "Recordar que el" (sans) "tiempo" (serif) "es nuestro:" (sans)
   - "Para ver una" (sans) "peli" (serif) [imagen film_home.png] "," "para" (sans) "leer" (serif) "sin prisa" (sans) [imagen book_home.png] ","
   - "para perdernos y" (sans) "explorar" (serif) [imagen compass_home.png] "con uno mismo o en compañía." (sans)
4. Apartados: tres columnas (películas y series, leer, explorar). Cada una es UN enlace con imagen (284x294) y el título debajo en Instrument Serif 40 px azul marca, centrado. Enlazan a ver.html, libros.html y lugares.html. Encima de los apartados hay un espacio vacío de unos 534 px: es el recorrido de la animación.
5. Newsletter: etiqueta "NEWSLETTER" (Instrument Sans Bold 16 px azul marca), campo de correo (borde 1 px azul claro, 184x23) y botón "send" (fondo azul claro, texto blanco, Inter 16 px, 67x23).
6. Footer (franja marfil de 154 px): a la izquierda "JOMO" en Instrument Serif 100 px azul marca; en el centro un texto largo en Inter Light 16 px azul claro (612 px de ancho) que se desplaza SOLO de arriba abajo en bucle infinito dentro de una ventana de 154 px; a la derecha, "jomo@conectamos.es" y "Figma" con flecha de enlace, en Inter 12 px azul marca.

## Interacciones que deben funcionar
1. ANIMACIÓN AL HACER SCROLL: las tres imágenes pequeñas del manifiesto (después de "peli", de "sin prisa" y de "explorar") se mueven con el scroll y se colocan sobre las tres imágenes de los apartados de abajo. Se alinean por el centro, escalan hasta el tamaño del hueco sin recortarse y, al llegar, dejan pasar el clic al enlace de debajo. Implementación: atributos data-vuelo (imagen) y data-destino (hueco), cálculo del progreso con el scroll en JavaScript y transform translate + scale. Con prefers-reduced-motion, las imágenes aparecen directamente colocadas.
2. MANCHA DIFUMINADA AL PASAR EL RATÓN: aparece una mancha azul difuminada por detrás de las imágenes de la home. Debe quedar detrás, no tapar el enlace y no recortarse cuando la imagen se mueve. Con prefers-reduced-motion, la transición se desactiva.
3. FOOTER EN BUCLE: el texto se duplica con JavaScript para que el bucle no tenga saltos; la copia lleva aria-hidden. Se pausa al pasar el ratón.
4. MENÚ MÓVIL: botón que abre y cierra el menú, aria-expanded sincronizado y Escape para cerrar.
5. NEWSLETTER: validación del correo con mensaje; todavía no hay servidor, así que el mensaje debe decir que es una demostración.

## Qué quiero que entregues
1. index.html completo
2. css/index.css completo, con :root al principio y todo comentado por secciones
3. js/index.js completo, comentado
4. Una lista corta de lo que debo revisar yo contra el Figma
5. Mensajes de commit sugeridos (prefijos feat:, fix:, style:, docs:, chore:)
6. El resumen de 5 líneas para la siguiente IA

## Antes de empezar
Léete este prompt entero. Si te falta algo (imágenes, medidas, textos), pregúntame lo mínimo imprescindible antes de escribir código.