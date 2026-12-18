/* =========================================================
   CANDADO: una pregunta secreta antes de entrar al diario
   ---------------------------------------------------------
   ⚠️ Es un detalle bonito, NO seguridad de verdad: la respuesta
   está aquí escrita y cualquiera que mire el código puede verla.
   ========================================================= */

// ✏️ Cambia la pregunta, las respuestas válidas y la pista
const CANDADO = {
  pregunta: "¿Dónde fue nuestra primera cita?",
  // Puedes poner varias respuestas válidas. Da igual mayúsculas o tildes.
  respuestas: ["respuesta de ejemplo", "otra respuesta"],
  pista: "Pista: piensa en el primer sitio al que fuimos juntos 😉",
};

// "Normalizar" = dejar el texto en una forma estándar para compararlo:
// "  Málaga " → "malaga"
function normalizar(texto) {
  return texto
    .trim()                              // quita espacios al principio y al final
    .toLowerCase()                       // todo en minúsculas
    .normalize("NFD")                    // separa las letras de sus tildes: "á" → "a" + "´"
    .replace(/[\u0300-\u036f]/g, "");    // ...y borra las tildes sueltas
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

    const valida = CANDADO.respuestas.some((r) => normalizar(r) === normalizar(campo.value));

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
