/**
 * O panteão jogado (I-308): de cada lei do jogo, em quantas vidas ela aparece de verdade na linha do tempo de quem joga.
 * Código e teste não bastam: a que não aparece para ninguém está só no papel. Joga famílias de três gerações, com a
 * memória entre vidas, e conta só o que a tela mostra.
 *
 * `npm run panteao -- [--familias=200] [--exemplos] [--estrito]` (o estrito falha se alguma ficar abaixo do mínimo dela).
 * `npm run panteao -- --telas=PASTA` lê as vidas jogadas no navegador (scripts/jogada.cjs): só conta a linha que está no
 * livro e foi desenhada na tela, e lista a que está no livro e não apareceu.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { lerSave } from '../src/jogo/salvar.ts';
import { lembrarVida, novaMemoria } from '../src/motor/memoria.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { ESTRATEGIAS } from '../src/motor/robos.ts';
import { criarRng, misturar } from '../src/motor/rng.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { porqueDe } from '../src/motor/virada.ts';
import { nascer } from '../src/motor/vida.ts';
import { naLinhaDoTempo } from '../src/ui/formato.ts';
import { carregarConteudo } from './disco.ts';
import { viver } from './tunel-vida.ts';

const arg = (n: string, padrao: number): number => Number(process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1] ?? padrao);
const exemplos = process.argv.includes('--exemplos');
const c = carregarConteudo();
const FAMILIAS = arg('familias', 200);

type Pista = (h: Entrada, e: EstadoVida, porId: ReadonlyMap<number, Entrada>) => boolean;
const ref = (...r: (string | RegExp)[]): Pista => (h) => h.ref !== undefined && r.some((x) => (typeof x === 'string' ? h.ref === x : x.test(h.ref!)));
const mudou = (campo: RegExp, razao?: string): Pista => (h) => (h.mudancas ?? []).some((m) => campo.test(m.c) && (razao === undefined || m.r === razao));
const doArquivo = (arquivo: string): Pista => {
  const ids = new Set(carregarIds(arquivo));
  return (h) => h.ref !== undefined && ids.has(h.ref);
};
function carregarIds(arquivo: string): string[] {
  return (JSON.parse(readFileSync(new URL(`../conteudo/storylets/${arquivo}.json`, import.meta.url), 'utf8')) as { id: string }[]).map((x) => x.id);
}
const ou = (...p: Pista[]): Pista => (h, e, m) => p.some((x) => x(h, e, m));

const ESPERADOS = new Set(c.storylets.flatMap((s) => (s.escolhas ?? []).flatMap((x) => (x.espera ? [x.espera.silencio] : []))));

/** O que cada lei mostra a quem joga, e em que parte das vidas (a primeira e as seguintes) ela tem de aparecer. */
const LEIS: { nome: string; mostra: string; minimo: number; soDepois?: true; pista: Pista }[] = [
  { nome: 'Logos', mostra: 'o porquê embaixo da cena', minimo: 0.9, pista: (h, _e, m) => porqueDe(h, m) !== null },
  { nome: 'Chronos', mostra: 'a época que muda', minimo: 0.3, pista: ref(/^era:/) },
  { nome: 'Kairós', mostra: 'a decisão com prazo', minimo: 0.1, pista: (h) => { const s = c.porId.get(h.ref ?? ''); return ESPERADOS.has(h.ref ?? '') || (h.escolha !== undefined && s?.escolhas?.[h.escolha.indice]?.espera !== undefined); } },
  { nome: 'Pheme', mostra: 'o segredo e o boato', minimo: 0.2, pista: ou(doArquivo('59-segredos'), doArquivo('59-segredos-de-casa'), ref('o_boato_cresceu', /^regra:segredo/)) },
  { nome: 'Éris', mostra: 'a briga entre duas pessoas suas', minimo: 0.1, pista: ref('dois_que_nao_se_falam', 'o_dinheiro_entre_eles') },
  { nome: 'Hermes', mostra: 'mudar custa e afasta', minimo: 0.1, pista: ou(doArquivo('71-mudanca'), doArquivo('74-outro-pais'), ref('mudanca:mudar_cidade')) },
  { nome: 'Demiurgo', mostra: 'a cena montada de peças', minimo: 0.2, pista: ref(/^demiurgo/) },
  { nome: 'Mímesis', mostra: 'o filho imita', minimo: 0.05, pista: ref('o_seu_jeito_nele', 'mimesis:imitou') },
  { nome: 'Thymos', mostra: 'a pessoa que quer algo', minimo: 0.3, pista: ou(ref(/^vontade_/, /^frente:plano/), doArquivo('57-vontade')) },
  { nome: 'Dike', mostra: 'o crime que volta', minimo: 0.02, pista: ou(doArquivo('77-justica'), ref(/^dike/)) },
  { nome: 'Cloto', mostra: 'o nascimento', minimo: 0.05, pista: ou(ref('familia:chegada', /nasceu/), mudou(/^eu\.filhos$/)) },
  { nome: 'Átropos', mostra: 'a morte e o epitáfio', minimo: 0.95, pista: (h) => h.tipo === 'morte' },
  { nome: 'Ergane', mostra: 'a vaga disputada', minimo: 0.3, pista: ou(ref(/^carreira:candidatar/, 'a_caminhada_ate_a_vaga', 'a_vaga_e_o_endereco', 'a_vaga_que_volta', /^carreira:/)) },
  { nome: 'Pênia', mostra: 'a pobreza no corpo e na mesa', minimo: 0.15, pista: doArquivo('78-pobreza') },
  { nome: 'Prometeu e Métis', mostra: 'a pesquisa que abre outra', minimo: 0.05, pista: ref(/^frente:(pesquisa|descoberta)/, /^descoberta/, /^pesquisa:/, /^laboratorio/) },
  { nome: 'Kratos', mostra: 'o cargo que desgasta', minimo: 0.05, pista: ref(/^poder:/, /^governo:/) },
  { nome: 'Ethnos', mostra: 'o costume da rua', minimo: 0.05, soDepois: true, pista: ref('a_panela_na_calcada', /^o_povo_da_rua/) },
  { nome: 'Gaia', mostra: 'a seca, a cheia, a epidemia', minimo: 0.6, pista: ou(ref(/^terra:/), doArquivo('76-terra')) },
  { nome: 'Doxa', mostra: 'a crença do país em quem manda', minimo: 0.1, pista: ref('a_reuniao_que_ninguem_foi', 'a_fila_que_andou', 'a_vaquinha_do_buraco', 'a_cor_do_banco', 'o_cartaz_da_vacina', /^crenca:/) },
  { nome: 'Pronoia', mostra: 'a conta que chega antes', minimo: 0.05, pista: ref('a_conta_do_plano') },
  { nome: 'Eco', mostra: 'o gesto do antepassado', minimo: 0.15, soDepois: true, pista: ref('o_mesmo_gesto', 'eco:percebeu') },
  { nome: 'O Retorno, a lacuna', mostra: 'alguém ajuda e some', minimo: 0.1, pista: ref('a_conta_ja_paga', 'a_carteira_devolvida', 'a_mao_na_mochila', 'a_carta_sem_nome') },
  { nome: 'Mirmídones', mostra: 'a vida dos outros sob a mesma lei', minimo: 0.3, pista: ou(mudou(/^(?!eu|pais|lugar|empresa|setor|mercado|banco|tesouro)[a-z_0-9]+\.(saude|trabalho|doente)$/, 'epidemia'), ref(/^mirmidones/, /^terra:epidemia/)) },
  { nome: 'Philia e Lete', mostra: 'o laço que esfria e a mágoa que passa', minimo: 0.3, pista: ref(/^regra:(afast|esfri|pazes|rompeu|reconcil)/, /namoro_esfriou/, /quem_lembra/, /remorso/, /saudade/, 'pisa_em_ovos') },
  { nome: 'Agon', mostra: 'o ano calmo depois do agitado (só mede)', minimo: 0, pista: () => false },
];

