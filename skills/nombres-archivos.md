# Skill: nombres de archivos

## Reglas

- Todo en minúsculas, sin espacios, sin tildes, sin ñ y sin números.
- En HTML, imágenes y carpetas, separar las palabras con guion bajo: `peliculas_card.html`, `leer_cards_info/`, `reino_unido.html`.
- En los archivos Markdown de `skills/` y `prompts/`, separar con guion: `rutas-relativas.md`, `prompt-home.md`.
- Excepciones: `README.md`, `PLAN.md` y `AGENTS.md`, que van en mayúsculas.
- Las imágenes siguen la misma regla: nada de `img1.jpg`; mejor `portada_libro_a.jpg`.
- Los números se escriben con letras: `treinta_nueve.html`.
- Las imágenes van en la carpeta `media/`.
- Sin ñ ni tildes en carpetas: `espana`, no `españa`.

## Si se renombra un archivo

Hay que actualizar todos los enlaces que lo mencionan: menú de todas las páginas, otras fichas, el README y el PLAN. Por eso conviene evitar renombrar archivos cuando el proyecto ya está terminado.

## Comprobación

Para encontrar nombres que no cumplen la regla, desde la raíz del proyecto:

`find . -not -path "./.git/*" | grep -E '[A-ZÁÉÍÓÚÑáéíóúñ ]|[0-9]' | grep -v -E 'README.md|PLAN.md|AGENTS.md|\.DS_Store'`

Si no devuelve nada, todos los nombres cumplen.