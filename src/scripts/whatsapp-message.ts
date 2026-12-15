// Arma el texto de la consulta de disponibilidad para WhatsApp.
//
// Función PURA (sin DOM ni dependencias de Astro) para poder testearla:
// recibe los datos del formulario y las etiquetas ya traducidas, y devuelve
// el mensaje tal cual aparece en docs/diseno.md. El componente
// Disponibilidad.astro resuelve las etiquetas con t() y se las pasa; el test
// las arma desde los JSON reales de i18n. Ver docs/plan.md, paso 13.

export type MessageLang = 'es' | 'en' | 'pt';

export interface ConsultaData {
  lang: MessageLang;
  checkin: string; // 'YYYY-MM-DD' (valor nativo de <input type="date">)
  checkout: string; // 'YYYY-MM-DD'
  guests: number;
  room: string; // nombre de la habitación ya traducido, o "Me da igual"
  name: string;
  comment?: string;
}

// Etiquetas del mensaje, ya traducidas al idioma del visitante.
export interface MessageLabels {
  intro: string; // "Hola! Quiero consultar disponibilidad en Hué"
  checkin: string; // "Entrada"
  checkout: string; // "Salida"
  nightsOne: string; // "noche"
  nightsOther: string; // "noches"
  guestsOne: string; // "persona"
  guestsOther: string; // "personas"
  name: string; // "Nombre"
  lang: string; // "Idioma"
}

// 'YYYY-MM-DD' -> 'DD/MM/YYYY'. Se parsea a mano (no `new Date`) para no
// depender de la zona horaria del navegador.
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

// Noches entre dos fechas 'YYYY-MM-DD' (días de diferencia en UTC).
export function nightsBetween(checkin: string, checkout: string): number {
  const toUtc = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  const ms = toUtc(checkout) - toUtc(checkin);
  return Math.round(ms / 86_400_000);
}

// Plural simple: una forma para 1, otra para el resto (vale para es/en/pt).
function plural(count: number, one: string, other: string): string {
  return `${count} ${count === 1 ? one : other}`;
}

export function buildWhatsappMessage(data: ConsultaData, labels: MessageLabels): string {
  const nights = nightsBetween(data.checkin, data.checkout);

  const lines = [
    `${labels.intro} 🌊`,
    `📅 ${labels.checkin}: ${formatDate(data.checkin)} · ${labels.checkout}: ${formatDate(
      data.checkout
    )} (${plural(nights, labels.nightsOne, labels.nightsOther)})`,
    `👥 ${plural(data.guests, labels.guestsOne, labels.guestsOther)} · ${data.room}`,
    `🙋 ${labels.name}: ${data.name}`,
  ];

  const comment = data.comment?.trim();
  if (comment) lines.push(`💬 ${comment}`);

  lines.push(`🌐 ${labels.lang}: ${data.lang.toUpperCase()}`);

  return lines.join('\n');
}

// URL completa de WhatsApp con el texto codificado. `number` en formato
// internacional sin "+" (Uruguay: 598...).
export function buildWhatsappUrl(
  number: string,
  data: ConsultaData,
  labels: MessageLabels
): string {
  const text = encodeURIComponent(buildWhatsappMessage(data, labels));
  return `https://wa.me/${number}?text=${text}`;
}
