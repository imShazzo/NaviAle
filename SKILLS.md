---
name: gh-pages-gift
description: Verificación de despliegue estático en GitHub Pages, embeds resilientes de YouTube y desbloqueo lúdico en cliente.
---

# Skill: gh-pages-gift

## Cuándo aplicar
Al implementar o revisar `REQ-03`, `REQ-04` o `REQ-06` en un proyecto estático para GitHub Pages.

## Checklist de revisión
1. **Rutas y `base`:** verificar que assets, estilos y enlaces funcionan tanto en local como en `https://<usuario>.github.io/<repo>/`.
2. **YouTube resiliente:** cargar `<iframe>` solo tras interacción del usuario (clic/toque) y mantener siempre un enlace directo `https://www.youtube.com/watch?v=<ID>` como fallback.
3. **Contraseña lúdica:** normalizar entrada (`trim`, minúsculas, sin tildes, espacios colapsados) para evitar frustraciones en móvil; añadir comentario aclarando que no es seguridad real.
4. **Higiene de datos:** comprobar que no quedan `TODO_YT_ID` ni `PLACEHOLDER` sin revisar antes del despliegue final, y cero datos personales sensibles.
