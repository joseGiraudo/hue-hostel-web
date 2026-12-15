// Verifica que los 3 archivos de interfaz (es/en/pt) tengan exactamente las
// mismas claves y que ningún valor esté vacío. Los TODO-TRADUCIR se avisan
// como advertencia (no hacen fallar: son marcas intencionales de pendiente).
// Uso: npm run check:i18n
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const i18nDir = join(here, '..', 'src', 'i18n');
const locales = ['es', 'en', 'pt'];
const reference = locales[0]; // es es la referencia de claves

const data = Object.fromEntries(
  locales.map((l) => [l, JSON.parse(readFileSync(join(i18nDir, `${l}.json`), 'utf8'))]),
);

const refKeys = Object.keys(data[reference]);
const refSet = new Set(refKeys);
const problems = [];
const todos = [];

for (const locale of locales) {
  const keys = Object.keys(data[locale]);
  const keySet = new Set(keys);

  const missing = refKeys.filter((k) => !keySet.has(k));
  const extra = keys.filter((k) => !refSet.has(k));
  if (missing.length) problems.push(`[${locale}] faltan: ${missing.join(', ')}`);
  if (extra.length) problems.push(`[${locale}] sobran: ${extra.join(', ')}`);

  for (const [key, value] of Object.entries(data[locale])) {
    if (typeof value !== 'string' || value.trim() === '') {
      problems.push(`[${locale}] valor vacío o no-texto: ${key}`);
    } else if (value.includes('TODO-TRADUCIR')) {
      todos.push(`[${locale}] ${key}`);
    }
  }
}

if (todos.length) {
  console.warn(`⚠ TODO-TRADUCIR pendientes (${todos.length}):\n  ${todos.join('\n  ')}`);
}

if (problems.length) {
  console.error(`✗ i18n: problemas encontrados:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

console.log(`✓ i18n: ${refKeys.length} claves coinciden en ${locales.join(', ')}`);
