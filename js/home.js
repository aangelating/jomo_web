const imagenes = document.querySelectorAll("[data-vuelo]");
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let datos = [];

// Mide dónde está cada imagen del hero y dónde está su hueco de destino
function medir() {
  imagenes.forEach((img) => {
    img.style.transform = "none";
  });

  datos = [...imagenes].map((img) => {
    const destino = document.querySelector(`[data-destino="${img.dataset.vuelo}"]`);
    const a = img.getBoundingClientRect();
    const b = destino.getBoundingClientRect();

    return {
      img,
      dx: b.left - a.left,
      dy: b.top - a.top,
      escala: b.width / a.width,
      // scroll en el que el hueco llega a ~40% de la pantalla
      fin: b.top + window.scrollY - window.innerHeight * 0.4,
    };
  });

  actualizar();
}

// Mueve cada imagen según lo que se ha hecho scroll (de 0 a 1)
function actualizar() {
  datos.forEach(({ img, dx, dy, escala, fin }) => {
    let p = reducirMovimiento ? 1 : window.scrollY / fin;
    p = Math.min(Math.max(p, 0), 1);
    const suave = p * p * (3 - 2 * p); // suaviza el principio y el final
    const s = 1 + (escala - 1) * suave;
    img.style.transform = `translate(${dx * suave}px, ${dy * suave}px) scale(${s})`;
  });
}

window.addEventListener("scroll", () => requestAnimationFrame(actualizar), { passive: true });
window.addEventListener("resize", medir);
window.addEventListener("load", medir);