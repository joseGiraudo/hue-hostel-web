# Diseño — Hué Hostel

Fuente: Design System "Hué Hostel" y maqueta "Hué Hostel — Landing" (capturas en `docs/referencias/`). Los valores están en `src/styles/tokens.css`.

## Principios
1. **Las fotos son las protagonistas.** El diseño acompaña: fondos arena, pasteles en bloques y mucho aire.
2. **Onda hippie y tranquila, al lado del mar.** Esquinas suaves, discos, franjas pastel como la fachada y nada estridente.
3. **Una sola acción principal**: "Consultar disponibilidad", siempre en `--sea-700`.

## Color
| Token | Uso |
|---|---|
| `--sand-50` | Fondo de página (nunca blanco puro) |
| `--sand-100` | Secciones alternas (habitaciones, opiniones) |
| `--sand-300` | Arena o durazno: bloques y espacios para fotos |
| `--white` | Tarjetas sobre `--sand-100`; texto sobre `--sea-700` |
| `--mint-100` | Disco detrás de los íconos de servicios |
| `--mint-300` | Footer y bloques de color |
| `--butter-300` | Bloque "Reservá directo" (formulario), destacados |
| `--sky-300` | Fondo de la sección Ubicación |
| `--wood-500` | Solo decorativo: bordes del botón secundario. **Nunca para texto** |
| `--sea-700` | Botón principal, enlaces y foco |
| `--ink` | Texto principal (nunca negro) |
| `--ink-muted` | Texto secundario. No usarlo sobre `--sky-300` ni `--mint-300` en tamaños chicos: ahí va `--ink` |
| `--line` | Divisores y bordes de campos |

Todos los textos pasan AA (4.5:1) sobre los fondos indicados.

## Tipografía (Google Fonts)
- **Unbounded 500** (`--font-display`): títulos. Frase normal, nunca todo en mayúsculas.
- **Outfit 400/600** (`--font-sans`): todo lo demás.
- Clases: `.text-display`, `.text-h1`, `.text-h2`, `.text-h3`, `.text-body-lg`, `.text-body`, `.text-small` y `.text-label` (antetítulo en mayúsculas).
- Cargar solo los pesos usados, con `display=swap`. Si se puede, autohospedarlas (por ejemplo con `@fontsource`) para no depender de Google: preguntar antes de agregar la dependencia.
- Las tipografías son provisorias: el cliente puede confirmar otras.

## Forma y espacio
- Tarjetas y fotos: `--radius-lg` (28px). Fotos chicas: `--radius-md`. Campos: `--radius-sm`.
- Botones: píldora (`--radius-full`), alto mínimo de 48px y área táctil de 44px o más.
- Contenedor: `max-width: 1200px` con margen lateral de `--space-4` en celular y `--space-8` en escritorio.
- Separación entre secciones: `--space-24` en escritorio y 64px en celular.
- Sombra única: `--shadow-soft` (menú, tarjeta del hero y botón flotante).

## Íconos
Trazo de línea de 1.75px, puntas redondeadas, 24px, color `--sea-700`, sobre un disco `--mint-100` de 52px. SVG en línea, con `aria-hidden="true"`.

## Secciones (en orden)
1. **Header**: flota sobre el hero. Logo en disco de 64px a la izquierda. A la derecha, una píldora blanca con el menú (Habitaciones, Servicios, Ubicación, Preguntas), el selector ES · EN · PT y el botón principal. En celular el menú se oculta y quedan el idioma y el botón. Más adelante se puede sumar un menú hamburguesa.
2. **Hero**: foto a sangre (la fachada), con alto `clamp(560px, 80vh, 760px)`. Abajo a la izquierda, una tarjeta `--sand-50` con `--radius-lg`, un antetítulo ("Hostel · Punta del Diablo · Uruguay"), el H1 "Vení a pasar tus vacaciones en Hué", una bajada y dos botones: principal y secundario con borde `--wood-500`.
3. **Franjas**: tres bandas de 10px (`--mint-300`, `--butter-300`, `--sand-300`) como la fachada.
4. **Sobre Hué**: dos columnas, con texto a la izquierda y foto 4:5 a la derecha. En celular se apilan.
5. **Habitaciones** (fondo `--sand-100`): grilla `auto-fit, minmax(280px, 1fr)` de tarjetas blancas con foto 4:3, nombre, capacidad y baño, y "Desde [PRECIO]" con la unidad.
6. **Servicios**: grilla de ítems con ícono en disco y texto. 4 columnas en escritorio.
7. **Galería**: mosaico con `grid-auto-rows: 240px` (180px en celular). Algunas fotos ocupan 2 filas. Al hacer clic se abre un visor con teclado y `Esc`.
8. **Ubicación** (fondo `--sky-300`): texto, dirección y lista de distancias con divisores, enlace "Cómo llegar" y, a la derecha, el mapa de Google embebido con `--radius-lg` y carga diferida.
9. **Opiniones**: 3 tarjetas `--sand-100` con la cita, el nombre, el país y la fuente. **Solo reseñas reales.**
10. **Disponibilidad**: bloque `--butter-300` con `--radius-lg`. Texto a la izquierda y formulario a la derecha (ver abajo).
11. **Preguntas frecuentes**: `<details>` y `<summary>` con divisores `--line`. La primera abierta.
12. **Footer** (fondo `--mint-300`): logo, contacto, redes, política de privacidad e idioma.
13. **Botón flotante de WhatsApp**: 60px, `--sea-700`, abajo a la derecha y fijo.

## Formulario de disponibilidad → WhatsApp
**Campos:** entrada (fecha), salida (fecha), personas (número de 1 a 20), habitación (select con las habitaciones de la colección más "Me da igual"), nombre y comentario (opcional).

**Validación** (en el cliente, con mensajes en el idioma de la página):
- Entrada a partir de hoy; salida posterior a la entrada.
- Nombre obligatorio.

**Al enviar:** se arma el texto en el idioma del visitante y se abre `https://wa.me/<NUMERO>?text=<texto codificado con encodeURIComponent>`. Ejemplo en español:

```
Hola! Quiero consultar disponibilidad en Hué 🌊
📅 Entrada: 12/01/2027 · Salida: 15/01/2027 (3 noches)
👥 2 personas · Privada cuádruple
🙋 Nombre: Juan
💬 Llegamos tarde, ¿hay problema?
🌐 Idioma: ES
```

- El número va en una sola constante de configuración (`src/config.ts`), en formato internacional sin `+` (Uruguay: `598…`).
- Se registra el evento `consulta_whatsapp` en Analytics, con idioma y tipo de habitación, sin datos personales.
- Si el JavaScript no carga, el botón funciona igual como enlace a `wa.me/<NUMERO>` sin texto.
