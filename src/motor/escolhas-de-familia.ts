import { Efeitos } from './esquema.ts';
import { FILHOS } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { decidir } from './decisao.ts';
import { aplicarEfeitos } from './efeitos.ts';
import { FAMILIAS, type Familia } from './fronteiras.ts';
import { causas, descobriu, eu, sorte } from './laboratorio.ts';
import { definirNumero, definirTexto, lancar, novaEntrada } from './livro.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

export function motivoDaFamilia(e: EstadoVida, via: Familia, espera: number) {
  const par = e.entidades['amor'];
  if (!Object.hasOwn(FAMILIAS, via) || ![0, 1, 2, 3, 5].includes(espera)) return 'escolha o caminho e o prazo';
  if (!FILHOS.some(id => !e.entidades[id])) return 'os quatro lugares de filhos desta vida já foram ocupados';
  if (eu(e).q['fila_adocao'] || e.agenda.some(a => a.evento === 'o_bebe_chegou' || a.evento === 'adocao_chegou')) return 'já há uma chegada em andamento';
  if (via === 'adocao') return null;
  if (via === 'assistida' && !descobriu(e, 'berco')) return 'conclua Antes do nome';
  if (via === 'casal' && (!par?.vivo || !eu(e).q['namoro'] || par.q['rompido'])) return 'é preciso ter um par';
  if (via === 'casal' && par?.genero === eu(e).genero) return 'escolha a via assistida ou a adoção';
  if (par?.vivo && eu(e).q['namoro'] && e.ano - (par.nascimento ?? e.ano) < 18) return 'as duas pessoas precisam ser adultas';
  if (via === 'casal' && e.idade + espera > 50) return 'a janela desta via no jogo terminou';
  return null;
}
function identidade(e: EstadoVida) {
  const par = e.entidades['amor'];
  return par?.vivo && eu(e).q['namoro'] ? String(par.pessoa ?? (par.nome + par.nascimento)) : '';
}

export function agendarFamilia(e: EstadoVida, reg: Mudanca[], via: Familia | '', anos: number) {
  definirTexto(e, reg, 'eu', 'via_h', via);
  definirNumero(e, reg, 'eu', 'ano_familia', via ? e.ano + anos : 0);
  definirNumero(e, reg, 'eu', 'filhos_inicio', eu(e).n['filhos'] ?? 0);
  definirTexto(e, reg, 'eu', 'par_h', via ? identidade(e) : '');
  const resumo = via ? FAMILIAS[via] + ' · ' + (e.ano + anos) : 'Plano familiar cancelado';
  return { texto: resumo + '. A decisão continua nas suas mãos.', resumo };
}

export function anoDaFamilia(e: EstadoVida, c: Conteudo) {
  const pessoa = eu(e);
  const via = pessoa.t['via_h'] as Familia;
  if (!via || (pessoa.n['ano_familia'] ?? Infinity) > e.ano) return;
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'familia:tentativa', texto: '', causas: causas(e, ['horizonte:familia']) });
  const mudouPar = identidade(e) !== (pessoa.t['par_h'] ?? '');
  const ganhouFilho = (pessoa.n['filhos'] ?? 0) !== (pessoa.n['filhos_inicio'] ?? 0);
  const impedimento = motivoDaFamilia(e, via, 0);
  const recusa = identidade(e) && sorte(e, 315) >= decidir(e, c, 'amor', 'favor', undefined, -0.3).chance * 100;
  agendarFamilia(e, reg, '', 0);
  if (mudouPar || ganhouFilho || impedimento) {
    h.texto = 'O plano familiar voltou para você. ' + (mudouPar ? 'O relacionamento mudou.' : ganhouFilho ? 'A família já cresceu neste intervalo.' : 'Motivo · ' + impedimento + '.');
  } else if (recusa) {
    h.texto = e.entidades['amor']!.nome + ' pediu mais tempo. Vocês guardaram a lista de nomes.';
  } else if (sorte(e, 316) >= (via === 'adocao' ? 78 : via === 'assistida' ? 65 : 60)) {
    h.texto = via === 'adocao' ? 'O processo terminou sem uma aproximação. Você pode planejar outra tentativa.' : 'A tentativa não trouxe a notícia esperada. Quando tentar de novo é uma escolha sua.';
  } else {
    aplicarEfeitos(e, c, Efeitos.parse({
      personagens: ['filho'], marcas: ['pai_mae'], removerMarcas: ['sem_filhos'],
      felicidade: 6, custo: 12000,
      agendar: [{ evento: 'filho_adolescente', em: 14 }, { evento: 'filho_formatura', em: [21, 24] }],
    }), { reg, origem: h.id, valores: {} });
    const nome = FILHOS.map(id => e.entidades[id]).findLast(x => x?.nascimento === e.ano)?.nome;
    h.ref = 'familia:chegada';
    h.texto = (via === 'adocao' ? 'A adoção foi concluída. ' : 'Depois de tanta espera, a casa acordou antes do sol. ') + nome + ' chegou. A despesa anual da família aumentou em R$ 12 mil.';
  }
  h.resumo = h.texto.split('.')[0]!;
  lancar(e, h, reg);
}
