// Configuración del sitio. Los valores con mayúsculas/XXXX son placeholders
// y se reemplazan con los datos reales del cliente antes de producción.
export const site = {
  // WhatsApp en formato internacional, sin "+" (Uruguay: 598...).
  whatsapp: '598XXXXXXXX',
  email: 'contacto@huehostel.uy',
  instagram: 'https://instagram.com/huehostel',
  // URL pública del sitio (se usa para SEO, hreflang y sitemap más adelante).
  url: 'https://huehostel.uy',
  // Mapa. Centrado en el pueblo hasta cargar la ubicación exacta (paso 19).
  maps: {
    // Se inyecta como iframe recién al pulsar "Ver mapa" (carga diferida).
    embed: 'https://www.google.com/maps?q=Punta%20del%20Diablo%2C%20Rocha%2C%20Uruguay&output=embed',
    // Enlace "Cómo llegar" (abre Google Maps con la dirección como destino).
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Punta+del+Diablo%2C+Rocha%2C+Uruguay',
  },
} as const;
