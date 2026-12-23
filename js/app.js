/* =========================================================
   1. CONTADOR "Juntos desde hace X días"
   ========================================================= */

// ✏️ Cambia esta fecha por el día en que empezasteis (formato AÑO-MES-DÍA)
const FECHA_INICIO = "2026-06-04";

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

// --- Visor de fotos en grande (Lightbox) ---
const visor = document.getElementById("visor");
const visorImagen = document.getElementById("visor-imagen");
const visorPie = document.getElementById("visor-pie");
const visorCerrar = document.getElementById("visor-cerrar");
const visorAnterior = document.getElementById("visor-anterior");
const visorSiguiente = document.getElementById("visor-siguiente");

let visorFotos = [];
let visorIndice = 0;
let visorTitulo = "";
let visorEnHistorial = false;

function mostrarFotoVisor() {
  visorImagen.src = visorFotos[visorIndice];
  visorImagen.alt = visorTitulo;
  visorPie.textContent = visorFotos.length > 1
    ? `${visorTitulo} · ${visorIndice + 1} / ${visorFotos.length}`
    : visorTitulo;
  visorAnterior.hidden = visorIndice === 0;
  visorSiguiente.hidden = visorIndice === visorFotos.length - 1;
}

function ocultarVisor() {
  visor.hidden = true;
  document.documentElement.classList.remove("bloqueado");
}

function abrirVisor(fotos, indice, titulo) {
  const estabaCerrado = visor.hidden;
  visorFotos = fotos;
  visorIndice = indice;
  visorTitulo = titulo;
  mostrarFotoVisor();
  visor.hidden = false;
  document.documentElement.classList.add("bloqueado");

  // Añadimos un paso al historial para que el botón "Atrás" del móvil cierre la foto
  if (estabaCerrado) {
    try {
      history.pushState({ visorAbierto: true }, "");
      visorEnHistorial = true;
    } catch {}
  }
}

function cerrarVisor() {
  if (visor.hidden) return;
  ocultarVisor();
  if (visorEnHistorial) {
    visorEnHistorial = false;
    history.back();
  }
}

window.addEventListener("popstate", () => {
  if (!visor.hidden) {
    visorEnHistorial = false;
    ocultarVisor();
  }
});

visorCerrar.addEventListener("click", cerrarVisor);
visor.addEventListener("click", (e) => {
  if (e.target === visor) cerrarVisor();
});
visorAnterior.addEventListener("click", () => {
  if (visorIndice > 0) { visorIndice--; mostrarFotoVisor(); }
});
visorSiguiente.addEventListener("click", () => {
  if (visorIndice < visorFotos.length - 1) { visorIndice++; mostrarFotoVisor(); }
});

document.addEventListener("keydown", (e) => {
  if (visor.hidden) return;
  if (e.key === "Escape") cerrarVisor();
  else if (e.key === "ArrowLeft" && visorIndice > 0) { visorIndice--; mostrarFotoVisor(); }
  else if (e.key === "ArrowRight" && visorIndice < visorFotos.length - 1) { visorIndice++; mostrarFotoVisor(); }
});

let toqueInicioX = 0;
visor.addEventListener("touchstart", (e) => {
  toqueInicioX = e.changedTouches[0].clientX;
}, { passive: true });
visor.addEventListener("touchend", (e) => {
  const deltaX = e.changedTouches[0].clientX - toqueInicioX;
  if (Math.abs(deltaX) < 45) return;
  if (deltaX > 0 && visorIndice > 0) { visorIndice--; mostrarFotoVisor(); }
  else if (deltaX < 0 && visorIndice < visorFotos.length - 1) { visorIndice++; mostrarFotoVisor(); }
}, { passive: true });

// --- Fotos: una sola, o un carrusel si hay varias ---
function crearFotos(fotos, titulo) {
  if (fotos.length === 1) {
    const img = crear("img", "foto");
    img.src = fotos[0];
    img.alt = titulo;
    img.loading = "lazy"; // no la descarga hasta que te acercas a ella
    img.addEventListener("click", () => abrirVisor(fotos, 0, titulo));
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
    img.addEventListener("click", () => abrirVisor(fotos, i, titulo));
    pista.appendChild(img);

    // Cada puntito es un botón: al pulsarlo, salta a su foto
    const punto = crear("button", i === 0 ? "activo" : "");
    punto.ariaLabel = `Ver foto ${i + 1}`;
    punto.addEventListener("click", () => irA(i));
    puntos.appendChild(punto);
  });

  // ¿Qué foto se está viendo ahora? (0 = la primera)
  function fotoActual() {
    if (!pista.clientWidth) return 0;
    const indice = Math.round(pista.scrollLeft / pista.clientWidth);
    return Math.max(0, Math.min(fotos.length - 1, indice));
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

  const contador = crear("span", "carrusel-contador");
  contador.setAttribute("aria-live", "polite");

  // Al deslizar: encendemos el puntito de la foto que se ve,
  // actualizamos el contador ("3 / 14") y escondemos la flecha en los extremos
  function actualizar() {
    const actual = fotoActual();
    [...puntos.children].forEach((p, i) => p.classList.toggle("activo", i === actual));
    contador.textContent = `${actual + 1} / ${fotos.length}`;
    anterior.hidden = actual === 0;
    siguiente.hidden = actual === fotos.length - 1;
  }

  let rafScroll = null;
  pista.addEventListener("scroll", () => {
    if (rafScroll === null) {
      rafScroll = requestAnimationFrame(() => {
        rafScroll = null;
        actualizar();
      });
    }
  }, { passive: true });
  actualizar();

  // La pista, el contador y las flechas van juntos en una "ventana" para
  // colocarlos encima de la foto
  const ventana = crear("div", "carrusel-ventana");
  ventana.append(pista, contador, anterior, siguiente);

  carrusel.append(ventana, puntos);
  return carrusel;
}

