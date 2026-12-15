# Alcance — Hué Hostel landing (v1)

## Objetivo
Que quien visita la página entienda en segundos qué es Hué, cómo se ve y dónde está, y que consulte disponibilidad por WhatsApp. Reservar directo evita la comisión de Booking y Hostelworld.

## Público
- Mochileros y grupos de amigos (Argentina, Uruguay y Brasil, principalmente).
- Viajeros que buscan tranquilidad cerca del mar.
- Mayoría desde el celular.

## Incluye (v1)
- Landing de una sola página en **ES, EN y PT** (`/es/`, `/en/`, `/pt/`).
- Secciones: hero, sobre Hué, habitaciones, servicios, galería, ubicación, opiniones, consulta de disponibilidad, preguntas frecuentes y footer.
- **Formulario de disponibilidad que abre WhatsApp** con un mensaje prellenado en el idioma del visitante. Sin backend.
- Botón flotante de WhatsApp.
- Contenido separado del código (YAML y JSON), listo para un CMS en la fase 2.
- SEO: `title` y `description` por idioma, `hreflang`, Open Graph, sitemap y datos estructurados `Hostel` (schema.org).
- Analytics con eventos: envío del formulario y clic en WhatsApp.
- Política de privacidad (Ley 18.331 de Uruguay, de protección de datos personales).

## No incluye (no implementar)
- Pagos online o señas.
- Reservas o disponibilidad en tiempo real.
- Login o cuentas de usuario.
- Panel de administración propio.
- Blog.
- Chat en vivo o chatbot.
- Feed de Instagram en vivo.

## Fase 2 (posterior)
- Decap CMS para que el dueño edite habitaciones, galería y eventos.
- Sección de eventos y experiencias.
- Consultas también por email (Formspree, Netlify Forms o similar).
- Feed de Instagram.
- Evaluar un motor de reservas (Cloudbeds, Little Hotelier, etc.) si crece el volumen.

## Decisiones tomadas
| Tema | Decisión | Por qué |
|---|---|---|
| Disponibilidad | Solicitud por WhatsApp | El hostel no tiene PMS y responde a mano |
| Framework | Astro estático | Rápido, i18n nativo, contenido en archivos |
| Idiomas | 3 desde el día 1, rutas separadas | SEO por idioma; gran parte del turismo de la zona es brasileño |
| Contenido | Un YAML por elemento con los 3 idiomas adentro | Datos compartidos una sola vez; validación de traducciones |
| Diseño | Fotos protagonistas, el diseño acompaña | Indicación del cliente |

## Criterios de terminado (v1)
- Lighthouse en celular: 90 o más en Performance, Accesibilidad, Buenas prácticas y SEO.
- Las 3 versiones completas, sin `TODO-TRADUCIR`.
- El formulario genera el mensaje correcto en los 3 idiomas y abre WhatsApp en celular y escritorio.
- Sin placeholders `[...]` en producción.
