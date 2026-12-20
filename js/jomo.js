/* ========================================
   LIBRETA INTERACTIVA - JOMO
======================================== */

const libreta = document.querySelector(".jomo__libreta-boton");

if (libreta) {
  const paginas = libreta.querySelectorAll(".jomo__pagina");

  // Preferencia de la persona: menos movimiento.
  const reducirMovimientoLibreta = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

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

    // Duración de la animación.
    // Si la persona pide menos movimiento, no hay espera.
    let duracion = esPortada ? 1000 : 250;

    if (reducirMovimientoLibreta.matches) {
      duracion = 0;
    }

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