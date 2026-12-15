// Colecciones de contenido con el loader `glob` y validación Zod.
// Regla general (ver docs/contenido-i18n.md): los campos traducibles son un
// objeto `{ es, en, pt }` con los 3 idiomas obligatorios, y los datos
// compartidos (números, fotos, orden) se escriben una sola vez.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Campo traducible: los 3 idiomas obligatorios y no vacíos. Así el build falla
// si falta uno. Una traducción pendiente se escribe como `TODO-TRADUCIR`
// (valor válido, nunca vacío).
const localized = () =>
  z.object({
    es: z.string().min(1),
    en: z.string().min(1),
    pt: z.string().min(1),
  });

const habitaciones = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/habitaciones' }),
  schema: ({ image }) =>
    z.object({
      orden: z.number().int(),
      tipo: z.enum(['privada', 'compartida']),
      capacidad: z.number().int().positive(),
      banio: z.enum(['privado', 'compartido']),
      // null => se muestra el placeholder [PRECIO].
      precio_desde: z.number().nullable(),
      moneda: z.enum(['USD', 'UYU', 'BRL']),
      unidad_precio: z.enum(['habitacion', 'persona']),
      fotos: z.array(image()).optional(),
      nombre: localized(),
      descripcion: localized(),
      destacados: z.array(localized()).optional(),
    }),
});

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/servicios' }),
  schema: z.object({
    orden: z.number().int(),
    // Nombre de un SVG en src/icons/ (los iconos se crean en el paso 8).
    icono: z.string(),
    nombre: localized(),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/faq' }),
  schema: z.object({
    orden: z.number().int(),
    pregunta: localized(),
    respuesta: localized(),
  }),
});

// Opiniones: SOLO reseñas reales. Se muestran en su idioma original; la
// traducción es opcional, por eso `texto` no usa localized().
// El esquema queda listo, pero la colección NO se activa todavía: no hay
// reseñas reales (pendientes del cliente) y un glob sobre la carpeta vacía
// genera una advertencia en el build. Al cargar la primera reseña real:
// descomentar y agregarla a `collections`.
export const opinionesSchema = z
  .object({
    autor: z.string(),
    pais: z.string(),
    fuente: z.enum(['Google', 'Hostelworld', 'Booking']),
    url: z.string().url(),
    idioma_original: z.enum(['es', 'en', 'pt']),
    texto: z.object({
      es: z.string().optional(),
      en: z.string().optional(),
      pt: z.string().optional(),
    }),
  })
  .refine((data) => Boolean(data.texto[data.idioma_original]), {
    message: 'Falta el texto en el idioma_original de la opinión',
    path: ['texto'],
  });

// const opiniones = defineCollection({
//   loader: glob({ pattern: '**/*.yaml', base: './src/content/opiniones' }),
//   schema: opinionesSchema,
// });

export const collections = { habitaciones, servicios, faq };
