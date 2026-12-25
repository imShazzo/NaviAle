/* =========================================================
   REQ-05: Acertijo a la carta física
   --------------------------------------------------------
   - Bloque integrado dentro de la sección/dedicatoria
     (junto al desbloqueo), no como bloque final aparte.
   - El acertijo y la pista se leen de window.GIFT_DATA
     (data/gift-data.js): aquí NO se inventa ningún acertijo
     ni ninguna palabra de la carta.
   - La revelación de la pista es opcional: solo se pinta el
     botón si riddleHint tiene contenido real.
   - Si el acertijo sigue en "PLACEHOLDER" se muestra un aviso
     suave de "pendiente" en lugar de texto inventado.
   ========================================================= */

(function (glob) {
  "use strict";

  if (typeof document === "undefined") return; // entorno sin DOM (tests)

  var datos = glob.GIFT_DATA;
  var acertijo = document.getElementById("dedicatoria-acertijo");
  var zonaPista = document.getElementById("dedicatoria-pista-zona");
  var botonPista = document.getElementById("dedicatoria-pista-boton");
  var pista = document.getElementById("dedicatoria-pista");
  if (!datos || !acertijo || !zonaPista || !botonPista || !pista) return;

  var esPendiente =
    glob.giftEsPendiente ||
    function (valor) {
      return valor === null || valor === undefined || String(valor).trim() === "";
    };

  if (esPendiente(datos.riddle)) {
    acertijo.textContent = "El acertijo está pendiente: rellena riddle en data/gift-data.js.";
    zonaPista.hidden = true;
    return;
  }

  acertijo.textContent = String(datos.riddle);

  if (esPendiente(datos.riddleHint)) {
    zonaPista.hidden = true; // sin pista real no hay nada que revelar
    return;
  }

  pista.textContent = String(datos.riddleHint);
  zonaPista.hidden = false;
  botonPista.setAttribute("aria-expanded", "false"); // estado inicial explícito

  botonPista.addEventListener("click", function () {
    var abierto = botonPista.getAttribute("aria-expanded") === "true";
    botonPista.setAttribute("aria-expanded", String(!abierto));
    botonPista.textContent = abierto ? "Ver pista" : "Ocultar pista";
    pista.hidden = abierto;
  });
})(typeof window !== "undefined" ? window : globalThis);
