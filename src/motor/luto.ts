/**
 * A doença e a morte de quem é próximo, com a vez de quem joga. Quem morre sai de um jeito que o estado explica (a
 * internação é de quem estava doente, o acidente de trabalho é de quem trabalhava), sem repetir o da vida passada; o
 * velório tem cena no mesmo ano; e quem adoece longe de casa pergunta se você vem, antes de guardar mágoa por você não
 * ter ido. Antes, 72% das mortes de mãe passavam sem cena, e 78% das mágoas de hospital vinham sem pergunta (I-322).
 */
import { atende } from './condicoes.ts';
import { ehAmigo, ehFilho, ehIrmao } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { contexto } from './contexto.ts';
import { cenaRecente } from './inedito.ts';
import { convivem } from './relacoes.ts';
import { ANOS_REMORSO, LUTO, VINCULO_DA_FALTA } from './regras.ts';
import { sortearIndice } from './rng.ts';
import { renderizar } from './texto.ts';
import type { Entidade, EstadoVida, MemoriaJogador } from './tipos.ts';

/** O jeito de morrer lembrado entre as vidas (memoria.ts guarda as chaves de `vistos`). */
const chaveDoJeito = (texto: string): string => `morte:${texto}`;

/** Como a pessoa (ou o bicho) morreu: pela idade, pelo que ela vivia, e de preferência um jeito que quem joga não acabou de ler. */
export function jeitoDeMorrer(e: EstadoVida, c: Conteudo, papel: string, idade: number, memoria?: MemoriaJogador): string {
  const bicho = papel === 'pet';
  const cabem = c.mundo.mortesPersonagem.filter((m) => (m.bicho ?? false) === bicho && (!m.idade || (idade >= m.idade[0] && idade <= m.idade[1])) && atende(m.se, e, papel));
  const pesos = cabem.map((m) => {
    const chave = chaveDoJeito(m.texto);
    // Nesta vida ou nas últimas: o mesmo jeito cede a vez. O peso do conteúdo põe na frente o que a pessoa vivia (a doença).
    const lido = (e.vistos[chave]?.length ?? 0) + (memoria?.recencia[chave] ?? 0);
    return (m.peso ?? 1) / (1 + LUTO.repetido * lido);
  });
  const i = sortearIndice(e.rng, pesos);
  if (i < 0) return bicho ? 'de velhice' : 'depois de uma doença rápida';
  const texto = cabem[i]!.texto;
  (e.vistos[chaveDoJeito(texto)] ??= []).push(e.idade);
  return renderizar(texto, contexto(e, { ator: papel }));
}

/** A cena de velório de quem morreu, pelo que a pessoa era e pela idade de quem fica. Sem laço, não há cena. */
export function cenaDoLuto(e: EstadoVida, papel: string, en: Entidade): string | null {
  // Anos sem se falar pesam mais do que o vínculo que sobrou: o velório é o de quem estava longe.
  const calados = !convivem(e, papel, en) && (en.n['sem_contato'] ?? 0) >= ANOS_REMORSO;
  const vinculo = calados ? 0 : (en.n['vinculo'] ?? 50);
  if (e.idade < LUTO.idade) return null;
  // Quem morava com você, ou com quem você arrumou alguém para cuidar, não é "quem estava longe", por menor que fosse o laço.
  const cuidava = Boolean(en.q['mora_junto'] || en.q['por_perto']);
  // A segunda perda distante cabe na linha da morte, que já diz quanto tempo fazia: a cena repetida gasta a primeira.
  const distante = cuidava || cenaRecente(e, ['luto_de_quem_estava_longe'], LUTO.entreDistantes) ? null : 'luto_de_quem_estava_longe';
  if (papel === 'mae' || papel === 'pai') {
    if (!cuidava && (en.q['ausente'] || calados) && vinculo < LUTO.dosPais) return e.idade < 18 ? null : 'luto_de_quem_estava_longe';
    return e.idade < 18 ? 'luto_cedo' : 'luto_de_quem_te_criou';
  }
  if (papel === 'amor') return e.idade < 18 ? 'luto' : 'luto_do_par';
  if (ehFilho(papel)) return 'luto_do_filho';
  // Quem era da casa e ficou longe também faz falta, de outro jeito: a cena fala do silêncio que havia entre vocês.
  if (papel === 'avo' && e.entidades['eu']!.q['criado_pela_vo'] && !calados) return 'vo_partiu';
  if (papel === 'avo' || ehIrmao(papel)) return vinculo < LUTO.daCasa && !cuidava ? (e.idade < 18 ? null : distante) : e.idade < 18 ? 'luto_cedo' : 'luto';
  if (ehAmigo(papel)) return e.idade < 10 ? null : vinculo >= LUTO.doAmigo ? 'luto' : e.idade < 18 ? null : distante;
  return null;
}

