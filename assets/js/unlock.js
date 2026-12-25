/* =========================================================
   REQ-04: Dedicatoria con clave (desbloqueo lúdico en cliente)
   --------------------------------------------------------
   - Todo el contenido (mensaje y clave) se lee de
     window.GIFT_DATA (data/gift-data.js): aquí NO se escribe
     ni se inventa ninguna carta ni ningún texto.
   - Normalización de la clave: trim + minúsculas + sin tildes
     + espacios colapsados (evita frustraciones al escribir en
     móvil). Se aplica por igual a lo que escribe la persona y
     a la clave guardada en los datos.
   - "PLACEHOLDER" / "TODO_..." / vacío se tratan como dato
     pendiente: se avisa con suave en lugar de adivinar.
   - La clave se compara normalizada aunque el campo sea de
     texto visible (type="text"): la normalización no depende
     de que los caracteres se oculten.
   - NOTA (SKILLS.md, checklist 3): en GitHub Pages estático
     esto es una mecánica lúdica, NO seguridad criptográfica
     real: la comprobación ocurre en el navegador de quien
     visita la página. Esta aclaración se mantiene aquí, en el
     código, y no se muestra en la interfaz. No se manejan
     datos sensibles ni se guarda nada (ni localStorage).
   ========================================================= */

(function (glob) {
  "use strict";

  var PENDIENTE = "PLACEHOLDER";

  /* Dato pendiente de configurar en data/gift-data.js */
  function esPendiente(valor) {
    if (valor === null || valor === undefined) return true;
    var texto = String(valor).trim();
    return texto === "" || texto === PENDIENTE || texto.indexOf("TODO_") === 0;
  }

  /* Normalización de la clave (SKILLS.md, checklist 3):
     bordes → minúsculas → sin tildes → espacios colapsados */
  function normalizarClave(valor) {
    if (valor === null || valor === undefined) return "";
    var texto = String(valor).replace(/\u00a0/g, " "); // espacios duros (pegar en móvil)
    if (typeof texto.normalize === "function") {
      // Se protege la ñ (letra española, no tilde decorativa) antes de
      // descomponer: NFD convertiría "Ñ" en "N".
      texto = texto
        .replace(/ñ/g, "\uE000")
        .replace(/Ñ/g, "\uE001")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // quita tildes
        .replace(/\uE000/g, "ñ")
        .replace(/\uE001/g, "Ñ");
    }
    return texto
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  }

  // Expuestos para la verificación automatizada (no afectan a la UI)
  glob.normalizarClave = normalizarClave;
  glob.giftEsPendiente = esPendiente;

  if (typeof document === "undefined") return; // entorno sin DOM (tests)

  var datos = glob.GIFT_DATA;
  var form = document.getElementById("dedicatoria-form");
  if (!datos || !form) return;

  var input = document.getElementById("dedicatoria-clave");
  var aviso = document.getElementById("dedicatoria-aviso");
  var caja = document.getElementById("dedicatoria-mensaje");
  var textoCarta = document.getElementById("dedicatoria-texto");
  var rebloquear = document.getElementById("dedicatoria-rebloquear");
  if (!input || !aviso || !caja || !textoCarta || !rebloquear) return;

  function mostrarAviso(mensaje) {
    aviso.textContent = mensaje;
    aviso.hidden = false;
  }

  function ocultarAviso() {
    aviso.textContent = "";
    aviso.hidden = true;
  }

  function bloquear() {
    caja.hidden = true;
    textoCarta.textContent = "";
    form.hidden = false;
    input.value = "";
    ocultarAviso();
    input.focus();
  }

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    ocultarAviso();

    if (esPendiente(datos.lockedKey)) {
      mostrarAviso("La clave todavía no está configurada: rellena lockedKey en data/gift-data.js antes de publicar.");
      return;
    }

    var escrita = normalizarClave(input.value);
    if (!escrita) {
      mostrarAviso("Escribe la clave para abrir la dedicatoria.");
      return;
    }

    if (escrita !== normalizarClave(datos.lockedKey)) {
      mostrarAviso("Todavía no coincide. No importan mayúsculas, tildes ni espacios: vuelve a intentarlo.");
      input.select();
      return;
    }

    // Clave correcta → se muestra el mensaje (siempre como texto plano)
    ocultarAviso();
    textoCarta.textContent = esPendiente(datos.lockedMessage)
      ? "El mensaje está pendiente: rellena lockedMessage en data/gift-data.js."
      : String(datos.lockedMessage);
    form.hidden = true;
    caja.hidden = false;
    caja.focus();
  });

  input.addEventListener("input", ocultarAviso);
  rebloquear.addEventListener("click", bloquear);
})(typeof window !== "undefined" ? window : globalThis);
