/* =========================================================
   PUBLICACIONES DEL DIARIO
   ---------------------------------------------------------
   Aquí están TODOS los datos del diario. El HTML no se toca:
   js/app.js lee esta lista y crea las tarjetas solo.

   Para añadir una publicación, copia un bloque { ... },
   pégalo dentro de los corchetes [ ] y cambia los datos.
   El orden da igual: se ordenan solas por fecha
   (la más reciente arriba) y se agrupan por mes.

   Campos:
     fecha  → "AÑO-MES-DÍA", por ejemplo "2026-12-24"   (obligatorio)
     titulo → el título de la publicación               (obligatorio)
     texto  → lo que quieras contar. Para separar
              párrafos, deja una línea en blanco (\n\n)  (opcional)
     fotos  → lista de fotos: ["fotos/a.jpg", "fotos/b.jpg"]
              Con 2 o más se convierte en carrusel.      (opcional)
     video  → un archivo "videos/algo.mp4" o un enlace
              de YouTube (mejor como "no listado")       (opcional)
     videos → lista de varios vídeos: ["url1", "url2"]   (opcional)

   ⚠️ Cuidado con las comas: cada bloque { } termina en coma,
   y dentro, cada línea termina en coma.
   ========================================================= */

const PUBLICACIONES = [

  {
    fecha: "2026-12-08",
    titulo: "Noche mágica en Navipark",
    fotos: [
      "fotos/2026-12-08/03.jpg",
      "fotos/2026-12-08/04.jpg",
      "fotos/2026-12-08/07.jpg",
      "fotos/2026-12-08/10.jpg",
      "fotos/2026-12-08/15.jpg",
      "fotos/2026-12-08/16.jpg",
      "fotos/2026-12-08/23.jpg",
      "fotos/2026-12-08/27.jpg",
    ],
    video: "https://youtube.com/shorts/UZP9XhvRoyo",
    texto: "",
  },

  {
    fecha: "2026-12-07",
    titulo: "Recuerdos del 7 de diciembre",
    fotos: [
      "fotos/2026-12-07/01.jpg",
      "fotos/2026-12-07/02.jpg",
      "fotos/2026-12-07/03.jpg",
      "fotos/2026-12-07/04.jpg",
      "fotos/2026-12-07/05.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-11-23",
    titulo: "Recuerdos del 23 de noviembre",
    fotos: [
      "fotos/2026-11-23/01.jpg",
      "fotos/2026-11-23/02.jpg",
      "fotos/2026-11-23/03.jpg",
      "fotos/2026-11-23/04.jpg",
      "fotos/2026-11-23/05.jpg",
    ],
    video: "https://youtube.com/shorts/h8Vw3UkqTD4",
    texto: "",
  },

  {
    fecha: "2026-11-05",
    titulo: "Recuerdos del 5 de noviembre",
    fotos: [
      "fotos/2026-11-05/01.jpg",
      "fotos/2026-11-05/02.jpg",
      "fotos/2026-11-05/03.jpg",
      "fotos/2026-11-05/04.jpg",
      "fotos/2026-11-05/05.jpg",
      "fotos/2026-11-05/06.jpg",
      "fotos/2026-11-05/07.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-09-21",
    titulo: "Tarde de otoño en el Museo del Prado",
    fotos: [
      "fotos/2026-09-21/02.jpg",
      "fotos/2026-09-21/05.jpg",
      "fotos/2026-09-21/08.jpg",
      "fotos/2026-09-21/09.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-09-14",
    titulo: "Comida italiana, vino y paseo bajo el sol",
    fotos: [
      "fotos/2026-09-14/03.jpg",
      "fotos/2026-09-14/05.jpg",
      "fotos/2026-09-14/08.jpg",
      "fotos/2026-09-14/10.jpg",
      "fotos/2026-09-14/11.jpg",
      "fotos/2026-09-14/14.jpg",
    ],
    video: "https://youtube.com/shorts/Nr4sgp9smQ0",
    texto: "",
  },

  {
    fecha: "2026-09-07",
    titulo: "Recuerdos del 7 de septiembre",
    fotos: [
      "fotos/2026-09-07/01.jpg",
      "fotos/2026-09-07/02.jpg",
      "fotos/2026-09-07/03.jpg",
      "fotos/2026-09-07/04.jpg",
    ],
    video: "https://youtube.com/shorts/8CSAKTOeJ6w",
    texto: "",
  },

  {
    fecha: "2026-07-10",
    titulo: "Nuestro primer mes en el Mad Cool",
    fotos: [
      "fotos/2026-07-10/01.jpg",
      "fotos/2026-07-10/03.jpg",
      "fotos/2026-07-10/10.jpg",
      "fotos/2026-07-10/11.jpg",
      "fotos/2026-07-10/14.jpg",
      "fotos/2026-07-10/15.jpg",
    ],
    videos: [
      "https://youtu.be/SPw7F4aEUoQ",
      "https://youtu.be/vIkq2ZpfiP8",
    ], // Otros vídeos en videos/: PXL_20260710_175441718.mp4, PXL_20260710_193610406.mp4, PXL_20260710_222203332.mp4, PXL_20260710_234932867.mp4
    texto: "Celebrando nuestro primer mes juntos en el Mad Cool. Fue mi regalo para ti y estuvo increíble, un día que no vamos a olvidar nunca.",
  },

  {
    fecha: "2026-07-07",
    titulo: "Recuerdos del 7 de julio",
    fotos: [
      "fotos/2026-07-07/01.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-06-15",
    titulo: "Recuerdos del 15 de junio",
    fotos: [
      "fotos/2026-06-15/01.jpg",
      "fotos/2026-06-15/02.jpg",
      "fotos/2026-06-15/03.jpg",
      "fotos/2026-06-15/04.jpg",
      "fotos/2026-06-15/05.jpg",
      "fotos/2026-06-15/06.jpg",
      "fotos/2026-06-15/07.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-06-01",
    titulo: "Recuerdos del 1 de junio",
    fotos: [
      "fotos/2026-06-01/01.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-05-31",
    titulo: "Cita de yakiniku y besos",
    fotos: [
      "fotos/2026-05-31/01.jpg",
      "fotos/2026-05-31/03.jpg",
      "fotos/2026-05-31/05.jpg",
      "fotos/2026-05-31/08.jpg",
      "fotos/2026-05-31/09.jpg",
    ],
    // video: "https://youtu.be/...", // Vídeo en videos/: PXL_20260531_181126969.mp4
    texto: "",
  },

  {
    fecha: "2026-05-28",
    titulo: "Recuerdos del 28 de mayo",
    fotos: [
      "fotos/2026-05-28/01.jpg",
      "fotos/2026-05-28/02.jpg",
      "fotos/2026-05-28/03.jpg",
      "fotos/2026-05-28/04.jpg",
      "fotos/2026-05-28/05.jpg",
      "fotos/2026-05-28/06.jpg",
      "fotos/2026-05-28/07.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-05-25",
    titulo: "Atardecer en el Palacio Real y cena para dos",
    fotos: [
      "fotos/2026-05-25/01.jpg",
      "fotos/2026-05-25/03.jpg",
      "fotos/2026-05-25/05.jpg",
      "fotos/2026-05-25/07.jpg",
      "fotos/2026-05-25/08.jpg",
      "fotos/2026-05-25/12.jpg",
    ],
    texto: "",
  },

  {
    fecha: "2026-05-19",
    titulo: "Sol de mayo entre el Retiro y Cibeles",
    fotos: [
      "fotos/2026-05-19/02.jpg",
      "fotos/2026-05-19/06.jpg",
      "fotos/2026-05-19/09.jpg",
      "fotos/2026-05-19/12.jpg",
      "fotos/2026-05-19/13.jpg",
    ],
    texto: "",
  },

];
