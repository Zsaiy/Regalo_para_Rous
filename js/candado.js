/* =========================================================
   CANDADO: una pregunta secreta antes de entrar al diario
   ---------------------------------------------------------
   ⚠️ Es un detalle bonito, NO seguridad de verdad: la respuesta
   está aquí escrita y cualquiera que mire el código puede verla.
   ========================================================= */

// ✏️ Pregunta secreta y pista (la validación acepta cualquier formato del 4 de junio de 2026)
const CANDADO = {
  pregunta: "¿Cuál es la fecha de nuestro aniversario?",
  pista: "Pista: fue a principios de junio de 2026 (puedes escribirla con números, guiones o letras) 😉",
};

// "Normalizar" = dejar el texto en una forma estándar para compararlo:
// "  04 de Junio, 2026 " → "04 de junio 2026"
function normalizar(texto) {
  return texto
    .trim()                              // quita espacios al principio y al final
    .toLowerCase()                       // todo en minúsculas
    .normalize("NFD")                    // separa las letras de sus tildes: "á" → "a" + "´"
    .replace(/[\u0300-\u036f]/g, "")     // ...y borra las tildes sueltas
    .replace(/,/g, " ")                  // las comas pasan a espacios
    .replace(/\s+/g, " ")                // varios espacios seguidos → uno solo
    .trim();
}

// Comprueba si el texto representa el 4 de junio de 2026 en cualquier formato
// (números, guiones, barras, puntos, compacto, ISO o escrito con letras)
function esFechaAniversario(entrada) {
  const limpio = normalizar(entrada);
  if (!limpio) return false;

  // Formatos compactos sin separadores (0406, 040626, 04062026, 20260604...)
  if (/^(?:0406|0?406(?:20)?26|20260604)$/.test(limpio)) return true;

  // Numéricos DD/MM(/YYYY), DD-MM(-YYYY), DD.MM(.YYYY) o con espacios
  if (/^(?:el )?0?4\s*[-/. ]\s*0?6(?:\s*[-/. ]\s*(?:20)?26)?$/.test(limpio)) return true;

  // Formato ISO YYYY-MM-DD
  if (/^2026\s*[-/. ]\s*0?6\s*[-/. ]\s*0?4$/.test(limpio)) return true;

  // Con mes en letras (incluye híbridos como "04-jun-2026" o "4/junio/2026")
  const conLetras = limpio.replace(/[-/.]+/g, " ").replace(/\s+/g, " ").trim();
  const dia = "(?:0?4|cuatro)";
  const mes = "jun(?:io|e)?";
  const anio = "(?:(?:20)?26|dos mil veintiseis|veintiseis)";

  const diaAntes = new RegExp(`^(?:el )?${dia}(?: de)? ${mes}(?: (?:de |del )?${anio})?$`);
  const mesAntes = new RegExp(`^${mes} (?:el )?${dia}(?: (?:de |del )?${anio})?$`);
  return diaAntes.test(conLetras) || mesAntes.test(conLetras);
}

// localStorage es una pequeña "memoria" del navegador que no se borra
// al cerrar la página. Ahí apuntamos que ya acertó.
const CLAVE_MEMORIA = "diario-desbloqueado";

const candado = document.getElementById("candado");

if (localStorage.getItem(CLAVE_MEMORIA) === "si") {
  // Ya acertó otra vez en este móvil: quitamos el candado sin preguntar
  candado.remove();
} else {
  // Bloqueamos el scroll de la página mientras el candado esté puesto
  document.documentElement.classList.add("bloqueado");

  document.getElementById("candado-pregunta").textContent = CANDADO.pregunta;

  const formulario = document.getElementById("candado-formulario");
  const campo = document.getElementById("candado-respuesta");
  const mensaje = document.getElementById("candado-mensaje");
  let fallos = 0;

  // "submit" salta al pulsar el botón o al darle a Enter
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // sin esto, el formulario recargaría la página

    const valida = esFechaAniversario(campo.value);

    if (valida) {
      localStorage.setItem(CLAVE_MEMORIA, "si");
      document.documentElement.classList.remove("bloqueado");
      candado.classList.add("abriendo");                  // animación de salida (CSS)
      setTimeout(() => candado.remove(), 800);            // y lo quitamos al terminar
    } else {
      fallos++;
      mensaje.textContent = fallos >= 2 ? CANDADO.pista : "Mmm… no es esa. Prueba otra vez ❤️";
      // Reiniciar la animación de "temblor": quitar la clase, forzar al
      // navegador a darse cuenta (offsetWidth) y volver a ponerla
      formulario.classList.remove("temblor");
      void formulario.offsetWidth;
      formulario.classList.add("temblor");
      campo.select(); // selecciona lo escrito para reescribir rápido
    }
  });
}
