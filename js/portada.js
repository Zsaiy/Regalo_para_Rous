/* =========================================================
   PORTADA: elige la decoración según la fecha y la dibuja.
   Los datos están en festividades.js; aquí solo va la lógica.
   ========================================================= */

/* ---------- 1. ¿Qué día es hoy? ---------- */

function leerFechaDeHoy() {
  // Si la dirección tiene ?fecha=2027-02-14 usamos esa (para probar).
  const fechaDePrueba = new URLSearchParams(location.search).get("fecha");
  if (fechaDePrueba) {
    return new Date(fechaDePrueba + "T00:00:00");
  }
  return new Date();
}

// Convierte una fecha en el texto "MES-DÍA", por ejemplo "02-14".
// padStart(2, "0") rellena con un cero: 2 → "02".
function mesDia(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, "0"); // los meses van de 0 a 11
  const dia = String(fecha.getDate()).padStart(2, "0");
  return mes + "-" + dia;
}

// ¿Está "hoy" entre "desde" y "hasta"? Comparamos textos "MM-DD",
// que se ordenan igual que las fechas.
function estaEnRango(hoy, desde, hasta) {
  if (desde <= hasta) {
    return hoy >= desde && hoy <= hasta;      // rango normal: 02-10 → 02-14
  }
  return hoy >= desde || hoy <= hasta;        // cruza el año: 12-01 → 01-06
}

function elegirFestividad(fecha) {
  const hoy = mesDia(fecha);
  // .find() devuelve la PRIMERA de la lista que cumpla la condición
  const encontrada = FESTIVIDADES.find((f) => estaEnRango(hoy, f.desde, f.hasta));
  return encontrada || PORTADA_NORMAL;        // si no hay ninguna, la normal
}


/* ---------- 2. Rellenar la portada ---------- */

const tema = elegirFestividad(leerFechaDeHoy());
const portada = document.getElementById("portada");

portada.style.background = tema.fondo;
document.getElementById("portada-icono").textContent = tema.icono;
document.getElementById("portada-titulo").textContent = tema.titulo;
document.getElementById("portada-subtitulo").textContent = tema.subtitulo;


/* ---------- 3. Partículas (nieve, corazones, globos...) ---------- */

// Un <canvas> es un "lienzo" donde JavaScript puede dibujar.
const lienzo = document.getElementById("particulas");
const pincel = lienzo.getContext("2d");
let ancho = 0;
let alto = 0;

function ajustarLienzo() {
  // Los móviles tienen más píxeles reales que "píxeles CSS" (pantallas retina).
  // Si no lo tenemos en cuenta, el dibujo se ve borroso.
  const densidad = window.devicePixelRatio || 1;
  ancho = portada.offsetWidth;
  alto = portada.offsetHeight;
  lienzo.width = ancho * densidad;
  lienzo.height = alto * densidad;
  pincel.setTransform(densidad, 0, 0, densidad, 0, 0);
}
window.addEventListener("resize", ajustarLienzo);
ajustarLienzo();

const esNieve = tema.particulas === "nieve";
const quiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cantidad = quiereMenosMovimiento ? 0 : (esNieve ? 90 : 28);

// Elige un elemento al azar de una lista
function alAzar(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// Creamos todas las partículas con posición, tamaño y velocidad al azar
const particulas = [];
for (let i = 0; i < cantidad; i++) {
  particulas.push({
    x: Math.random() * ancho,
    y: Math.random() * alto,
    tamano: esNieve ? Math.random() * 3 + 1 : Math.random() * 14 + 14,
    velocidad: esNieve ? Math.random() + 0.4 : Math.random() * 0.6 + 0.3,
    vaiven: Math.random() * Math.PI * 2,   // para que se balanceen
    simbolo: esNieve ? null : alAzar(tema.particulas)
  });
}

let idAnimacion = null;
let portadaVisible = true;

// Esta función se repite unas 60 veces por segundo: borra y vuelve a dibujar
function animar() {
  idAnimacion = null;
  pincel.clearRect(0, 0, ancho, alto);

  particulas.forEach((p) => {
    // Mover
    p.y += tema.sube ? -p.velocidad : p.velocidad;
    p.vaiven += 0.01;
    p.x += Math.sin(p.vaiven) * 0.5;

    // Si se sale por un lado, vuelve a entrar por el otro
    if (!tema.sube && p.y > alto + 30) { p.y = -30; p.x = Math.random() * ancho; }
    if (tema.sube && p.y < -30) { p.y = alto + 30; p.x = Math.random() * ancho; }

    // Dibujar
    if (esNieve) {
      pincel.fillStyle = "rgba(255, 255, 255, 0.85)";
      pincel.beginPath();
      pincel.arc(p.x, p.y, p.tamano, 0, Math.PI * 2);
      pincel.fill();
    } else {
      pincel.globalAlpha = 0.85;
      pincel.font = p.tamano + "px serif";
      pincel.fillText(p.simbolo, p.x, p.y);
      pincel.globalAlpha = 1;
    }
  });

  if (portadaVisible && !document.hidden) {
    idAnimacion = requestAnimationFrame(animar); // siguiente fotograma solo si sigue visible
  }
}

function iniciarAnimacion() {
  if (cantidad > 0 && portadaVisible && !document.hidden && idAnimacion === null) {
    idAnimacion = requestAnimationFrame(animar);
  }
}

function pausarAnimacion() {
  if (idAnimacion !== null) {
    cancelAnimationFrame(idAnimacion);
    idAnimacion = null;
  }
}

if (cantidad > 0) {
  // Pausa las partículas al bajar al diario o al cambiar de pestaña (ahorra batería)
  const observadorPortada = new IntersectionObserver((entradas) => {
    portadaVisible = entradas[0].isIntersecting;
    if (portadaVisible) iniciarAnimacion();
    else pausarAnimacion();
  }, { threshold: 0 });
  observadorPortada.observe(portada);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pausarAnimacion();
    else iniciarAnimacion();
  });

  iniciarAnimacion();
}