interface Conta {
  primeira: number;
  depois: number;
  vezes: number;
  exemplo: string;
}
const contas = new Map<string, Conta>(LEIS.map((x) => [x.nome, { primeira: 0, depois: 0, vezes: 0, exemplo: '' }]));
let primeiras = 0;
let seguintes = 0;
function contar(e: EstadoVida, primeira: boolean, naTela?: (h: Entrada) => boolean): void {
  if (primeira) primeiras++;
  else seguintes++;
  const porId = new Map(e.historico.map((h) => [h.id, h]));
  const vistas = new Set<string>();
  for (const h of e.historico) {
    if (!naLinhaDoTempo(h) || (naTela && !naTela(h))) continue;
    for (const l of LEIS) {
      if (!l.pista(h, e, porId)) continue;
      const k = contas.get(l.nome)!;
      k.vezes++;
      if (!k.exemplo) k.exemplo = `${h.idade} anos, ${h.ref}: ${h.texto.slice(0, 160)}`;
      if (vistas.has(l.nome)) continue;
      vistas.add(l.nome);
      if (primeira) k.primeira++;
      else k.depois++;
    }
  }
}

const telas = process.argv.find((a) => a.startsWith('--telas='))?.split('=')[1];
let sumidas = 0;
if (telas) {
  const limpo = (t: string): string => t.replace(/\s+/g, ' ').trim();
  for (const nome of readdirSync(telas).filter((n) => n.endsWith('.json')).sort()) {
    const { save, tela, erros } = JSON.parse(readFileSync(`${telas}/${nome}`, 'utf8')) as { save: string; tela: Record<string, string>; erros: string[] };
    const { vida } = lerSave(save, c);
    if (!vida) throw new Error(`${nome}: o save não abriu`);
    for (const x of erros) console.log(`✗ ${nome}: ${x}`);
    const desenhada = (h: Entrada): boolean => limpo(tela[h.id] ?? '').includes(limpo(h.texto).slice(0, 60));
    for (const h of vida.historico) {
      if (!naLinhaDoTempo(h) || desenhada(h)) continue;
      sumidas++;
      if (sumidas <= 12) console.log(`? ${nome}, ${h.idade} anos, ${h.ref}: no livro e fora da tela: ${h.texto.slice(0, 110)}`);
    }
    contar(vida, nome.includes('-g0'), desenhada);
  }
  console.log(`${sumidas} linhas do livro não foram vistas na tela\n`);
} else {
  for (let f = 0; f < FAMILIAS; f++) {
    const estrategia = ESTRATEGIAS[f % ESTRATEGIAS.length]!;
    let memoria = novaMemoria();
    let e = nascer(c, { semente: misturar(f, 4242), ano: 2026 });
    for (let g = 0; g < 3; g++) {
      viver(c, e, estrategia, criarRng(misturar(f, g, 9)), memoria);
      contar(e, g === 0);
      memoria = lembrarVida(memoria, e);
      if (g === 2 || !herdeiroPossivel(e, c)) break;
      e = continuarComoHerdeiro(e, c);
    }
  }
}
const pct = (n: number, d: number): string => `${((100 * n) / Math.max(1, d)).toFixed(0)}%`.padStart(5);
console.log(`${primeiras} primeiras vidas e ${seguintes} de quem herdou\n`);
console.log(`${'lei'.padEnd(22)} ${'1ª vida'.padStart(8)} ${'depois'.padStart(8)} ${'por vida'.padStart(9)}  o que mostra`);
let abaixo = 0;
for (const l of LEIS) {
  const k = contas.get(l.nome)!;
  const parte = l.soDepois ? k.depois / Math.max(1, seguintes) : k.primeira / Math.max(1, primeiras);
  const falta = parte < l.minimo;
  if (falta) abaixo++;
  console.log(`${falta ? '✗' : ' '} ${l.nome.padEnd(20)} ${pct(k.primeira, primeiras).padStart(8)} ${pct(k.depois, seguintes).padStart(8)} ${(k.vezes / (primeiras + seguintes)).toFixed(2).padStart(9)}  ${l.mostra}${falta ? ` (mínimo ${pct(l.minimo, 1).trim()})` : ''}`);
  if (exemplos && k.exemplo) console.log(`      ${k.exemplo}`);
}
if (abaixo > 0 && process.argv.includes('--estrito')) process.exit(1);
