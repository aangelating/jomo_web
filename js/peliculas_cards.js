document.addEventListener("DOMContentLoaded", () => {
  console.log("peliculas_card.js está funcionando");

  const enlaces = document.querySelectorAll(
    ".ver-cards__coleccion--peliculas .ver-cards__enlace"
  );

  console.log("Enlaces encontrados:", enlaces.length);

  enlaces.forEach((enlace) => {
    enlace.addEventListener("click", (evento) => {
      evento.preventDefault();

      const tarjeta = enlace.closest(".ver-cards__card");

      if (!tarjeta) return;

      console.log("Enlace pulsado:", enlace);
      console.log("Tarjeta encontrada:", tarjeta);

      tarjeta.classList.add("ver-cards__card--seleccionada");

      console.log(
        "Clase añadida:",
        tarjeta.classList.contains("ver-cards__card--seleccionada")
      );

      // Espera 3 segundos y navega al enlace correspondiente
      setTimeout(() => {
        window.location.href = enlace.href;
      }, 1000);
    });
  });
});