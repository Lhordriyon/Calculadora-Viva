/** Lê o conteúdo do disco (scripts e testes). O navegador usa src/conteudo.ts. */
import { comporCenas, type PecasDoDemiurgo } from '../src/motor/demiurgo.ts';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Conteudo } from '../src/motor/conteudo.ts';
import { montarConteudo, type FontesConteudo } from '../src/motor/leitura.ts';

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');

// JSON.parse descarta silenciosamente as primeiras condições com a mesma chave.
// Ler os tokens de string inteiros ignora pontuação, aspas e variáveis no texto.
export function conferirChaves(texto:string):void {
  const pilha:Set<string>[]=[];
  for (const [token] of texto.matchAll(/"(?:\\.|[^"\\])*"\s*:?|[{}]/g)) {
    if (token==='{') pilha.push(new Set());
    else if (token==='}') pilha.pop();
    else if (token.endsWith(':')) {
      const k=JSON.parse(token.slice(0,-1)) as string;
      const chaves=pilha.at(-1);
      if(chaves?.has(k)) throw new Error('chave repetida no mesmo objeto: '+k);
      chaves?.add(k);
    }
  }
}

function lerJson(caminho: string): unknown {
  const texto = readFileSync(caminho, 'utf8');
  try {
    conferirChaves(texto);
    return JSON.parse(texto);
  } catch (e) {
    throw new Error(`JSON inválido em ${caminho}: ${(e as Error).message}`);
  }
}

export function lerFontes(raiz = RAIZ): FontesConteudo {
  const dir = join(raiz, 'conteudo');
  const storylets = readdirSync(join(dir, 'storylets'))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => ({ arquivo: `storylets/${f}`, dados: lerJson(join(dir, 'storylets', f)) }));
  // O Demiurgo monta as dele com as peças; o esquema e o validador conferem como as outras.
  storylets.push({ arquivo: 'demiurgo.json', dados: comporCenas(lerJson(join(dir, 'demiurgo.json')) as PecasDoDemiurgo) });
  return {
    storylets,
    linhas: lerJson(join(dir, 'linhas.json')),
    mortes: lerJson(join(dir, 'mortes.json')),
    marcas: lerJson(join(dir, 'marcas.json')),
    mundo: lerJson(join(dir, 'mundo.json')),
    frentes: lerJson(join(dir, 'frentes.json')),
  };
}

export function carregarConteudo(raiz = RAIZ): Conteudo {
  return montarConteudo(lerFontes(raiz));
}
