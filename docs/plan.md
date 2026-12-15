# Plan de desarrollo

Una tarea por sesión de Claude Code. Para las tareas grandes, empezar en modo plan (`Shift+Tab`). Hacer commit al terminar cada paso (no incluir a claude como colaborador) y marcarlo con [x].

## Etapa 1 — Base
- [x] **1. Proyecto Astro.** *"Leé CLAUDE.md y docs/contenido-i18n.md. Creá el proyecto Astro con TypeScript estricto, configurá el i18n (es, en, pt con prefijo), la redirección de / a /es/ y la estructura de carpetas. Importá src/styles/tokens.css en un layout base. Todavía sin diseño."*
- [x] **2. Textos de interfaz.** *"Creá src/i18n con es.json, en.json y pt.json según docs/contenido-i18n.md, el helper t() y un script `npm run check:i18n` que verifique que las claves coincidan."*
- [x] **3. Colecciones.** *"Definí las colecciones habitaciones, servicios, faq y opiniones con esquemas y el helper localized(). Cargá contenido de ejemplo con placeholders [ ] (sin inventar datos)."*
- [x] **4. Layout y SEO base.** *"Layout con head por idioma: title, description, hreflang, Open Graph, fuentes y favicon. Header y footer según docs/diseno.md."*

## Etapa 2 — Secciones (comparar cada una con docs/referencias/)
- [x] **5. Hero y franjas**
- [x] **6. Sobre Hué**
- [x] **7. Habitaciones** (desde la colección)
- [x] **8. Servicios** (íconos SVG en src/icons/)
- [x] **9. Galería** con visor accesible
- [x] **10. Ubicación** con mapa embebido y carga diferida
- [x] **11. Opiniones**
- [x] **12. Preguntas frecuentes**

## Etapa 3 — Conversión
- [x] **13. Formulario de WhatsApp.** *"Implementá el formulario según docs/diseno.md: validación, mensaje en los 3 idiomas, enlace wa.me y alternativa sin JS. Agregá tests unitarios de la función que arma el mensaje."*
- [x] **14. Botón flotante de WhatsApp**
- [x] **15. Analytics** con los eventos `consulta_whatsapp` y `click_whatsapp`

## Etapa 4 — Cierre
- [x] **16. Datos estructurados** `Hostel` (schema.org) y sitemap
- [x] **17. Política de privacidad** (Ley 18.331) en los 3 idiomas
- [x] **18. Revisión de accesibilidad y Lighthouse** en celular (objetivo: 90 o más). Lighthouse móvil en /es/ (la más pesada): Performance 99, Accesibilidad 100, Buenas prácticas 100, SEO 100.
- [ ] **19. Carga del contenido real** y eliminación de todos los placeholders
- [ ] **20. Deploy** y conexión del dominio

## Fase 2 (después de lanzar)
- [ ] Decap CMS
- [ ] Sección de eventos
- [ ] Consultas por email
