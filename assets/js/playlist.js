/* =========================================================
   REQ-03: Jukebox YouTube resiliente
   --------------------------------------------------------
   - Renderiza las 10 canciones de window.GIFT_DATA en #playlist.
   - NO carga ningún <iframe> al inicio: el reproductor se inserta
     solo tras interacción del usuario (clic/teclado en el botón).
   - Siempre se mantiene un enlace directo
     https://www.youtube.com/watch?v=<ytId> como fallback:
       · cuando ytId es "TODO_YT_ID" (pendiente de configurar),
       · si el id no tiene un formato válido,
       · si la inserción del iframe falla (evento "error").
   Base: rutas relativas, válidas en subcarpeta de GitHub Pages.
   ========================================================= */

(function () {
  "use strict";

  var datos = window.GIFT_DATA;
  var contenedor = document.getElementById("playlist-list");
  if (!datos || !Array.isArray(datos.songs) || !contenedor) {
    return; // sin datos no se pinta nada (nada que inventar)
  }

  var WATCH = "https://www.youtube.com/watch?v=";
  var ID_RE = /^[A-Za-z0-9_-]{6,20}$/; // formato real de un ID de YouTube

  function esPendiente(id) {
    return !id || id === "TODO_YT_ID" || id.indexOf("TODO_") === 0;
  }

  function urlDirecta(id) {
    return WATCH + encodeURIComponent(id || "TODO_YT_ID");
  }

  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  function montar(song, indice) {
    var id = song.ytId;
    var url = urlDirecta(id);
    var listo = !esPendiente(id) && ID_RE.test(id);

    var tarjeta = crear("article", "tarjeta");
    tarjeta.dataset.slug = song.slug;

    var num = crear("span", "tarjeta__num", String(indice + 1).padStart(2, "0"));
    num.setAttribute("aria-hidden", "true");

    var info = crear("div", "tarjeta__info");
    var titulo = crear("h3", "tarjeta__titulo", song.title);
    var artista = crear("p", "tarjeta__artista", song.artist || "Artista por confirmar");
    info.appendChild(titulo);
    info.appendChild(artista);

    var acciones = crear("div", "tarjeta__acciones");

    // Botón de reproducción (sin iframe hasta que se toque)
    var play = crear("button", "tarjeta__play", listo ? "▶  Escuchar" : "▶  Pendiente");
    play.type = "button";
    play.setAttribute("aria-expanded", "false");

    // Fallback directo: SIEMPRE presente (SKILLS.md, checklist 2)
    var enlace = crear("a", "tarjeta__enlace", "Ver en YouTube ↗");
    enlace.href = url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.setAttribute("aria-label", "Ver " + song.title + " en YouTube (se abre en una pestaña nueva)");

    acciones.appendChild(play);
    acciones.appendChild(enlace);

    // Zona del reproductor: vacía y oculta al inicio
    var zona = crear("div", "tarjeta__player");
    zona.hidden = true;

    function aviso(texto) {
      zona.textContent = "";
      var caja = crear("p", "tarjeta__aviso", texto);
      zona.appendChild(caja);
      zona.hidden = false;
    }

    function cerrar() {
      zona.textContent = "";
      zona.hidden = true;
      play.setAttribute("aria-expanded", "false");
      play.textContent = listo ? "▶  Escuchar" : "▶  Pendiente";
    }

    function insertar() {
      var iframe = document.createElement("iframe");
      iframe.className = "tarjeta__iframe";
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(id) +
        "?autoplay=1&rel=0";
      iframe.title = "Reproductor: " + song.title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.setAttribute("loading", "lazy");

      // Si la inserción falla → volvemos al enlace directo
      iframe.addEventListener("error", function () {
        aviso("No se ha podido incrustar el vídeo. Usa el enlace directo.");
      });

      zona.textContent = "";
      zona.appendChild(iframe);
      zona.hidden = false;
      play.setAttribute("aria-expanded", "true");
      play.textContent = "■  Cerrar";
    }

    play.addEventListener("click", function () {
      if (play.getAttribute("aria-expanded") === "true") {
        cerrar();
        return;
      }
      if (esPendiente(id)) {
        aviso("Vídeo pendiente de configurar. Mientras tanto, el enlace directo lleva a YouTube.");
        play.setAttribute("aria-expanded", "true");
        play.textContent = "■  Cerrar";
        return;
      }
      if (!ID_RE.test(id)) {
        aviso("Identificador no válido. Usa el enlace directo.");
        return;
      }
      insertar();
    });

    tarjeta.appendChild(num);
    tarjeta.appendChild(info);
    tarjeta.appendChild(acciones);
    tarjeta.appendChild(zona);
    return tarjeta;
  }

  datos.songs.forEach(function (song, i) {
    contenedor.appendChild(montar(song, i));
  });
})();
