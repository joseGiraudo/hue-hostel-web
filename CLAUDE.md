# Hué Hostel — landing

Landing de una sola página para Hué Hostel (Punta del Diablo, Rocha, Uruguay). Objetivo: convertir visitas en consultas directas por WhatsApp, sin comisión de plataformas.

## Documentos del proyecto (leelos cuando la tarea lo requiera)
- `docs/alcance.md`: qué entra y qué no en esta versión, y las fases. **Ante la duda, no implementes lo que figura como fuera de alcance.**
- `docs/diseno.md`: paleta, tipografía y especificación sección por sección. Leelo antes de maquetar cualquier sección.
- `docs/contenido-i18n.md`: modelo de contenido, esquemas y manejo de idiomas. Leelo antes de tocar `src/content/` o `src/i18n/`.
- `docs/plan.md`: orden de desarrollo. Marcá cada paso como hecho al terminarlo.
- `docs/referencias/`: capturas de la maqueta aprobada (escritorio y celular), logo y fotos.

## Stack
- Astro (sitio estático) + TypeScript. Sin framework de UI.
- CSS propio con los tokens de `src/styles/tokens.css`. **No inventes colores, tamaños ni sombras: usá las variables.**
- JavaScript en el cliente solo donde haga falta: formulario de WhatsApp, galería y selector de idioma.
- Deploy estático (Netlify, Vercel o Cloudflare Pages) desde GitHub.

## Idiomas
- `es` (por defecto), `en` y `pt`, con rutas `/es/`, `/en/` y `/pt/` y el i18n nativo de Astro (`prefixDefaultLocale: true`).
- Textos de interfaz en `src/i18n/{es,en,pt}.json`, con las mismas claves en los 3.
- Contenido en content collections: un YAML por elemento, con los campos traducibles como `{ es, en, pt }`.
- Una traducción faltante se marca con `TODO-TRADUCIR` y se avisa. Nunca se deja vacía.

## Reglas
- **No inventar contenido**: precios, reseñas, puntajes, distancias, horarios ni servicios. Usar placeholders visibles (`[PRECIO]`, `[X] min`).
- Mobile first. Probar siempre a 390px y a 1440px.
- Accesibilidad: HTML semántico, `<label>` en cada campo, `alt` en cada foto, contraste AA y foco visible (`--sea-700`).
- Imágenes con `<Image />` o `<Picture />` de Astro (WebP o AVIF, `loading="lazy"` salvo en el hero).
- Sin dependencias nuevas sin preguntar.

## Antes de dar una tarea por terminada
1. `npm run build` sin errores ni advertencias.
2. Revisar la sección en los 3 idiomas.
3. Comparar con la captura correspondiente de `docs/referencias/`.

## Comandos
- `npm run dev`: servidor local
- `npm run build`: build de producción
- `npm run preview`: previsualizar el build
