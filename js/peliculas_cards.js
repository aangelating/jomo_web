document.addEventListener("DOMContentLoaded", () => {
  const enlaces = document.querySelectorAll(
    ".ver-cards__coleccion--peliculas .ver-cards__enlace"
  );

  enlaces.forEach((enlace) => {
    enlace.addEventListener("click", (evento) => {
      evento.preventDefault();

      const tarjeta = enlace.closest(".ver-cards__card");

      if (!tarjeta) return;

      tarjeta.classList.add("ver-cards__card--seleccionada");

      // Espera 1 segundo y navega al enlace correspondiente
      setTimeout(() => {
        window.location.href = enlace.href;
      }, 1000);
    });
  });
});