// --- Pausar vídeos automáticamente cuando salen de pantalla ---
const videosActivos = new Set();

function pausarVideo(elemento) {
  if (elemento.tagName === "VIDEO") {
    if (!elemento.paused) elemento.pause();
  } else if (elemento.tagName === "IFRAME" && elemento.contentWindow) {
    try {
      elemento.contentWindow.postMessage(
        JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
        "https://www.youtube-nocookie.com"
      );
    } catch {}
  }
}

const vigilanteVideos = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) pausarVideo(entrada.target);
  });
}, { threshold: 0 });

function vigilarVideo(elemento) {
  videosActivos.add(elemento);
  vigilanteVideos.observe(elemento);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) videosActivos.forEach(pausarVideo);
});

// --- Vídeo: de YouTube (fachada click-to-play) o un archivo propio ---
function crearVideo(url) {
  const codigo = codigoYouTube(url);
  if (codigo) {
    const bloque = crear("div", "video-bloque");
    const esShort = /\/shorts\//.test(url);
    const claseVideo = esShort ? "video video-vertical" : "video";

    // Fachada: muestra primero la miniatura y solo carga el iframe al pulsar ▶.
    // Así al bajar al diario no se hace ninguna petición a YouTube y Firefox móvil
    // no salta a la app de YouTube por su cuenta.
    const previa = crear("button", `${claseVideo} video-previa`);
    previa.type = "button";
    previa.ariaLabel = "Reproducir vídeo de YouTube";

    const miniatura = crear("img");
    miniatura.src = `https://i.ytimg.com/vi/${codigo}/hqdefault.jpg`;
    miniatura.alt = "";
    miniatura.loading = "lazy";

    const play = crear("span", "video-play");
    play.setAttribute("aria-hidden", "true");
    play.textContent = "▶";

    previa.append(miniatura, play);

    previa.addEventListener("click", () => {
      videosActivos.forEach(pausarVideo);
      const iframe = crear("iframe", claseVideo);
      const parametros = new URLSearchParams({
        autoplay: "1",
        enablejsapi: "1",
        rel: "0",
        playsinline: "1",
      });
      if (location.protocol.startsWith("http")) {
        parametros.set("origin", location.origin);
      }
      iframe.src = `https://www.youtube-nocookie.com/embed/${codigo}?${parametros}`;
      iframe.title = "Vídeo de YouTube";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;

      previa.replaceWith(iframe);
      vigilarVideo(iframe);
    });

    // Enlace discreto por si YouTube bloquea la reproducción incrustada (p. ej. música con Content ID)
    const enlace = crear("a", "video-enlace");
    enlace.href = url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.textContent = "↗ Ver en YouTube";

    bloque.append(previa, enlace);
    return bloque;
  }
  const video = crear("video", "video");
  video.src = url;
  video.controls = true;      // botones de play, volumen...
  video.playsInline = true;   // en iPhone, que no se abra a pantalla completa sola
  video.preload = "metadata"; // solo descarga lo justo hasta que le den a play
  vigilarVideo(video);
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
  const listaVideos = pub.videos ? pub.videos : (pub.video ? [pub.video] : []);
  listaVideos.forEach((url) => articulo.appendChild(crearVideo(url)));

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
const indiceMeses = document.getElementById("indice-meses");

// Copiamos la lista con [...] y la ordenamos: la más reciente primero.
// sort compara de dos en dos; si el resultado es positivo, "b" va antes que "a".
const ordenadas = [...PUBLICACIONES].sort((a, b) => leerFecha(b.fecha) - leerFecha(a.fecha));
const variosAnios = new Set(ordenadas.map((p) => leerFecha(p.fecha).getFullYear())).size > 1;

let mesAnterior = "";
ordenadas.forEach((pub) => {
  const fecha = leerFecha(pub.fecha);
  const anio = fecha.getFullYear();
  const nombreMes = MESES[fecha.getMonth()];
  const mesCapitalizado = nombreMes[0].toUpperCase() + nombreMes.slice(1);
  const mes = `${mesCapitalizado} ${anio}`;

  // Si cambia el mes respecto a la publicación anterior, ponemos un separador
  // y un enlace rápido en el índice superior
  if (mes !== mesAnterior) {
    const idMes = `mes-${anio}-${String(fecha.getMonth() + 1).padStart(2, "0")}`;
    const separador = crear("h2", "mes");
    separador.id = idMes;
    separador.textContent = mes;
    diario.appendChild(separador);

    const chip = crear("a", "mes-chip");
    chip.href = `#${idMes}`;
    chip.textContent = variosAnios ? mes : mesCapitalizado;
    indiceMeses.appendChild(chip);

    mesAnterior = mes;
  }

  diario.appendChild(crearPublicacion(pub));
});

// --- Botón flotante "volver arriba" ---
const cabecera = document.getElementById("diario");
const botonArriba = document.getElementById("volver-arriba");
let rafArriba = null;

function actualizarBotonArriba() {
  botonArriba.hidden = cabecera.getBoundingClientRect().bottom >= 0;
}

window.addEventListener("scroll", () => {
  if (rafArriba === null) {
    rafArriba = requestAnimationFrame(() => {
      rafArriba = null;
      actualizarBotonArriba();
    });
  }
}, { passive: true });
actualizarBotonArriba();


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
