# Contenido e idiomas

## Estructura
```
src/
├── config.ts                  # número de WhatsApp, email, redes, URL del sitio
├── i18n/
│   ├── es.json                # textos de interfaz
│   ├── en.json
│   ├── pt.json
│   └── utils.ts               # t(lang, clave), idioma desde la URL, rutas alternativas
├── content/
│   ├── habitaciones/*.yaml    # un archivo por habitación
│   ├── servicios/*.yaml
│   ├── faq/*.yaml
│   └── opiniones/*.yaml
├── content.config.ts          # esquemas con validación
└── pages/
    ├── index.astro            # redirige a /es/
    └── [lang]/index.astro     # una plantilla, tres rutas
```

## Rutas
- `astro.config`: `i18n: { locales: ['es', 'en', 'pt'], defaultLocale: 'es', routing: { prefixDefaultLocale: true } }`.
- `/` redirige a `/es/`. No se fuerza la detección del navegador; opcionalmente se muestra un aviso para sugerir otro idioma.
- Cada página incluye `<link rel="alternate" hreflang="…">` para los 3 idiomas más `x-default` (→ `/es/`), y `<html lang>` correcto (`es`, `en`, `pt-BR`).

## Textos de interfaz (`src/i18n/*.json`)
Claves planas con puntos, iguales en los 3 archivos:
```json
{
  "nav.rooms": "Habitaciones",
  "nav.services": "Servicios",
  "nav.location": "Ubicación",
  "nav.faq": "Preguntas",
  "cta.availability": "Consultar disponibilidad",
  "cta.rooms": "Ver habitaciones",
  "form.checkin": "Entrada",
  "form.checkout": "Salida",
  "form.guests": "Personas",
  "form.room": "Habitación",
  "form.room.any": "Me da igual",
  "form.name": "Nombre",
  "form.comment": "Comentario (opcional)",
  "form.submit": "Consultar por WhatsApp",
  "form.error.dates": "La salida tiene que ser después de la entrada",
  "room.from": "Desde",
  "room.perPerson": "por persona / noche",
  "room.perRoom": "por habitación / noche"
}
```
Un script o test verifica que los 3 archivos tengan exactamente las mismas claves.

## Colecciones
Regla general: **los campos traducibles son un objeto `{ es, en, pt }`** y los datos compartidos (números, fotos, orden) se escriben una sola vez.

### Habitaciones
```yaml
# src/content/habitaciones/privada-cuadruple.yaml
orden: 2
tipo: privada            # privada | compartida
capacidad: 4
banio: privado           # privado | compartido
precio_desde: null       # número o null (se muestra [PRECIO])
moneda: USD              # USD | UYU | BRL
unidad_precio: habitacion  # habitacion | persona
fotos:
  - ./fotos/cuadruple-1.jpg
nombre:
  es: Privada cuádruple
  en: Private quadruple room
  pt: Quarto privativo quádruplo
descripcion:
  es: "[Descripción]"
  en: TODO-TRADUCIR
  pt: TODO-TRADUCIR
destacados:              # lista corta, opcional
  - es: Ropa de cama incluida
    en: Bed linen included
    pt: Roupa de cama inclusa
```

### Servicios
```yaml
orden: 1
icono: wifi              # nombre de un SVG en src/icons/
nombre: { es: Wifi en todo el hostel, en: Wi-Fi throughout, pt: Wi-Fi em todo o hostel }
```

### Preguntas frecuentes
```yaml
orden: 1
pregunta: { es: ..., en: ..., pt: ... }
respuesta: { es: ..., en: ..., pt: ... }
```

### Opiniones (solo reales)
```yaml
autor: Nombre
pais: Brasil
fuente: Google           # Google | Hostelworld | Booking
url: https://...         # enlace a la reseña original
idioma_original: pt
texto: { pt: "..." }     # se muestra en el idioma original; la traducción es opcional y se marca como tal
```

## Esquemas
En `src/content.config.ts`, con el loader `glob` y validación Zod. Un helper `localized()` define el objeto `{ es, en, pt }` con los 3 idiomas obligatorios, para que el build falle si falta uno. Seguir la sintaxis de la versión de Astro instalada (revisar la documentación oficial antes de escribirlo).

## Fase 2: CMS
Decap CMS con i18n por colección y estructura de un solo archivo con todos los idiomas (`single_file`), para que el dueño edite los 3 idiomas juntos. Los campos compartidos se marcan como no traducibles.

## Contenido pendiente del cliente
- [ ] Logo original (SVG o PNG grande)
- [ ] Fotos en alta: habitaciones, espacios comunes, deck, playa y pueblo (20–30)
- [ ] Habitaciones: tipos, capacidad, baño, precio "desde" y moneda
- [ ] Lista real de servicios
- [ ] Dirección y distancias (playa, terminal, puerto, Santa Teresa)
- [ ] Historia breve para "Sobre Hué"
- [ ] Políticas: check-in/out, pagos, cancelación, mascotas, edad mínima
- [ ] WhatsApp, email, Instagram
- [ ] 3–6 reseñas reales con su enlace
- [ ] Revisión de las traducciones EN y PT por alguien con buen nivel
- [ ] Dominio
