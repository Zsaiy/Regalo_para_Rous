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
   2. PINTAR EL DIARIO a partir de js/publicaciones.js
   ========================================================= */

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
               "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

// Pequeña ayuda: crea una etiqueta HTML con una clase.
// crear("p", "texto") → <p class="texto"></p>
function crear(etiqueta, clase) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  return el;
}

// "2026-12-08" → objeto Date (a medianoche, en tu zona horaria)
function leerFecha(texto) {
  return new Date(texto + "T00:00:00");
}

// Si es un enlace de YouTube, devuelve el código del vídeo; si no, null.
// Sirve para youtube.com/watch?v=CODIGO, youtu.be/CODIGO y /shorts/CODIGO
function codigoYouTube(url) {
  const encontrado = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  return encontrado ? encontrado[1] : null;
}

// --- Fotos: una sola, o un carrusel si hay varias ---
function crearFotos(fotos, titulo) {
  if (fotos.length === 1) {
    const img = crear("img", "foto");
    img.src = fotos[0];
    img.alt = titulo;
    img.loading = "lazy"; // no la descarga hasta que te acercas a ella
    return img;
  }

  // CARRUSEL: una fila de fotos que se desliza de lado.
  // El CSS (scroll-snap) hace que cada deslizamiento "encaje" en una foto.
  const carrusel = crear("div", "carrusel");
  const pista = crear("div", "carrusel-pista");
  const puntos = crear("div", "carrusel-puntos");

  fotos.forEach((ruta, i) => {
    const img = crear("img", "foto");
    img.src = ruta;
    img.alt = `${titulo} (${i + 1} de ${fotos.length})`;
    img.loading = "lazy";
    pista.appendChild(img);

    // Cada puntito es un botón: al pulsarlo, salta a su foto
    const punto = crear("button", i === 0 ? "activo" : "");
    punto.ariaLabel = `Ver foto ${i + 1}`;
    punto.addEventListener("click", () => irA(i));
    puntos.appendChild(punto);
  });

  // ¿Qué foto se está viendo ahora? (0 = la primera)
  function fotoActual() {
    return Math.round(pista.scrollLeft / pista.clientWidth);
  }

  // Desliza la pista hasta la foto número "i"
  function irA(i) {
    pista.scrollTo({ left: i * pista.clientWidth, behavior: "smooth" });
  }

  // FLECHAS ‹ › para el ordenador, donde no se puede deslizar con el dedo
  const anterior = crear("button", "carrusel-flecha izquierda");
  anterior.textContent = "‹";
  anterior.ariaLabel = "Foto anterior";
  anterior.addEventListener("click", () => irA(fotoActual() - 1));

  const siguiente = crear("button", "carrusel-flecha derecha");
  siguiente.textContent = "›";
  siguiente.ariaLabel = "Foto siguiente";
  siguiente.addEventListener("click", () => irA(fotoActual() + 1));

  // Al deslizar: encendemos el puntito de la foto que se ve,
  // y escondemos la flecha si ya estamos en la primera o en la última
  function actualizar() {
    const actual = fotoActual();
    [...puntos.children].forEach((p, i) => p.classList.toggle("activo", i === actual));
    anterior.hidden = actual === 0;
    siguiente.hidden = actual === fotos.length - 1;
  }
  pista.addEventListener("scroll", actualizar);
  actualizar();

  // La pista y las flechas van juntas en una "ventana" para colocar
  // las flechas encima de la foto
  const ventana = crear("div", "carrusel-ventana");
  ventana.append(pista, anterior, siguiente);

  carrusel.append(ventana, puntos);
  return carrusel;
}

// --- Vídeo: de YouTube o un archivo propio ---
function crearVideo(url) {
  const codigo = codigoYouTube(url);
  if (codigo) {
    const iframe = crear("iframe", "video");
    // "youtube-nocookie" es la versión de YouTube que no pone cookies de seguimiento
    iframe.src = `https://www.youtube-nocookie.com/embed/${codigo}`;
    iframe.allow = "fullscreen; picture-in-picture";
    iframe.loading = "lazy";
    return iframe;
  }
  const video = crear("video", "video");
  video.src = url;
  video.controls = true;      // botones de play, volumen...
  video.playsInline = true;   // en iPhone, que no se abra a pantalla completa sola
  video.preload = "metadata"; // solo descarga lo justo hasta que le den a play
  return video;
}

// --- Una publicación completa (un <article>) ---
function crearPublicacion(pub) {
  const fecha = leerFecha(pub.fecha);
  const articulo = crear("article", "publicacion");

  const time = crear("time", "fecha");
  time.dateTime = pub.fecha;
  time.textContent = `${fecha.getDate()} de ${MESES[fecha.getMonth()]} de ${fecha.getFullYear()}`;

  const titulo = crear("h3", "titulo");
  titulo.textContent = pub.titulo;

  articulo.append(time, titulo);

  if (pub.fotos && pub.fotos.length > 0) articulo.appendChild(crearFotos(pub.fotos, pub.titulo));
  if (pub.video) articulo.appendChild(crearVideo(pub.video));

  // Cada trozo separado por una línea en blanco se convierte en un <p>
  if (pub.texto) {
    pub.texto.split("\n\n").forEach((parrafo) => {
      const p = crear("p", "texto");
      p.textContent = parrafo; // textContent (y no innerHTML): se muestra tal cual, sin riesgos
      articulo.appendChild(p);
    });
  }

  return articulo;
}

// --- Montar el diario entero ---
const diario = document.getElementById("lista-diario");

// Copiamos la lista con [...] y la ordenamos: la más reciente primero.
// sort compara de dos en dos; si el resultado es positivo, "b" va antes que "a".
const ordenadas = [...PUBLICACIONES].sort((a, b) => leerFecha(b.fecha) - leerFecha(a.fecha));

let mesAnterior = "";
ordenadas.forEach((pub) => {
  const fecha = leerFecha(pub.fecha);
  const nombreMes = MESES[fecha.getMonth()];
  const mes = nombreMes[0].toUpperCase() + nombreMes.slice(1) + " " + fecha.getFullYear();

  // Si cambia el mes respecto a la publicación anterior, ponemos un separador
  if (mes !== mesAnterior) {
    const separador = crear("h2", "mes");
    separador.textContent = mes;
    diario.appendChild(separador);
    mesAnterior = mes;
  }

  diario.appendChild(crearPublicacion(pub));
});


/* =========================================================
   3. ANIMACIÓN: las publicaciones aparecen al bajar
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
