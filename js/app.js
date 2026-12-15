/* =========================================================
   1. CONTADOR "Juntos desde hace X días"
   ========================================================= */

// ✏️ Cambia esta fecha por el día en que empezasteis (formato AÑO-MES-DÍA)
const FECHA_INICIO = "2024-01-01";

// "new Date(...)" crea una fecha. Añadimos "T00:00:00" para que cuente
// desde la medianoche de tu zona horaria.
const inicio = new Date(FECHA_INICIO + "T00:00:00");
const hoy = new Date();

// Restar dos fechas da la diferencia en MILISEGUNDOS.
// 1 día = 1000 ms × 60 s × 60 min × 24 h = 86.400.000 ms
const MS_POR_DIA = 1000 * 60 * 60 * 24;
const dias = Math.floor((hoy - inicio) / MS_POR_DIA);

// Buscamos en el HTML el elemento con id="dias" y le ponemos el número.
// toLocaleString("es-ES") escribe 1.234 en vez de 1234.
document.getElementById("dias").textContent = dias.toLocaleString("es-ES");


/* =========================================================
   2. ANIMACIÓN: las publicaciones aparecen al bajar
   ========================================================= */

// Todas las publicaciones de la página
const publicaciones = document.querySelectorAll(".publicacion");

// Un "IntersectionObserver" vigila elementos y nos avisa cuando
// entran en la pantalla. Así no tenemos que calcularlo nosotros.
const vigilante = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.remove("por-aparecer"); // la mostramos
      vigilante.unobserve(entrada.target);              // y dejamos de vigilarla
    }
  });
}, { threshold: 0.15 }); // avisa cuando se ve al menos un 15%

publicaciones.forEach((pub) => {
  // Las escondemos desde JavaScript (y no desde el CSS) para que,
  // si algún día el JavaScript fallara, las publicaciones se vieran igual.
  pub.classList.add("por-aparecer");
  vigilante.observe(pub);
});
