# Plan de desarrollo

Una tarea por sesión de Claude Code. Para las tareas grandes, empezar en modo plan (`Shift+Tab`). Hacer commit al terminar cada paso (no incluir a claude como colaborador) y marcarlo con [x].

## Etapa 1 — Base
- [ ] **1. Proyecto Astro.** *"Leé CLAUDE.md y docs/contenido-i18n.md. Creá el proyecto Astro con TypeScript estricto, configurá el i18n (es, en, pt con prefijo), la redirección de / a /es/ y la estructura de carpetas. Importá src/styles/tokens.css en un layout base. Todavía sin diseño."*
- [ ] **2. Textos de interfaz.** *"Creá src/i18n con es.json, en.json y pt.json según docs/contenido-i18n.md, el helper t() y un script `npm run check:i18n` que verifique que las claves coincidan."*
- [ ] **3. Colecciones.** *"Definí las colecciones habitaciones, servicios, faq y opiniones con esquemas y el helper localized(). Cargá contenido de ejemplo con placeholders [ ] (sin inventar datos)."*
- [ ] **4. Layout y SEO base.** *"Layout con head por idioma: title, description, hreflang, Open Graph, fuentes y favicon. Header y footer según docs/diseno.md."*

## Etapa 2 — Secciones (comparar cada una con docs/referencias/)
- [ ] **5. Hero y franjas**
- [ ] **6. Sobre Hué**
- [ ] **7. Habitaciones** (desde la colección)
- [ ] **8. Servicios** (íconos SVG en src/icons/)
- [ ] **9. Galería** con visor accesible
- [ ] **10. Ubicación** con mapa embebido y carga diferida
- [ ] **11. Opiniones**
- [ ] **12. Preguntas frecuentes**

## Etapa 3 — Conversión
- [ ] **13. Formulario de WhatsApp.** *"Implementá el formulario según docs/diseno.md: validación, mensaje en los 3 idiomas, enlace wa.me y alternativa sin JS. Agregá tests unitarios de la función que arma el mensaje."*
- [ ] **14. Botón flotante de WhatsApp**
- [ ] **15. Analytics** con los eventos `consulta_whatsapp` y `click_whatsapp`

## Etapa 4 — Cierre
- [ ] **16. Datos estructurados** `Hostel` (schema.org) y sitemap
- [ ] **17. Política de privacidad** (Ley 18.331) en los 3 idiomas
- [ ] **18. Revisión de accesibilidad y Lighthouse** en celular (objetivo: 90 o más)
- [ ] **19. Carga del contenido real** y eliminación de todos los placeholders
- [ ] **20. Deploy** y conexión del dominio

## Fase 2 (después de lanzar)
- [ ] Decap CMS
- [ ] Sección de eventos
- [ ] Consultas por email
