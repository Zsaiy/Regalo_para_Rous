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

   ⚠️ Cuidado con las comas: cada bloque { } termina en coma,
   y dentro, cada línea termina en coma.
   ========================================================= */

const PUBLICACIONES = [

  {
    fecha: "2026-12-24",
    titulo: "Nuestra primera Navidad con diario",
    fotos: ["fotos/ejemplo-1.svg"],
    texto: "Este es un texto de ejemplo. Aquí contarás qué pasó ese día, qué sentiste o cualquier detalle que no quieras olvidar.",
  },

  {
    fecha: "2026-12-24",
    titulo: "Publicacion de prueba",
    fotos: ["fotos/ejemplo-2.svg"],
    texto: "Texto de foto.",
  },

  {
    fecha: "2026-12-08",
    titulo: "Montando el árbol",
    // Dos fotos → carrusel (desliza con el dedo)
    fotos: ["fotos/ejemplo-2.svg", "fotos/ejemplo-1.svg"],
    texto: "Otra publicación de ejemplo. Fíjate en que la más reciente va arriba, como en Instagram.\n\nY esto es un segundo párrafo.",
  },

  {
    fecha: "2026-11-20",
    titulo: "Un día cualquiera",
    // Sin fotos: una publicación también puede ser solo texto
    texto: "No todo tiene que tener foto. A veces basta con escribir algo bonito.",
  },

];
