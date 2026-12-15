/* =========================================================
   ✏️ FESTIVIDADES: las portadas especiales según la fecha.

   Cada festividad tiene:
   - desde / hasta: entre qué días se muestra, en formato "MES-DÍA".
                    Puede cruzar el año: "12-01" a "01-06" funciona.
   - icono:         el emoji grande de arriba.
   - titulo / subtitulo: los textos de la portada.
   - fondo:         un degradado de colores (de arriba-izq. a abajo-der.).
   - particulas:    "nieve" para copos, o una lista de emojis que caen.
   - sube:          true si las partículas suben en vez de caer (globos, corazones).

   IMPORTANTE: si dos festividades coinciden en fechas, gana la
   que esté MÁS ARRIBA en la lista. Por eso las más concretas
   (cumpleaños, aniversario) van primero.

   🔍 TRUCO PARA PROBAR: abre la web añadiendo ?fecha=AÑO-MES-DÍA
   al final de la dirección, por ejemplo:  index.html?fecha=2027-02-14
   ========================================================= */

const FESTIVIDADES = [
  {
    nombre: "Cumpleaños de Rous",
    desde: "01-01", hasta: "01-01",        // ✏️ pon aquí su cumpleaños
    icono: "🎂",
    titulo: "¡Feliz cumpleaños, Rous!",
    subtitulo: "Hoy el diario es todo tuyo. Que este año esté lleno de páginas bonitas.",
    fondo: "linear-gradient(160deg, #2b1055, #7b3fa0 60%, #e0679a)",
    particulas: ["🎈", "🎉", "✨", "🎁"],
    sube: true
  },
  {
    nombre: "Cumpleaños de Alejo",
    desde: "01-02", hasta: "01-02",        // ✏️ pon aquí tu cumpleaños
    icono: "🥳",
    titulo: "¡Feliz cumpleaños, Alejo!",
    subtitulo: "Un año más de historias juntos.",
    fondo: "linear-gradient(160deg, #0f2a3d, #2a6f97 60%, #f2a65a)",
    particulas: ["🎈", "🎊", "✨"],
    sube: true
  },
  {
    nombre: "Nuestro aniversario",
    desde: "01-03", hasta: "01-03",        // ✏️ pon aquí vuestro aniversario
    icono: "💍",
    titulo: "Feliz aniversario, mi amor",
    subtitulo: "Otro año eligiéndonos. Mira todo lo que hemos vivido.",
    fondo: "linear-gradient(160deg, #2a1424, #6e2d4f 55%, #c98b7a)",
    particulas: ["💕", "❤️", "✨"],
    sube: true
  },
  {
    nombre: "San Valentín",
    desde: "02-10", hasta: "02-14",
    icono: "💘",
    titulo: "Feliz San Valentín, Rous",
    subtitulo: "Todos los días son de los dos, pero hoy un poquito más.",
    fondo: "linear-gradient(160deg, #3b0716, #a3123a 60%, #f06292)",
    particulas: ["❤️", "💖", "💗"],
    sube: true
  },
  {
    nombre: "Halloween",
    desde: "10-25", hasta: "10-31",
    icono: "🎃",
    titulo: "Feliz Halloween",
    subtitulo: "Truco o trato... o un ratito de recuerdos.",
    fondo: "linear-gradient(160deg, #120b1f, #3a1f5c 55%, #e66a00)",
    particulas: ["🍂", "🦇", "🕸️"],
    sube: false
  },
  {
    nombre: "Navidad",
    desde: "12-01", hasta: "01-06",
    icono: "🎄",
    titulo: "Feliz Navidad, Rous",
    subtitulo: "Te hice este diario para guardar todo lo que vivimos. Baja y descúbrelo.",
    fondo: "linear-gradient(160deg, #0f1b2d, #1d3557 60%, #b3202a)",
    particulas: "nieve",
    sube: false
  }
];

/* La portada de los días normales (cuando no hay ninguna festividad) */
const PORTADA_NORMAL = {
  nombre: "Normal",
  icono: "📖",
  titulo: "Nuestro diario",
  subtitulo: "Un rincón para guardar todo lo que vamos viviendo.",
  fondo: "linear-gradient(160deg, #1f2a36, #4a4e69 60%, #c9973f)",
  particulas: ["✨"],
  sube: true
};
