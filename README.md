# Nuestra Historia — Diario Interactivo y Línea del Tiempo

Aplicación web tipo diario y línea del tiempo diseñada como regalo personal, construida desde cero con **HTML5, CSS3 y JavaScript vanilla** (sin frameworks ni dependencias externas).

El proyecto está concebido en dos etapas:
- **v1 (actual):** Sitio estático ligero, listo para alojar en GitHub Pages, con datos estructurados en módulos JavaScript y medios optimizados para carga rápida en móvil.
- **v2 (hoja de ruta):** Evolución hacia una arquitectura full-stack con **base de datos**, **almacenamiento privado de medios** y **sistema de autenticación/seguridad en backend**.

---

## Funcionalidades actuales (v1)

- **Pantalla de entrada interactiva (`js/candado.js`):**
  - Solicita una respuesta secreta antes de revelar el contenido.
  - Normaliza la entrada (`trim`, minúsculas, eliminación de tildes mediante `normalize("NFD")`) y muestra una pista tras varios intentos fallidos.
  - Recuerda el desbloqueo en el navegador mediante `localStorage`.
- **Portada dinámica por fechas (`js/festividades.js` + `js/portada.js`):**
  - Selecciona automáticamente temática, colores, texto y partículas (nieve, corazones, globos, estrellas) según la fecha actual y un orden de prioridad (cumpleaños, aniversario, San Valentín, Halloween, Navidad o portada estándar).
  - Renderiza las partículas sobre `<canvas>` adaptado a densidad de pantalla (`devicePixelRatio`), respeta `prefers-reduced-motion` y se pausa automáticamente cuando la portada sale de pantalla o la pestaña está oculta (`IntersectionObserver` + `visibilitychange`).
  - Incluye parámetro de URL `?fecha=AAAA-MM-DD` para previsualizar cualquier festividad sin cambiar el reloj del sistema.
- **Carta desplegable e identidad (`index.html` + `css/estilos.css`):**
  - Dedicatoria desplegable implementada con `<details>` nativo (sin JavaScript adicional).
  - Favicon SVG inline y metadatos Open Graph para compartir el enlace sin añadir archivos ni exponer imágenes privadas.
- **Contador automático de días (`js/app.js`):**
  - Calcula en tiempo real los días transcurridos desde `FECHA_INICIO` (`2026-06-04`).
- **Diario en línea del tiempo (`js/app.js` + `js/publicaciones.js`):**
  - Ordenación cronológica descendente automática, agrupación por mes/año, índice rápido de navegación por meses y botón flotante para volver arriba.
  - Soporte para entradas de solo texto, foto única o **carrusel interactivo** con `scroll-snap` táctil en móvil, contador de posición (`3 / 14`), botones indicadores y flechas de navegación en escritorio.
  - **Visor a pantalla completa (Lightbox):** al pulsar cualquier foto se abre sin recortes (`object-fit: contain`) con navegación por botones, teclado (`Esc`, `←`, `→`) y gestos táctiles.
  - Soporte para vídeos locales (`.mp4`) o enlaces de YouTube (`embed` estándar con `referrerPolicy`, pausa automática al salir de pantalla mediante `IntersectionObserver` + `postMessage` API y enlace directo de respaldo).
  - Carga diferida de imágenes (`loading="lazy"`) y aparición progresiva de tarjetas con `IntersectionObserver`.

---

## Estructura del proyecto

```text
regalo-navidad/
├── index.html              # Estructura semántica principal y carga ordenada de scripts
├── css/
│   └── estilos.css         # Diseño responsive, variables CSS, línea del tiempo y carrusel
├── js/
│   ├── candado.js          # Lógica de bloqueo inicial y persistencia en localStorage
│   ├── festividades.js     # Configuración declarativa de fechas especiales y temas
│   ├── portada.js          # Selección de tema por fecha y motor de partículas en <canvas>
│   ├── publicaciones.js    # Fuente de datos del diario (entradas, fotos, textos y vídeos)
│   └── app.js              # Contador de días, renderizado del DOM y IntersectionObserver
├── fotos/
│   └── AAAA-MM-DD/         # Imágenes optimizadas agrupadas cronológicamente (01.jpg, 02.jpg...)
├── videos/                 # Vídeos originales locales (ignorados en Git; usar YouTube en v1)
├── .gitignore              # Excluye archivos .zip y vídeos pesados del control de versiones
└── README.md               # Documentación del proyecto y hoja de ruta
```

