# SPEC.md — Regalo navideño (GitHub Pages)

- **REQ-01 (Portada móvil):** Vista vertical mobile-first centrada en verde navideño (con acentos crema/dorado y rojo mínimo), título, dedicatoria breve y CTA para bajar. Sin backend.
- **REQ-02 (Datos de playlist y regalo):** Archivo de datos único con las 10 canciones acordadas (`los-peces-en-el-rio`, `todo-es-posible-en-navidad`, `polar-express`, `last-christmas`, `campana-sobre-campana`, `chiquirritin`, `all-i-want-for-christmas-is-you`, `la-marimorena`, `hacia-belen-va-una-burra`, `feliz-navidad-jose-feliciano`) con `TODO_YT_ID`, más `PLACEHOLDER` para el mensaje bloqueado y el acertijo.
- **REQ-03 (Jukebox YouTube resiliente):** Tarjetas verticales con carga del `<iframe>` bajo demanda al tocar + enlace directo a `youtube.com/watch?v=...` si algún vídeo bloquea el embed.
- **REQ-04 (Dedicatoria con clave):** Campo de contraseña normalizado (ignora mayúsculas, tildes y bordes) que desvela el mensaje bonito; aviso suave si falla y opción de volver a bloquear. Nota explícita: mecánica lúdica en estático, no seguridad real.
- **REQ-05 (Cierre con acertijo a la carta):** Bloque final con acertijo que remite a una palabra concreta de la carta física y revelación opcional de pista.
- **REQ-06 (Build & Pages):** Build estático con `base` configurable para subcarpeta de GitHub Pages, sin secretos en cliente y sin datos sensibles.
