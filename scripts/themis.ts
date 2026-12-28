/**
 * Themis: quem mexe na lei deixa nome. Os arquivos da lei têm um selo (docs/visao/selo.json, a soma de cada um). Se um
 * muda sem selo novo, o teste reprova. Selar de novo pede o motivo e escreve uma linha em docs/visao/registro-da-lei.md,
 * que é o que o Autor lê: `npm run selar -- "por que a lei mudou"`.
 */
import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const RAIZ = join(import.meta.dirname, '..');
const SELO = join(RAIZ, 'docs/visao/selo.json');
const REGISTRO = join(RAIZ, 'docs/visao/registro-da-lei.md');

/** O texto da lei, o livro que grava a causa, as contas, os limites, o portão e os erros plantados. */
export const ARQUIVOS_DA_LEI = [
  'docs/visao/constituicao.md',
  'src/motor/livro.ts',
  'src/motor/contas.ts',
  'src/motor/invariantes.ts',
  'src/motor/nomos.ts',
  'test/petra.test.ts',
] as const;

export const somaDe = (arquivo: string): string => createHash('sha256').update(readFileSync(join(RAIZ, arquivo), 'utf8').replaceAll('\r\n', '\n')).digest('hex').slice(0, 16);

export function leiMexida(): string[] {
  const selo = JSON.parse(readFileSync(SELO, 'utf8')) as Record<string, string>;
  return ARQUIVOS_DA_LEI.filter((a) => selo[a] !== somaDe(a));
}

function selar(motivo: string): void {
  let mudaram: string[] = [...ARQUIVOS_DA_LEI];
  try {
    mudaram = leiMexida();
  } catch {
    // O primeiro selo: tudo é novo.
  }
  if (mudaram.length === 0) {
    console.log('A lei não mudou.');
    return;
  }
  writeFileSync(SELO, `${JSON.stringify(Object.fromEntries(ARQUIVOS_DA_LEI.map((a) => [a, somaDe(a)])), null, 2)}\n`);
  appendFileSync(REGISTRO, `| ${new Date().toISOString().slice(0, 10)} | ${mudaram.map((a) => `\`${a}\``).join(', ')} | ${motivo.replaceAll('|', '/')} |\n`);
  console.log(`Selado: ${mudaram.join(', ')}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const motivo = process.argv.slice(2).join(' ').trim();
  if (motivo.length < 12) {
    console.error('Diga por que a lei mudou: npm run selar -- "o motivo".');
    process.exit(1);
  }
  selar(motivo);
}
