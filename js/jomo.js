/* ========================================
   LIBRETA INTERACTIVA - JOMO
======================================== */

const libreta = document.querySelector(".jomo__libreta-boton");

if (libreta) {
  const paginas = libreta.querySelectorAll(".jomo__pagina");

  let paginaActual = 0;
  let cambiando = false;

  libreta.addEventListener("click", () => {

    if (cambiando) return;

    cambiando = true;

    const paginaAnterior = paginas[paginaActual];

    // Comprobar si sale la cubierta
    const esPortada = paginaAnterior.classList.contains(
      "jomo__pagina--portada"
    );

    // Iniciar la animación de salida
    if (esPortada) {
      paginaAnterior.classList.add("jomo__pagina--salida");
    } else {
      paginaAnterior.classList.add("jomo__pagina--oculta");
    }

    // Duración de la animación
    const duracion = esPortada ? 1000 : 250;

    setTimeout(() => {

      // Ocultar la imagen anterior
      paginaAnterior.hidden = true;

      paginaAnterior.classList.remove(
        "jomo__pagina--salida",
        "jomo__pagina--oculta"
      );

      // Pasar a la siguiente imagen
      paginaActual = (paginaActual + 1) % paginas.length;

      const paginaNueva = paginas[paginaActual];

      // Mostrar la nueva imagen
      paginaNueva.hidden = false;
      paginaNueva.classList.add("jomo__pagina--oculta");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {

          paginaNueva.classList.remove("jomo__pagina--oculta");
          cambiando = false;

        });
      });

    }, duracion);

  });
}