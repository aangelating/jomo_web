/* ==========================================================
   JOMO · index.js
   1. Menú móvil
   2. Texto del footer en bucle
   3. Imágenes del manifiesto que bajan a su apartado con el scroll
   4. Formulario de newsletter
   ========================================================== */

/* ---------- 1. MENÚ MÓVIL ---------- */
const botonMenu = document.querySelector(".header__toggle");
const menu = document.querySelector("#menu");

function abrirCerrarMenu(abrir) {
  menu.classList.toggle("nav--abierto", abrir);
  botonMenu.setAttribute("aria-expanded", abrir);
}

if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    abrirCerrarMenu(!menu.classList.contains("nav--abierto"));
  });

  // Escape cierra el menú y devuelve el foco al botón
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("nav--abierto")) {
      abrirCerrarMenu(false);
      botonMenu.focus();
    }
  });
}

/* ---------- 2. FOOTER EN BUCLE ---------- */
// Se duplica el texto para que al reiniciar la animación no haya salto
const pista = document.querySelector(".footer__pista");
const texto = document.querySelector(".footer__texto");

if (pista && texto) {
  const copia = texto.cloneNode(true);
  copia.classList.add("footer__texto--copia");
  copia.setAttribute("aria-hidden", "true");
  pista.appendChild(copia);
  pista.classList.add("footer__pista--bucle");
}
/* ---------- 3. IMÁGENES DEL MANIFIESTO ---------- */

const imagenes = [...document.querySelectorAll("[data-vuelo]")];

const reducirMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const esMovil = window.matchMedia("(max-width: 767px)");

let datos = [];

/* ---------- COPIAS DE LAS IMÁGENES PARA MÓVIL ---------- */

// Crea una copia de cada imagen dentro de su apartado móvil
function crearCopiasMoviles() {
  imagenes.forEach((imagen) => {
    const destino = document.querySelector(
      `[data-destino-movil="${imagen.dataset.vuelo}"]`
    );

    if (!destino || destino.querySelector(".apartado__imagen--movil")) {
      return;
    }

    const copia = imagen.cloneNode(true);

    // La copia no debe participar en la animación de escritorio
    copia.removeAttribute("data-vuelo");
    copia.className = "apartado__imagen--movil";

    copia.setAttribute("aria-hidden", "true");

    destino.appendChild(copia);
  });
}

crearCopiasMoviles();


/* ---------- MOVIMIENTO DE ESCRITORIO ---------- */

// Mide dónde está cada imagen y dónde está su destino
function medir() {
  imagenes.forEach((pic) => {
    pic.style.transform = "none";
  });

  datos = [];

  // En móvil no necesitamos calcular el recorrido
  if (esMovil.matches) {
    actualizar();
    return;
  }

  // Scroll máximo que permite la página
  const scrollMaximo =
    document.documentElement.scrollHeight - window.innerHeight;

  datos = imagenes.map((pic) => {
    const destino = document.querySelector(
      `[data-destino="${pic.dataset.vuelo}"]`
    );

    if (!destino) return null;

    const a = pic.getBoundingClientRect();
    const b = destino.getBoundingClientRect();

    // La imagen llega cuando su hueco está al 60 % de la pantalla,
    // o como tarde al final de la página
    const fin = Math.min(
      b.top + b.height / 2 + window.scrollY - window.innerHeight * 0.6,
      scrollMaximo
    );

    const inicio = Math.min(
      a.top + window.scrollY - window.innerHeight * 0.5,
      fin - 1
    );

    return {
      pic,

      dx: b.left + b.width / 2 - (a.left + a.width / 2),
      dy: b.top + b.height / 2 - (a.top + a.height / 2),

      escala: Math.min(b.width / a.width, b.height / a.height),

      inicio,
      fin,
    };
  }).filter(Boolean);

  actualizar();
}


// Convierte el scroll en un progreso de 0 a 1
function actualizar() {

  // En móvil las imágenes originales permanecen arriba
  if (esMovil.matches) {
    imagenes.forEach((pic) => {
      pic.style.transform = "none";
      pic.classList.remove("manifiesto__picture--aterrizada");
    });

    return;
  }

  datos.forEach(({ pic, dx, dy, escala, inicio, fin }) => {

    let p = reducirMovimiento.matches
      ? 1
      : (window.scrollY - inicio) / (fin - inicio);

    p = Math.min(Math.max(p, 0), 1);

    const suave = p * p * (3 - 2 * p);
    const s = 1 + (escala - 1) * suave;

    pic.style.transform =
      `translate(${dx * suave}px, ${dy * suave}px) scale(${s})`;

    pic.style.setProperty("--escala", s);

    pic.classList.toggle(
      "manifiesto__picture--aterrizada",
      p >= 1
    );
  });
}


if (imagenes.length) {
  let pendiente = false;

  window.addEventListener(
    "scroll",
    () => {
      if (pendiente) return;

      pendiente = true;

      requestAnimationFrame(() => {
        actualizar();
        pendiente = false;
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", medir);
  window.addEventListener("load", medir);

  if (document.fonts) {
    document.fonts.ready.then(medir);
  }

  medir();
}

/* ---------- 4. NEWSLETTER ---------- */
const formulario = document.querySelector(".newsletter__formulario");

if (formulario) {
  const campo = formulario.querySelector(".newsletter__campo");
  const mensaje = formulario.querySelector(".newsletter__mensaje");

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!campo.checkValidity()) {
      mensaje.textContent = "Escribe un correo válido, por ejemplo nombre@correo.es";
      campo.focus();
      return;
    }

    // De momento no hay servidor: solo se simula la confirmación
    mensaje.textContent = "Gracias. Esto es una demostración: todavía no se guarda ningún correo.";
    formulario.reset();
  });
}