---

## Gestión y optimización de medios

Para mantener una buena experiencia en dispositivos móviles y respetar los límites de GitHub (máximo **100 MB** por archivo):

- **Imágenes (`fotos/AAAA-MM-DD/`):** A partir de las 137 fotografías originales (~462 MB), se seleccionaron las **77 mejores** (entre 1 y 8 por fecha, descartando ráfagas y duplicados) y se optimizaron para web: máximo **1600 px** en su lado mayor, rotación EXIF aplicada sobre los píxeles, eliminación de metadatos (incluida ubicación GPS) y compresión JPEG (~82 %). El peso total se redujo a **~25,7 MB** (máximo ~600 KB por foto).
- **Vídeos y respaldos (`.gitignore`):** Los archivos `.zip` y los vídeos `.mp4` / `.mov` en `videos/` quedan excluidos del repositorio. Para publicar vídeos en la v1 se recomienda subirlos a YouTube como *"no listado"* y enlazar la URL en el campo `video` de `js/publicaciones.js`.

---

## Uso y pruebas en local

1. Abre `index.html` directamente en el navegador o mediante un servidor local (por ejemplo, Live Server o `python -m http.server`).
2. **Probar portadas especiales:** añade `?fecha=AAAA-MM-DD` a la URL:
   - `index.html?fecha=2027-02-14` (San Valentín)
   - `index.html?fecha=2027-06-04` (Aniversario)
   - `index.html?fecha=2026-12-25` (Navidad)
3. **Volver a mostrar el candado en local:** ejecuta en la consola del navegador:
   ```js
   localStorage.removeItem("diario-desbloqueado");
   location.reload();
   ```

---

## Nota sobre seguridad en v1

El candado implementado en `js/candado.js` es un **detalle interactivo en cliente**: las respuestas válidas residen en el propio código JavaScript del navegador, por lo que **no constituye un sistema de seguridad real** para datos confidenciales. La protección real forma parte de la v2.

---

## Hoja de ruta (v2 — Base de datos y seguridad)

El siguiente paso arquitectónico es convertir este frontend estático en una aplicación web privada con persistencia y control de acceso real:

1. **Base de datos y almacenamiento de medios:**
   - Migrar las estructuras actualmente en `js/publicaciones.js` y `js/festividades.js` a una base de datos relacional o BaaS (por ejemplo, **PostgreSQL / Supabase** o **Firebase**) con tablas/colecciones para `publicaciones`, `medios` (orden, tipo, ruta, alt) y `festividades`.
   - Almacenar imágenes y vídeos en un bucket privado de almacenamiento de objetos (**Cloud Storage / S3 / Supabase Storage**) servidos mediante URLs firmadas.
2. **Sistema de seguridad y autenticación:**
   - Sustituir el candado en cliente por autenticación real en servidor/backend (registro limitado a usuarios autorizados, contraseñas hasheadas con Argon2/bcrypt o proveedor OAuth/Magic Link).
   - Gestionar sesiones seguras mediante cookies `HttpOnly` / tokens JWT verificados en cada petición.
   - Proteger tanto los endpoints de la API como la descarga de fotografías y vídeos privados (evitando exposición pública de archivos en el repositorio).
3. **Panel de administración / publicación:**
   - Crear una vista protegida para subir nuevas fotos y vídeos (con compresión y eliminación de EXIF automática en backend o worker) y editar títulos, fechas y textos sin modificar archivos de código manualmente.
