/* =========================================================
   REQ-02: Archivo de datos único (playlist + regalo)
   --------------------------------------------------------
   ATENCIÓN (SKILLS.md, checklist 4): este archivo YA no tiene marcadores
   pendientes: los 10 ytId están confirmados y los 4 campos de REQ-04/05
   (lockedMessage, lockedKey, riddle, riddleHint) están rellenados.
   Si aparece "TODO_YT_ID" o "PLACEHOLDER" en un .js o en la documentación
   es lógica de comprobación o una nota, no un dato sin rellenar.
   `artist` es null cuando el dato real no está confirmado (no se inventan datos).

   REQ-06 — `base` es el ÚNICO punto configurable para publicar en una
   subcarpeta de GitHub Pages. Todas las rutas de index.html, CSS y JS son
   relativas ("./"), así que el valor por defecto funciona igual en local,
   en la raíz y en https://<usuario>.github.io/<repo>/. Si alguna vez se
   necesitara una ruta absoluta, basta con cambiarlo a "/<repo>/".
   Regla: siempre terminar en "/".
   ========================================================= */

window.GIFT_DATA = {
  base: "./",

  songs: [
    {
      slug: "los-peces-en-el-rio",
      title: "Los peces en el río",
      artist: "David Bisbal",
      ytId: "bx6kO3EtmK0"
    },
    {
      slug: "todo-es-posible-en-navidad",
      title: "Todo es posible en Navidad",
      artist: "David Bisbal",
      ytId: "m4qoDcs6YYo"
    },
    {
      slug: "polar-express",
      title: "Polar Express",
      artist: null,
      ytId: "Bg5vVdniNpI"
    },
    {
      slug: "last-christmas",
      title: "Last Christmas",
      artist: "Wham!",
      ytId: "E8gmARGvPlI"
    },
    {
      slug: "campana-sobre-campana",
      title: "Campana sobre campana",
      artist: null,
      ytId: "Is9ph9d0RDY"
    },
    {
      slug: "chiquirritin",
      title: "Chiquirritín",
      artist: null,
      ytId: "mg4MbaYop30"
    },
    {
      slug: "all-i-want-for-christmas-is-you",
      title: "All I Want for Christmas Is You",
      artist: "Mariah Carey",
      ytId: "yXQViqx6GMY"
    },
    {
      slug: "la-marimorena",
      title: "La marimorena",
      artist: null,
      ytId: "MP6tQ_k2rkQ"
    },
    {
      slug: "hacia-belen-va-una-burra",
      title: "Hacia Belén va una burra",
      artist: null,
      ytId: "5wYpiSDRnqg"
    },
    {
      slug: "feliz-navidad-jose-feliciano",
      title: "Feliz Navidad",
      artist: "José Feliciano",
      ytId: "N8NcQzMQN_U"
    }
  ],

  /* REQ-04: mensaje que se desbloquea con la clave (contenido real) */
  lockedMessage: "Gracias por decir que si ese dia, que sepas que nunca he sido tan feliz como desde que te conozco, te quiero muchisimo y feliz navidad.",

  /* REQ-04: clave del desbloqueo (definida con la persona regalada).
     Se compara normalizada (minúsculas, sin tildes, sin bordes ni espacios dobles).
     Es mecánica lúdica en cliente, NO seguridad criptográfica. */
  lockedKey: "10/06/2026",

  /* REQ-05: acertijo que remite a la palabra de la carta física */
  riddle: "Tengo día, mes y año, pero no soy calendario: guardo el instante en que por fin dejamos de ser 'casi algo'. Cópiale el formato a la fecha de la carta.",

  /* REQ-05: pista opcional que se puede revelar tras el acertijo */
  riddleHint: "Dos números, barra, dos números, barra, cuatro números. Ni un guion de más."
};

/* ---------------------------------------------------------
   REQ-06: autochequeo de `base` (solo consola, no bloquea)
   Normaliza el valor y avisa si queda mal configurado antes
   de publicar en la subcarpeta de GitHub Pages.
   --------------------------------------------------------- */
(function () {
  var base = window.GIFT_DATA && window.GIFT_DATA.base;
  if (typeof base !== "string" || base === "") {
    console.warn('[REQ-06] GIFT_DATA.base debe ser texto no vacío (p. ej. "./" o "/mi-repo/").');
    return;
  }
  if (!/^(?:\.\/|\/|https?:\/\/[^/]+\/)/.test(base)) {
    console.warn('[REQ-06] GIFT_DATA.base con formato inesperado:', JSON.stringify(base));
  }
  if (base.slice(-1) !== "/") {
    window.GIFT_DATA.base = base + "/";
    console.info('[REQ-06] GIFT_DATA.base normalizada con "/" final:', JSON.stringify(window.GIFT_DATA.base));
  }
})();