/** Marca o velório para este ano, com a morte de causa; e, para a criança que ficou sem ninguém, a casa de quem a recebe. */
export function agendarLuto(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, morte: number): void {
  const cena = cenaDoLuto(e, papel, en);
  if (cena && c.porId.has(cena)) e.agenda.push({ evento: cena, ano: e.ano, origem: morte, ator: papel });
  // A casa da família fica para resolver quando o segundo dos dois se vai, e não quarenta anos depois (I-511).
  const outro = papel === 'mae' ? 'pai' : papel === 'pai' ? 'mae' : null;
  if (outro && e.idade >= 18 && e.entidades[outro]?.vivo === false && !e.vistos['casa_dos_pais'] && c.porId.has('casa_dos_pais') && !e.agenda.some((a) => a.evento === 'casa_dos_pais')) e.agenda.push({ evento: 'casa_dos_pais', ano: e.ano + 1, origem: morte });
  if ((papel !== 'mae' && papel !== 'pai') || e.idade < 1 || e.idade > LUTO.idadeDeSerCriado || !c.porId.has('quem_cria_voce_agora')) return;
  const cuida = ['mae', 'pai'].some((x) => x !== papel && e.entidades[x] && e.entidades[x]!.vivo !== false && !e.entidades[x]!.q['ausente']);
  if (!cuida && !e.entidades['eu']!.q['casa_nova']) e.agenda.push({ evento: 'quem_cria_voce_agora', ano: e.ano + 1, origem: morte });
}

/** Alguém próximo, que não mora com você, foi para o hospital: a pergunta vem no mesmo ano, com a doença de causa. */
export function agendarVisita(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, doenca: number): void {
  if (e.idade < LUTO.idadeDaVisita || (en.n['vinculo'] ?? 0) < VINCULO_DA_FALTA || en.q['ausente'] || en.q['rompido'] || convivem(e, papel, en)) return;
  if (papel !== 'mae' && papel !== 'pai' && papel !== 'avo' && !ehFilho(papel) && !ehIrmao(papel) && !ehAmigo(papel)) return;
  // Quem esperou em vão há pouco tempo não avisa da próxima: você fica sabendo pela doença, e só.
  const faltou = en.q['nao_apareceu'];
  if (faltou && faltou.v > 0 && e.idade - faltou.idade < LUTO.anosSemAvisar) return;
  // Hospital todo ano vira rotina de quem lê: entre uma pergunta e outra, a doença é só notícia (e quem não foi chamado não falta).
  if (cenaRecente(e, ['a_hora_da_visita', 'telefone_de_longe'], LUTO.entreVisitas)) return;
  // De outra cidade, a pergunta é outra (a passagem, o telefone das seis da manhã); a criança não viaja sozinha.
  if (en.q['mora_longe'] && e.idade < 18) return;
  const cena = en.q['mora_longe'] ? 'telefone_de_longe' : 'a_hora_da_visita';
  if (c.porId.has(cena)) e.agenda.push({ evento: cena, ano: e.ano, origem: doenca, ator: papel });
}
