// Configuración del sitio. Los valores con mayúsculas/XXXX son placeholders
// y se reemplazan con los datos reales del cliente antes de producción.
export const site = {
  // WhatsApp en formato internacional, sin "+" (Uruguay: 598...).
  whatsapp: '598XXXXXXXX',
  email: 'contacto@huehostel.uy',
  instagram: 'https://instagram.com/huehostel',
  // URL pública del sitio (se usa para SEO, hreflang y sitemap más adelante).
  url: 'https://huehostel.uy',
  // Mapa. Coordenadas exactas de Hué Hostel (Punta del Diablo, Rocha).
  maps: {
    // Se inyecta como iframe recién al pulsar "Ver mapa" (carga diferida).
    embed: 'https://www.google.com/maps?q=-34.0462389,-53.547462&output=embed',
    // Enlace "Cómo llegar" (abre Google Maps con el hostel como destino).
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=-34.0462389,-53.547462',
  },
} as const;
