/* ========================================
   BIBLIOTECA: SCROLL INFINITO
======================================== */

const biblioteca = document.querySelector(".leer__biblioteca");
const listaLibros = document.querySelector(".leer__lista");

if (biblioteca && listaLibros) {

  // Velocidad del desplazamiento.
  const velocidad = 35;

  // Preferencia de la persona: menos movimiento.
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Control del movimiento.
  let movimientoActivo = true;

  // Control del tiempo de animación.
  let tiempoAnterior = 0;

  // Anchura de la colección original.
  let anchoOriginal = 0;


  /* ========================================
     DUPLICAR LAS PORTADAS
  ======================================== */

  // Guardamos los libros originales.
  const librosOriginales = Array.from(listaLibros.children);

  // Creamos una copia de cada libro.
  librosOriginales.forEach((libro) => {

    const copia = libro.cloneNode(true);

    // Las copias no se anuncian a lectores de pantalla.
    copia.setAttribute("aria-hidden", "true");

    // Evitamos seleccionar las copias con el teclado.
    copia.querySelectorAll("a").forEach((enlace) => {
      enlace.setAttribute("tabindex", "-1");
    });

    listaLibros.appendChild(copia);

  });


  /* ========================================
     CALCULAR EL ANCHO DE LA BIBLIOTECA
  ======================================== */

  function calcularAnchura() {

    anchoOriginal = listaLibros.scrollWidth / 2;

  }

  // Esperamos a que las imágenes estén cargadas
  // para calcular correctamente su anchura.
  window.addEventListener("load", calcularAnchura);

  window.addEventListener("resize", calcularAnchura);

  calcularAnchura();


  /* ========================================
     DETENER Y REANUDAR EL MOVIMIENTO
  ======================================== */

  // El ratón entra en la biblioteca.
  biblioteca.addEventListener("mouseenter", () => {

    movimientoActivo = false;

  });

  // El ratón sale de la biblioteca.
  biblioteca.addEventListener("mouseleave", () => {

    movimientoActivo = true;

  });

  // El teclado entra en una portada.
  biblioteca.addEventListener("focusin", () => {

    movimientoActivo = false;

  });

  // El teclado sale de la biblioteca.
  biblioteca.addEventListener("focusout", (evento) => {

    if (!biblioteca.contains(evento.relatedTarget)) {

      movimientoActivo = true;

    }

  });


  /* ========================================
     ANIMACIÓN INFINITA
  ======================================== */

  function animarBiblioteca(tiempoActual) {

    // Calculamos el tiempo transcurrido.
    if (!tiempoAnterior) {

      tiempoAnterior = tiempoActual;

    }

    const tiempoTranscurrido = tiempoActual - tiempoAnterior;

    tiempoAnterior = tiempoActual;


    // Solo desplazamos si la animación está activa
    // y la persona no ha pedido menos movimiento.
    if (movimientoActivo && !reducirMovimiento.matches && anchoOriginal > 0) {

      biblioteca.scrollLeft += velocidad * tiempoTranscurrido / 1000;

      // Al terminar la primera colección,
      // volvemos al principio de forma invisible.
      if (biblioteca.scrollLeft >= anchoOriginal) {

        biblioteca.scrollLeft -= anchoOriginal;

      }

    }

    // Mantenemos la animación en funcionamiento.
    requestAnimationFrame(animarBiblioteca);

  }


  /* ========================================
     INICIAR ANIMACIÓN
  ======================================== */

  requestAnimationFrame(animarBiblioteca);

}