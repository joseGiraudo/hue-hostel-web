# Pendientes para cerrar la v1 (pasos 19–20)

Estado al 2026-12-15: Etapa 3 completa y pasos 16–18 hechos. Falta cargar el
contenido real del cliente (paso 19) y hacer el deploy (paso 20). Lighthouse
móvil actual: **99 / 100 / 100 / 100**.

El flujo acordado: **primero probar que la página funcione** (se puede ya, con
placeholders) y después **ir cargando imágenes e info a medida que el cliente
las pase**, tachando ítems de la sección B.

---

## A. Probar que funcione (se puede hacer YA, sin contenido del cliente)
- [ ] `npm run dev` y recorrer `/es/`, `/en/` y `/pt/`.
- [ ] Formulario de WhatsApp en los 3 idiomas: validaciones (entrada ≥ hoy, salida > entrada, nombre obligatorio), mensaje prellenado correcto y que abra `wa.me`. Ojo: con el número placeholder abre `wa.me/598XXXXXXXX` (no es un chat real todavía).
- [ ] Botón flotante de WhatsApp (abajo a la derecha, en toda la página).
- [ ] Galería: abrir el visor, navegar con flechas y cerrar con `Esc`.
- [ ] Mapa de Ubicación: botón "Ver mapa" inyecta el iframe (carga diferida).
- [ ] Preguntas frecuentes: `<details>` abren/cierran, la primera abierta.
- [ ] Selector de idioma preserva la ruta; `hreflang` y rutas `/es|en|pt/`.
- [ ] Página de privacidad en los 3 idiomas (`/es/privacidad/`, etc.).
- [ ] Enlaces del header funcionan también desde la página de privacidad.
- [ ] `npm run build`, `npm test` y `npm run check:i18n` en verde.

## B. Contenido del cliente (paso 19) — cargar a medida que llega
- [ ] **Config** (`src/config.ts`): `whatsapp` (reemplazar `598XXXXXXXX`), `email`, `instagram`, `url`, `maps.embed` y `maps.directions` (centrar en la dirección real).
- [ ] **Habitaciones** (`src/content/habitaciones/*.yaml`): reemplazar los 2 ejemplos por las reales — `capacidad`, `banio`, `precio_desde`, `moneda`, `unidad_precio`, `nombre`/`descripcion` (i18n) y `fotos`.
- [ ] **Servicios** (`src/content/servicios/*.yaml`): lista real + íconos SVG en `src/icons/` (campo `icono`).
- [ ] **Galería**: fotos reales en `src/assets/galeria/` (hoy `fachada/deck/playa.png`), textos `alt` (claves `gallery.photo.*`) y ajustar el mosaico (`tiles`) en `Galeria.astro`.
- [ ] **Sobre Hué**: historia (claves `about.*`) + foto `src/assets/about-deck.png`.
- [ ] **Hero**: foto `src/assets/hero-fachada.png` + textos `hero.*`.
- [ ] **Ubicación**: dirección (hoy `[DIRECCIÓN]` en `Ubicacion.astro`) y distancias (`[X] min`).
- [ ] **Opiniones**: cargar reseñas reales, **activar la colección** en `src/content.config.ts` (descomentar) y reemplazar los placeholders de `Opiniones.astro` por `getCollection('opiniones')`.
- [ ] **Legal** (`src/i18n/legal.ts`): completar `[razón social y domicilio]` y la fecha de "última actualización" en los 3 idiomas. Recomendable revisión legal del texto.
- [ ] **SEO/social**: imagen `public/og-image.jpg` (referenciada en `BaseLayout`) y favicon real (`public/favicon.svg`).
- [ ] **Traducciones**: revisión de EN y PT por alguien con buen nivel. Buscar `TODO-TRADUCIR` (los avisa `npm run check:i18n`).
- [ ] **Quitar todos los placeholders** `[...]` visibles.

## C. Deploy (paso 20)
- [ ] **Analytics**: elegir proveedor e inyectar su script (hoy solo existe la abstracción `trackEvent()` en `src/scripts/analytics.ts`). Si el proveedor usa cookies, **actualizar la sección "Cookies"** de `src/i18n/legal.ts`.
- [ ] **Imágenes**: con las fotos reales, revisar la compresión de `astro:assets` (Lighthouse marcó ~15 KiB de margen en la foto de "Sobre Hué").
- [ ] **Deploy estático** (Netlify / Vercel / Cloudflare Pages) desde GitHub.
- [ ] **Dominio**: conectar y actualizar `site` en `astro.config.mjs` y `url` en `src/config.ts`.

## D. Criterios de terminado (de `docs/alcance.md`)
- [ ] Lighthouse móvil 90+ en las 4 categorías (hoy 99/100/100/100).
- [ ] Los 3 idiomas completos, sin `TODO-TRADUCIR`.
- [ ] El formulario genera el mensaje correcto en los 3 idiomas y abre WhatsApp en celular y escritorio.
- [ ] Sin placeholders `[...]` en producción.
