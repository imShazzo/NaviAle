/* =========================================================
   REQ-02: Archivo de datos único (playlist + regalo)
   --------------------------------------------------------
   ATENCIÓN (SKILLS.md, checklist 4): este archivo contiene
   marcadores pendientes de revisión antes del despliegue:
     - "TODO_YT_ID"  → sustituir por el ID real de cada vídeo.
      - "PLACEHOLDER" → sustituir por el mensaje, la clave, el acertijo y la pista reales.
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
      artist: null,
      ytId: "TODO_YT_ID"
    },
    {
      slug: "todo-es-posible-en-navidad",
      title: "Todo es posible en Navidad",
      artist: "David Bisbal",
      ytId: "TODO_YT_ID"
    },
    {
      slug: "polar-express",
      title: "Polar Express",
      artist: null,
      ytId: "TODO_YT_ID"
    },
    {
      slug: "last-christmas",
      title: "Last Christmas",
      artist: "Wham!",
      ytId: "TODO_YT_ID"
    },
    {
      slug: "campana-sobre-campana",
      title: "Campana sobre campana",
      artist: null,
      ytId: "TODO_YT_ID"
    },
    {
      slug: "chiquirritin",
      title: "Chiquirritín",
      artist: null,
      ytId: "TODO_YT_ID"
    },
    {
      slug: "all-i-want-for-christmas-is-you",
      title: "All I Want for Christmas Is You",
      artist: "Mariah Carey",
      ytId: "TODO_YT_ID"
    },
    {
      slug: "la-marimorena",
      title: "La marimorena",
      artist: null,
      ytId: "TODO_YT_ID"
    },
    {
      slug: "hacia-belen-va-una-burra",
      title: "Hacia Belén va una burra",
      artist: null,
      ytId: "TODO_YT_ID"
    },
    {
      slug: "feliz-navidad-jose-feliciano",
      title: "Feliz Navidad",
      artist: "José Feliciano",
      ytId: "TODO_YT_ID"
    }
  ],

  /* REQ-04: mensaje que se desbloquea con la clave (contenido pendiente) */
  lockedMessage: "PLACEHOLDER",

  /* REQ-04: clave del desbloqueo (pendiente de definir con la persona regalada).
     Se compara normalizada (minúsculas, sin tildes, sin bordes ni espacios dobles).
     Es mecánica lúdica en cliente, NO seguridad criptográfica. */
  lockedKey: "PLACEHOLDER",

  /* REQ-05: acertijo que remite a la palabra de la carta física (pendiente) */
  riddle: "PLACEHOLDER",

  /* REQ-05: pista opcional que se puede revelar tras el acertijo (pendiente) */
  riddleHint: "PLACEHOLDER"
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
