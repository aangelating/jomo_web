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

/* ---------- 3. IMÁGENES QUE BAJAN CON EL SCROLL ---------- */
const imagenes = [...document.querySelectorAll("[data-vuelo]")];
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let datos = [];

// Mide dónde está cada imagen y dónde está su hueco de destino
function medir() {
  imagenes.forEach((pic) => {
    pic.style.transform = "none";
  });

  datos = imagenes.map((pic) => {
    const destino = document.querySelector(`[data-destino="${pic.dataset.vuelo}"]`);
    const a = pic.getBoundingClientRect();
    const b = destino.getBoundingClientRect();

    const inicio = a.top + window.scrollY - window.innerHeight * 0.75; // empieza a moverse
    const fin = b.top + b.height / 2 + window.scrollY - window.innerHeight * 0.5; // queda colocada

    return {
      pic,
      // desplazamiento entre centros: la imagen queda centrada en su hueco
      dx: b.left + b.width / 2 - (a.left + a.width / 2),
      dy: b.top + b.height / 2 - (a.top + a.height / 2),
      // escala para que la imagen quepa entera en el hueco
      escala: Math.min(b.width / a.width, b.height / a.height),
      inicio,
      fin: Math.max(fin, inicio + 1),
    };
  });

  actualizar();
}

// Convierte el scroll en un progreso de 0 a 1 y mueve cada imagen
function actualizar() {
  datos.forEach(({ pic, dx, dy, escala, inicio, fin }) => {
    let p = reducirMovimiento ? 1 : (window.scrollY - inicio) / (fin - inicio);
    p = Math.min(Math.max(p, 0), 1);

    const suave = p * p * (3 - 2 * p); // suaviza el principio y el final
    const s = 1 + (escala - 1) * suave;

    pic.style.transform = `translate(${dx * suave}px, ${dy * suave}px) scale(${s})`;
    pic.style.setProperty("--escala", s); // para que los puntos del hover no crezcan
    pic.classList.toggle("manifiesto__picture--aterrizada", p >= 1);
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
  if (document.fonts) document.fonts.ready.then(medir);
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