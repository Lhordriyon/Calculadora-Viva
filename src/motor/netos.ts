import { entradaDe } from './campos.ts';
import { FILHOS } from './constantes.ts';
import { ganhar } from './livro.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

/** A lembrança é de quem teve a criança. O ano é o do nascimento, inclusive se o outro avô herdou antes. */
export function lembrancaDosAvos(pessoa: Entidade | undefined) {
  const cantiga = pessoa?.q['cantiga_de_ninar'];
  if (cantiga) return { nascimento: cantiga.ano, evento: 'o_bocejo_no_fim', depois: undefined, objeto: 'a cantiga' };
  const bolo = pessoa?.q['bolo_de_sabado'];
  if (bolo) return { nascimento: bolo.ano, evento: 'ate_dar_o_ponto', depois: 'o_papel_com_duas_letras', objeto: 'a receita de bolo' };
  return undefined;
}

/** Antes do S5 os dois anúncios se referiam sempre a {filho}. Só a escolha que deu a marca vale como evidência. */
export function migrarNetos(e: EstadoVida): void {
  migrarPrimeiro(e);
  // Antes de I-484 o anúncio não gravava no filho que ele já tinha a criança.
  for (const id of FILHOS) {
    const filho = e.entidades[id];
    const q = filho?.q['cantiga_de_ninar'] ?? filho?.q['bolo_de_sabado'];
    if (!filho || !q || filho.q['pai_mae']) continue;
    const h = entradaDe(e, q.causa);
    if (h) ganhar(e, (h.mudancas ??= []), id, 'pai_mae', h.id);
    filho.q['pai_mae'] = { ...q };
  }
}

function migrarPrimeiro(e: EstadoVida): void {
  const primeiro = e.entidades['filho'];
  if (!primeiro) return;
  const anuncio = (id: string | undefined) => id === 'netos' || id === 'o_primeiro_neto';
  const p = e.pendente;
  if (p && !p.ator && (anuncio(p.storylet) || p.storylet === 'netos_nas_ferias')) p.ator = 'filho';
  const avo = e.entidades['eu']?.q['avo_coruja'];
  if (!avo || avo.causa === null || lembrancaDosAvos(primeiro)) return;
  const h = e.historico.find((x) => x.id === avo.causa);
  if (!h || h.ator || !anuncio(h.ref) || !h.escolha || h.ano !== avo.ano) return;
  if (primeiro.nascimento === undefined || h.ano - primeiro.nascimento < 20 || (primeiro.morte !== undefined && primeiro.morte < h.ano)) return;
  const marca = h.escolha.indice === 0 ? 'cantiga_de_ninar' : 'bolo_de_sabado';
  ganhar(e, (h.mudancas ??= []), 'filho', marca, h.id);
  primeiro.q[marca] = { ...avo };
}
