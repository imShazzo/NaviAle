/* =========================================================
   REQ-02: Archivo de datos único (playlist + regalo)
   --------------------------------------------------------
   ATENCIÓN (SKILLS.md, checklist 4): este archivo contiene
   marcadores pendientes de revisión antes del despliegue:
     - "TODO_YT_ID"  → sustituir por el ID real de cada vídeo.
      - "PLACEHOLDER" → sustituir por el mensaje, la clave, el acertijo y la pista reales.
   `artist` es null cuando el dato real no está confirmado (no se inventan datos).
   `base` es relativa ("./"): válida tanto en local como en una
   subcarpeta de GitHub Pages (REQ-06 se encargará de hacerla configurable).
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
