/* ========================================
   BIBLIOTECA: SCROLL INFINITO Y ARRASTRE
======================================== */

const biblioteca = document.querySelector(".leer__biblioteca");
const listaLibros = document.querySelector(".leer__lista");

if (biblioteca && listaLibros) {

  const velocidad = 35;
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  let movimientoActivo = true;
  let tiempoAnterior = 0;
  let anchoOriginal = 0;

  // Datos del arrastre
  let arrastrando = false;
  let haArrastrado = false;
  let inicioX = 0;
  let inicioScroll = 0;


  /* ---------- DUPLICAR LAS PORTADAS ---------- */

  const librosOriginales = Array.from(listaLibros.children);

  librosOriginales.forEach((libro) => {
    const copia = libro.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    copia.querySelectorAll("a").forEach((enlace) => {
      enlace.setAttribute("tabindex", "-1");
    });
    listaLibros.appendChild(copia);
  });


  /* ---------- CALCULAR EL ANCHO ---------- */

  function calcularAnchura() {
    anchoOriginal = listaLibros.scrollWidth / 2;
  }

  window.addEventListener("load", calcularAnchura);
  window.addEventListener("resize", calcularAnchura);
  calcularAnchura();


  /* ---------- DETENER Y REANUDAR ---------- */

  biblioteca.addEventListener("mouseenter", () => {
    movimientoActivo = false;
  });

  biblioteca.addEventListener("mouseleave", () => {
    movimientoActivo = true;
  });

  biblioteca.addEventListener("focusin", () => {
    movimientoActivo = false;
  });

  biblioteca.addEventListener("focusout", (evento) => {
    if (!biblioteca.contains(evento.relatedTarget)) {
      movimientoActivo = true;
    }
  });


  /* ---------- ARRASTRAR CON EL RATÓN ---------- */

  biblioteca.style.cursor = "grab";

  // Evita que el navegador arrastre la imagen o el enlace
  biblioteca.addEventListener("dragstart", (e) => e.preventDefault());

  biblioteca.addEventListener("pointerdown", (e) => {
    haArrastrado = false;

    // En pantallas táctiles ya funciona el scroll con el dedo
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    arrastrando = true;
    inicioX = e.clientX;
    inicioScroll = biblioteca.scrollLeft;
  });

  window.addEventListener("pointermove", (e) => {
    if (!arrastrando) return;

    const distancia = e.clientX - inicioX;

    // Menos de 5px se considera un clic normal
    if (Math.abs(distancia) > 5) {
      haArrastrado = true;
      biblioteca.style.cursor = "grabbing";
    }

    if (haArrastrado && anchoOriginal > 0) {
      // Da la vuelta tanto por la derecha como por la izquierda
      const posicion = inicioScroll - distancia;
      biblioteca.scrollLeft =
        ((posicion % anchoOriginal) + anchoOriginal) % anchoOriginal;
    }
  });

  function soltar() {
    arrastrando = false;
    biblioteca.style.cursor = "grab";
  }

  window.addEventListener("pointerup", soltar);
  window.addEventListener("pointercancel", soltar);

  // Si se ha arrastrado, no se abre la ficha
  biblioteca.addEventListener("click", (e) => {
    if (haArrastrado) {
      e.preventDefault();
      haArrastrado = false;
    }
  });


  /* ---------- ANIMACIÓN INFINITA ---------- */

  function animarBiblioteca(tiempoActual) {
    if (!tiempoAnterior) tiempoAnterior = tiempoActual;

    const tiempoTranscurrido = tiempoActual - tiempoAnterior;
    tiempoAnterior = tiempoActual;

    if (movimientoActivo && !arrastrando &&
        !reducirMovimiento.matches && anchoOriginal > 0) {

      biblioteca.scrollLeft += velocidad * tiempoTranscurrido / 1000;

      if (biblioteca.scrollLeft >= anchoOriginal) {
        biblioteca.scrollLeft -= anchoOriginal;
      }
    }

    requestAnimationFrame(animarBiblioteca);
  }

  requestAnimationFrame(animarBiblioteca);
}