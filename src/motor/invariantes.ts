/**
 * Os invariantes do estado (missão Ascensão AAA, I-148): o que tem de valer depois de qualquer passo do motor, seja qual
 * for a vida. A conferência das contas (contas.ts) olha entrada por entrada; esta olha o estado inteiro, de uma vez:
 *
 * - todo número é finito, todo campo numérico está declarado (campos.ts) e dentro do limite dele;
 * - o dinheiro do mundo soma zero (moeda.ts), e a dívida de quem joga e o financiado dos bens batem com os contratos;
 * - o tempo fecha: o ano é o nascimento mais a idade, ninguém nasce no futuro nem morre antes de nascer, quem morreu tem
 *   o ano da morte, pai e mãe são de uma geração antes e os filhos, de uma depois;
 * - a empresa não tem caixa negativo, a parte de quem joga fica entre zero e tudo, e a clientela cabe no mercado do setor.
 *
 * Não muda nada: devolve os problemas (vazio quando tudo vale). Quem usa: a auditoria (`npm run auditoria`, ano a ano,
 * em dinastias), o túnel (no fim de toda vida) e os testes. O jogo não a chama.
 */
import { defCampo, valorDasFrentes } from './campos.ts';
import { donaDasFrentes } from './frentes.ts';
import { ATIVOS } from './constantes.ts';
import { conferirDividas } from './contas.ts';
import type { Conteudo } from './conteudo.ts';
import { dinheiroDoMundo } from './moeda.ts';
import { espacoNoMercado } from './negocio.ts';
import { conferirPropriedade } from './societario.ts';
import type { EstadoVida } from './tipos.ts';

/** Anos entre as gerações de sangue: pai e mãe são pelo menos isto mais velhos, e os filhos, isto mais novos. */
export const ANOS_ENTRE_GERACOES = 12;

/**
 * Quanto o dinheiro do mundo pode sobrar da soma zero: os centavos da aritmética de ponto flutuante. Um número fixo
 * (etapa 02): uma folga do tamanho do país crescia com ele e escondia o erro que crescia junto. Com o país limitado
 * (pais.ts › tendenciaDe), a bancada de dinastias mediu no máximo R$ 0,02 em 25 gerações.
 */
export const FOLGA_DO_DINHEIRO = 100;
export function folgaDoDinheiro(_e?: EstadoVida): number {
  return FOLGA_DO_DINHEIRO;
}

/** Acima disto, um número em ponto flutuante deixa de guardar os reais um a um (2^53). */
export const MAIOR_INTEIRO_EXATO = Number.MAX_SAFE_INTEGER;

