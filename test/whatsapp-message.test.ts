// Tests de la función que arma el mensaje de WhatsApp (docs/plan.md, paso 13).
// Runner nativo de Node (node:test), sin dependencias nuevas. Node ejecuta el
// TypeScript por type stripping. Uso: `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  buildWhatsappMessage,
  buildWhatsappUrl,
  formatDate,
  nightsBetween,
  type ConsultaData,
  type MessageLabels,
} from '../src/scripts/whatsapp-message.ts';

import es from '../src/i18n/es.json' with { type: 'json' };
import en from '../src/i18n/en.json' with { type: 'json' };
import pt from '../src/i18n/pt.json' with { type: 'json' };

// Arma las etiquetas del mensaje desde un diccionario de i18n real, igual que
// hace el componente con t(). Si una clave faltara en el JSON, el test falla.
type Dict = Record<string, string>;
function labelsFor(dict: Dict): MessageLabels {
  return {
    intro: dict['form.wa.intro'],
    checkin: dict['form.checkin'],
    checkout: dict['form.checkout'],
    nightsOne: dict['form.wa.nights_one'],
    nightsOther: dict['form.wa.nights_other'],
    guestsOne: dict['form.wa.guests_one'],
    guestsOther: dict['form.wa.guests_other'],
    name: dict['form.name'],
    lang: dict['form.wa.lang'],
  };
}

const baseData: ConsultaData = {
  lang: 'es',
  checkin: '2027-01-12',
  checkout: '2027-01-15',
  guests: 2,
  room: 'Privada cuádruple',
  name: 'Juan',
  comment: 'Llegamos tarde, ¿hay problema?',
};

test('reproduce exactamente el ejemplo de docs/diseno.md (ES)', () => {
  const expected = [
    'Hola! Quiero consultar disponibilidad en Hué 🌊',
    '📅 Entrada: 12/01/2027 · Salida: 15/01/2027 (3 noches)',
    '👥 2 personas · Privada cuádruple',
    '🙋 Nombre: Juan',
    '💬 Llegamos tarde, ¿hay problema?',
    '🌐 Idioma: ES',
  ].join('\n');
  assert.equal(buildWhatsappMessage(baseData, labelsFor(es as Dict)), expected);
});

test('arma el mensaje en inglés con las etiquetas de en.json', () => {
  const msg = buildWhatsappMessage(
    { ...baseData, lang: 'en', room: 'Private quadruple room' },
    labelsFor(en as Dict)
  );
  assert.ok(msg.startsWith(en['form.wa.intro'] + ' 🌊'));
  assert.ok(msg.includes('(3 ' + en['form.wa.nights_other'] + ')'));
  assert.ok(msg.includes('2 ' + en['form.wa.guests_other'] + ' · Private quadruple room'));
  assert.ok(msg.includes(en['form.name'] + ': Juan'));
  assert.ok(msg.endsWith(en['form.wa.lang'] + ': EN'));
});

test('arma el mensaje en portugués con las etiquetas de pt.json', () => {
  const msg = buildWhatsappMessage(
    { ...baseData, lang: 'pt', room: 'Quarto privativo quádruplo' },
    labelsFor(pt as Dict)
  );
  assert.ok(msg.startsWith(pt['form.wa.intro'] + ' 🌊'));
  assert.ok(msg.endsWith(pt['form.wa.lang'] + ': PT'));
});

test('calcula las noches entre dos fechas', () => {
  assert.equal(nightsBetween('2027-01-12', '2027-01-15'), 3);
  assert.equal(nightsBetween('2027-01-12', '2027-01-13'), 1);
  // Cruza fin de mes (enero tiene 31 días).
  assert.equal(nightsBetween('2027-01-30', '2027-02-02'), 3);
});

test('usa singular con 1 noche y 1 persona', () => {
  const msg = buildWhatsappMessage(
    { ...baseData, checkout: '2027-01-13', guests: 1 },
    labelsFor(es as Dict)
  );
  assert.ok(msg.includes('(1 noche)'), msg);
  assert.ok(msg.includes('👥 1 persona ·'), msg);
});

test('omite la línea de comentario cuando está vacío o ausente', () => {
  const sinComentario = buildWhatsappMessage(
    { ...baseData, comment: undefined },
    labelsFor(es as Dict)
  );
  assert.ok(!sinComentario.includes('💬'));

  const comentarioEnBlanco = buildWhatsappMessage(
    { ...baseData, comment: '   ' },
    labelsFor(es as Dict)
  );
  assert.ok(!comentarioEnBlanco.includes('💬'));
});

test('formatDate pasa de ISO a DD/MM/YYYY', () => {
  assert.equal(formatDate('2027-01-05'), '05/01/2027');
});

test('buildWhatsappUrl codifica el texto y usa el número dado', () => {
  const url = buildWhatsappUrl('598XXXXXXXX', baseData, labelsFor(es as Dict));
  assert.ok(url.startsWith('https://wa.me/598XXXXXXXX?text='));
  // El salto de línea y el espacio quedan codificados (no hay crudos en la query).
  const query = url.split('?text=')[1];
  assert.ok(!query.includes(' '));
  assert.ok(!query.includes('\n'));
  assert.equal(decodeURIComponent(query), buildWhatsappMessage(baseData, labelsFor(es as Dict)));
});