export function conferirEstado(e: EstadoVida, c?: Conteudo): string[] {
  const problemas: string[] = [];
  const eu = e.entidades['eu'];
  if (!eu) return ['não há quem joga no estado'];

  // ---- os números
  for (const en of Object.values(e.entidades)) {
    for (const [campo, v] of Object.entries(en.n)) {
      if (!Number.isFinite(v)) {
        problemas.push(`${en.id}.${campo} não é um número finito (${v})`);
        continue;
      }
      const def = defCampo(en.id, campo);
      if (!def) {
        problemas.push(`${en.id}.${campo} não está declarado em campos.ts`);
        continue;
      }
      // A precisão: os reais precisam caber no inteiro exato do ponto flutuante (etapa 02, A-01 da auditoria).
      if (def.reais && Math.abs(v) > MAIOR_INTEIRO_EXATO) problemas.push(`${en.id}.${campo} = ${v.toExponential(3)} passa do maior inteiro exato (2^53): os reais deixam de ser guardados um a um`);
      if (def.limites) {
        const lido = v + (def.base ?? 0);
        if (lido < def.limites[0] - 1e-6 || lido > def.limites[1] + 1e-6) problemas.push(`${en.id}.${campo} = ${lido} fora de [${def.limites.join(', ')}]`);
      }
    }
  }

  // ---- o dinheiro
  if (e.entidades['mercado']) {
    const resto = dinheiroDoMundo(e);
    if (Math.abs(resto) > folgaDoDinheiro(e)) problemas.push(`o dinheiro do mundo soma ${resto.toFixed(2)}, não zero`);
  }
  problemas.push(...conferirDividas(e));
  if ((eu.n['dinheiro'] ?? 0) < -0.5) problemas.push(`a conta de quem joga está negativa (${(eu.n['dinheiro'] ?? 0).toFixed(2)}) sem contrato`);
  for (const a of [...ATIVOS, 'divida']) if ((eu.n[a] ?? 0) < -0.5) problemas.push(`eu.${a} negativo (${(eu.n[a] ?? 0).toFixed(2)})`);

  // ---- o tempo
  if (e.ano - e.anoNascimento !== e.idade) problemas.push(`o ano (${e.ano}) não é o nascimento (${e.anoNascimento}) mais a idade (${e.idade})`);
  for (const en of Object.values(e.entidades)) {
    if (en.tipo !== 'pessoa' && en.tipo !== 'animal') continue;
    if (en.vivo === false && en.morte === undefined) problemas.push(`${en.id} morreu sem ano de morte`);
    if (en.vivo !== false && en.morte !== undefined) problemas.push(`${en.id} está vivo com ano de morte`);
    if (en.nascimento !== undefined && en.nascimento > e.ano) problemas.push(`${en.id} nasce no futuro (${en.nascimento}, e o ano é ${e.ano})`);
    if (en.morte !== undefined && en.nascimento !== undefined && en.morte < en.nascimento) problemas.push(`${en.id} morreu (${en.morte}) antes de nascer (${en.nascimento})`);
  }
  if (eu.nascimento !== undefined) {
    for (const papel of ['mae', 'pai'] as const) {
      const x = e.entidades[papel];
      if (x?.nascimento !== undefined && eu.nascimento - x.nascimento < ANOS_ENTRE_GERACOES) problemas.push(`${papel} nasceu em ${x.nascimento}, e quem joga em ${eu.nascimento}`);
    }
    for (const en of Object.values(e.entidades)) {
      if (/^filho\d*$/.test(en.id) && en.nascimento !== undefined && en.nascimento - eu.nascimento < ANOS_ENTRE_GERACOES) problemas.push(`${en.id} nasceu em ${en.nascimento}, e quem joga em ${eu.nascimento}`);
    }
  }

  // Taxis: a morte vem antes do casamento no ano, e ninguém segue casado com quem morreu.
  if (eu.q['casado'] && e.entidades['amor']?.vivo === false) problemas.push('quem joga segue casado com quem já morreu');

  // ---- as empresas: a propriedade (o registro, as partes, a dona viva, nenhum ciclo) e o negócio
  problemas.push(...conferirPropriedade(e));
  // A rede de países, o espaço e as patentes têm uma dona só, do grupo (I-251, I-252).
  const comRede = Object.values(e.entidades).filter((x) => x.tipo === 'empresa' && valorDasFrentes(x) > 0);
  if (comRede.length > 1) problemas.push(`o que as frentes montaram tem ${comRede.length} donas (${comRede.map((x) => x.id).join(', ')})`);
  if (comRede.length === 1 && comRede[0] !== donaDasFrentes(e)) problemas.push(`o que as frentes montaram está com ${comRede[0]!.id}, que não é do grupo`);
  for (const en of Object.values(e.entidades)) {
    if (en.tipo !== 'empresa') continue;
    if ((en.n['caixa'] ?? 0) < -0.5) problemas.push(`${en.id}: caixa negativo (${(en.n['caixa'] ?? 0).toFixed(2)})`);
    const parte = en.n['participacao'];
    if (parte !== undefined && (parte < 0 || parte > 1 + 1e-9)) problemas.push(`${en.id}: participação ${parte} fora de 0 a 1`);
    if (c && en.vivo !== false && en.n['capacidade'] !== undefined) {
      const espaco = espacoNoMercado(e, c, en);
      if ((en.n['demanda'] ?? 0) > espaco * (1 + 1e-9) + 1) problemas.push(`${en.id} (${en.t['setor'] ?? '?'}): a demanda (${(en.n['demanda'] ?? 0).toExponential(3)}) passa do que o país compra do setor (${espaco.toExponential(3)})`);
    }
  }
  return problemas;
}
