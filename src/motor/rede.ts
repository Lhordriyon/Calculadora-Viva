import { AMIGOS, FILHOS, IRMAOS, PARCEIROS, type Parceiro } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { decidir } from './decisao.ts';
import { movimentar } from './economia.ts';
import { ENSAIOS, RAMOS, RAMO_IDS, type Ramo, type Rotina } from './fronteiras.ts';
import { cadeira, descobriu, eu, noticia, pais, prontas, sorte, unidade } from './laboratorio.ts';
import { definirNumero, definirTexto, somar } from './livro.ts';
import { governoAtual, jogadorGoverna, nomeDoGoverno } from './pais.ts';
import { impostoDaEmpresa } from './negocio.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const REGIOES = ['pais', ...PARCEIROS] as const;
export type Regiao = 'pais' | Parceiro;
const blocos = {
  pais: ['Presidência', 'República', 'Pluralismo', 'Tradições cristãs, afro-brasileiras e outras'],
  federacao: ['Presidência', 'Federação', 'Liberalismo', 'Comunidades cristãs e seculares'],
  celeste: ['Conselho de Estado', 'República', 'Desenvolvimentismo', 'Tradições orientais e seculares'],
  liga: ['Chancelaria', 'União parlamentar', 'Social-democracia', 'Comunidades religiosas e seculares'],
  pacto: ['Secretaria rotativa', 'Confederação', 'Cooperativismo', 'Tradições locais e cristãs'],
};
const representantes = [
  ['Rosa Freire', 'Levi Campos', 'Eva Luz'], ['Maya Wells', 'Sam Foster', 'Ali Reed'],
  ['Lin Wei', 'Jin Wang', 'Min Li'], ['Elisa Klein', 'Davi Morel', 'Sofia Costa'], ['Luz Rocha', 'Mila Cruz', 'Caio Reis'],
];
export function ficha(e: EstadoVida, c: Conteudo, id: Regiao) {
  const [cargo, forma, linha, cultura] = blocos[id];
  const br = id === 'pais';
  const lider = representantes[REGIOES.indexOf(id)]![(Math.floor(e.ano / 4) + e.semente % 3 + 3) % 3];
  const regime = br && pais(e).q['regime'];
  const voce = br && jogadorGoverna(e, c) && governoAtual(e) === 'voce';
  const eleicao = br && !voce ? e.historico.findLast(h => h.ref?.startsWith('governo:')) : undefined;
  return {
    cargo: voce ? c.mundo.cargos.find(x => x.id === eu(e).t['cargo'])?.nome.split('|')[eu(e).genero === 'f' ? 1 : 0] ?? cargo : regime ? 'Chefia de Estado' : cargo,
    forma: regime ? 'Regime' : br && eu(e).t['cargo'] === 'rei' && voce ? 'Monarquia' : forma,
    linha: br ? nomeDoGoverno(e, c) : linha,
    cultura, lider: voce ? eu(e).nome : lider, eleicao: eleicao?.ano,
  };
}
export const adesao = (e: EstadoVida, id: Regiao) => pais(e).n['rede_' + id] ?? 0;
export const convenios = (e: EstadoVida) => REGIOES.filter(id => adesao(e, id) > 0);
export const participacao = (e: EstadoVida) => pais(e).n['carta_h'] ?? 0;
export const rosto = (e: EstadoVida) => eu(e).t['rosto_h'] === 'sim';
export const bloqueada = (e: EstadoVida, id: Regiao) => id !== 'pais' &&
  (!!e.entidades[id]?.q['sancao'] || !!e.entidades[id]?.q['guerra'] || (e.entidades[id]?.n['relacao'] ?? 0) < 30);
export function motivoDoPacto(e: EstadoVida, id: Regiao) {
  if (!REGIOES.includes(id) || !e.entidades[id]) return 'escolha um território';
  if (adesao(e, id)) return 'já há convênio';
  if (bloqueada(e, id)) return 'relações externas interrompidas';
  if (!unidade(e, id === 'pais' ? 'cidade' : 'rede')) return id === 'pais' ? 'abra Serviços públicos' : 'abra Serviços globais';
  if (id !== 'pais' && !adesao(e, 'pais')) return 'faça o primeiro piloto no Brasil';
  if (eu(e).t['consulta_h']) return 'há uma decisão em andamento';
  return null;
}

export function apoioLocal(e: EstadoVida, id: Regiao) {
  const relacao = id === 'pais' ? pais(e).n['aprovacao'] ?? 50 : e.entidades[id]?.n['relacao'] ?? 50;
  const modelo = pais(e).n['via_iris'];
  const resultado = (modelo === 1 ? 6 : modelo === 2 ? -3 : 0) + (id === 'pais' && pais(e).n['via_mata'] === 2 ? 5 : 0);
  const exemplo = Math.min(10, convenios(e).length * 2) +
    Math.min(3,Math.floor((pais(e).n.beneficio_v ?? 0) / 40)) + (pais(e).n.cap_auditoria ? 2 : 0);
  const crise = pais(e).q['crise'] ? 10 : 0;
  const imagem = rosto(e) ? ((eu(e).n['popularidade'] ?? 50) - 45) / 4 : 0;
  return Math.max(10, Math.min(90, Math.round(35 + relacao / 3 + resultado + exemplo + imagem - crise +
    Math.min(12, prontas(e).length) + (cadeira(e, 'auditoria') ? 5 : 0) + participacao(e) * 2)));
}

export function anoDaRede(e: EstadoVida, reg: Mudanca[]) {
  const consulta = eu(e).t['consulta_h'];
  if (!consulta && !convenios(e).length && !participacao(e)) return;
  const ataque = sorte(e, 644) < 9;
  const perda = ataque ? (cadeira(e, 'auditoria') ? 3 : 19) : 0;
  const noticias: string[] = [];
  if (ataque && convenios(e).length) noticias.push(cadeira(e, 'auditoria') ?
    'A auditoria identificou uma tentativa de espionagem comercial. A equipe isolou o incidente e avisou os clientes.' :
    'Um relatório reservado vazou. Os clientes foram avisados e parte deles saiu da rede.');
  for (const id of convenios(e)) {
    const fornecedor = unidade(e, id === 'pais' ? 'cidade' : 'rede');
    const apoio = apoioLocal(e, id);
    const delta = Math.round((apoio - adesao(e, id)) / 5) + Number(cadeira(e, 'cuidado')) * 2 - perda -
      (apoio < 50 ? 10 : 0) - (pais(e).q['recessao'] ? 5 : 0);
    const novo = !fornecedor || bloqueada(e, id) ? 0 : Math.max(0, Math.min(95, adesao(e, id) + delta));
    definirNumero(e, reg, 'pais', 'rede_' + id, novo);
    if (!novo) noticias.push(e.entidades[id]!.nome + ' saiu do convênio.');
  }
  if (consulta) {
    const reforma = consulta === 'carta';
    const id = REGIOES.find(x => x === consulta) ?? 'pais';
    definirTexto(e, reg, 'eu', 'consulta_h', '');
    const voto = Math.max(0, Math.min(100, apoioLocal(e, id) + sorte(e, 744 + REGIOES.indexOf(id)) % 41 - 20 - perda - (reforma ? 10 : 0)));
    const passou = voto > 50 && (reforma ? adesao(e, 'pais') >= 25 && !pais(e).q['regime'] : !motivoDoPacto(e, id));
    if (passou && reforma) somar(e, reg, 'pais', 'carta_h', 1);
    if (passou && !reforma) definirNumero(e, reg, 'pais', 'rede_' + id, 10);
    const objeto = reforma ? 'Orçamento participativo' : 'Piloto em ' + e.entidades[id]!.nome;
    noticias.push(objeto + ' · ' + voto + '% a favor. ' + (passou ? reforma ? 'A assembleia ganhou uma nova atribuição.' : 'A primeira turma aderiu.' :
      voto <= 50 ? 'A comunidade recusou a proposta.' : 'As condições para o contrato mudaram. A execução foi suspensa.'));
  }
  if (adesao(e, 'pais') && !pais(e).q['regime']) {
    const fracao = adesao(e, 'pais') / 100;
    if (descobriu(e, 'mata')) somar(e, reg, 'pais', 'habitat_h', Math.round((pais(e).n['via_mata'] === 1 ? 15 : 10) * fracao));
    somar(e, reg, 'pais', 'saude', (pais(e).n['via_berco'] === 1 ? 0.18 : 0.1) * fracao);
    somar(e, reg, 'pais', 'educacao', 0.08 * participacao(e) * fracao);
  }
  if (noticias.length) noticia(e, 'rede:decisao', noticias.join(' '), ['horizonte:consulta', 'descoberta:praca']);
}

export const plano = (e: EstadoVida, r: Ramo) => eu(e).n['plano_' + r] ?? 0;
export const preco = (r: Ramo, nivel: number) => RAMOS[r].preco * ([0, 1, 3, 6][nivel] ?? 0);
export const anuidade = (e: EstadoVida) => RAMO_IDS.reduce((s, r) => s + preco(r, plano(e, r)), 0);
export function concierge(e: EstadoVida) {
  const mulher = eu(e).genero === 'm';
  const ano = eu(e).n['inicio_guia'] || e.ano;
  const turno = Math.floor((e.ano - ano) / 6);
  const nome = (mulher ? ['Aurora', 'Yara', 'Clara'] : ['Caio', 'André', 'Theo'])[turno % 3]!;
  const n = eu(e).n;
  const escolha = eu(e).t['rotina_h'];
  const rotina = escolha && ['repouso', 'passeio', 'aprender', 'estilo'].includes(escolha) ? escolha as Exclude<Rotina, 'livre'> :
    (n['saude'] ?? 50) < 60 ? 'repouso' : (n['felicidade'] ?? 50) < 60 ? 'passeio' :
    descobriu(e, 'pele') && (n['aparencia'] ?? 50) < 60 ? 'estilo' : e.ano % 2 ? 'aprender' : 'passeio';
  const lugar = e.entidades['lugar']?.nome ?? 'casa';
  const novidade = pais(e).n.caio_v === 2 && e.ano % 3 === 1 ? 'a oficina de Caio, o técnico da padaria' :
    pais(e).n.cap_lazer && e.ano % 2 === 0 ? 'um concerto tátil criado pelo seu laboratório' :
    pais(e).n['via_mata'] === 2 && e.ano % 3 === 0 ? 'um parque na nascente' : ['um cinema ao ar livre', 'uma oficina de fotografia', 'uma noite de jazz', 'um jardim de esculturas', 'um jantar às cegas', 'uma sessão de planetário'][(e.ano + turno) % 6];
  const texto = {
    repouso: 'Você parece sem fôlego. Reservei a manhã para uma caminhada leve e protegi a noite de reuniões.',
    passeio: 'Sábado em ' + lugar + '. Descobri ' + novidade + '. Deixei a tarde livre para você escolher com quem ir.',
    aprender: 'Na quarta, você acompanha uma equipe de pesquisa. No domingo, me conta o que faria diferente.',
    estilo: 'Sexta no ateliê. Leve sua peça favorita. Vamos montar o resto em torno dela.',
  }[rotina];
  return { nome, mulher, idade: 24 + (e.ano - ano) % 6, rotina, texto };
}

// Um encontro por ano de serviço pago. A proposta usa as pessoas desta vida
// e o mesmo cálculo de confiança usado nos demais pedidos do jogo.
export function convite(e: EstadoVida) {
  const candidatos = ['amor', ...AMIGOS, ...FILHOS, ...IRMAOS, 'mae', 'pai']
    .map(x => e.entidades[x]).filter((x): x is Entidade => !!x?.vivo && !x.q['ausente'] && !x.q['rompido']
      && e.ano - (x.nascimento ?? e.ano) >= 18 && (x.n['vinculo'] ?? 0) > 20);
  const pessoa = candidatos.length ? candidatos[sorte(e, 510) % candidatos.length] : undefined;
  const roteiros = [
    ['Um filme na praça', 'Os créditos acabaram. A conversa sobre a cena final durou até a praça esvaziar.'],
    ['Uma aula de cerâmica', 'A tigela saiu torta. Ganhou o melhor lugar da cozinha.'],
    ['Uma noite no planetário', 'A luz voltou e o teto ficou pequeno. Na saída, foi difícil olhar para o chão.'],
    ['Um passeio de trem', 'A janela devolveu uma cidade que você só conhecia pelas contas da empresa.'],
    ['Um jantar às cegas', 'Na primeira garfada, uma lembrança da infância veio inteira.'],
    ['Uma oficina de música', 'Você guardou a primeira gravação. Dá para ouvir uma risada no meio do refrão.'],
  ] as const;
  const [programa, cena] = roteiros[(e.ano + e.semente % 6) % 6]!;
  return { pessoa, programa, cena };
}

export function passeio(e: EstadoVida, c: Conteudo, reg: Mudanca[], junto: boolean) {
  const { pessoa, programa, cena } = convite(e);
  definirNumero(e, reg, 'eu', 'convite_h', e.ano);
  const aceitou = junto && pessoa && sorte(e, 511) < decidir(e, c, pessoa.id, 'aceitar').chance * 100;
  if (aceitou) somar(e, reg, pessoa.id, 'vinculo', 3, 'convite');
  somar(e, reg, 'eu', 'felicidade', aceitou ? 3 : 2, 'convite');
  const companhia = junto && pessoa ? pessoa.nome + (aceitou ? ' foi com você. ' : ' preferiu ficar em casa. Você foi mesmo assim. ') : 'Você tirou a tarde para si. ';
  return { texto: programa + '. ' + companhia + cena, resumo: programa };
}

// Venda de licença anual. O serviço adicional não altera a quantidade de bens
// vendidos pela fábrica. Contrapartidas e custo de atendimento ficam no livro.
function vender(e: EstadoVida, reg: Mudanca[], x: Entidade, r: Ramo, pessoal: number) {
  const entregas = ENSAIOS.filter(p => p.ramo === r && descobriu(e, p.id)).length;
  const internacional = r === 'rede';
  const alcance = internacional ? PARCEIROS.reduce((s, id) => s + adesao(e, id), 0) : adesao(e, 'pais');
  const capacidade = Math.floor((x.n['capacidade'] ?? 0) * 0.1 / RAMOS[r].preco);
  const procura = r === 'cidade' || internacional ? alcance : 4 + alcance + (rosto(e) ? Math.round((eu(e).n['popularidade'] ?? 50) / 5) : 0);
  const clientes = Math.min(capacidade, Math.round(procura * entregas * (pais(e).q['crise'] ? 0.5 : 1)));
  const vendas = clientes * RAMOS[r].preco;
  definirNumero(e, reg, x.id, 'clientes_h', clientes);
  if (vendas + pessoal <= 0) return;
  if (pessoal) {
    movimentar(e, reg, { dinheiro: -pessoal, contraparte: x.id }, 'eu', 'assinatura');
    somar(e, reg, x.id, 'caixa', pessoal, 'assinatura', 'eu');
  }
  if (vendas) somar(e, reg, x.id, 'caixa', vendas, 'licencas', internacional ? 'exterior' : 'mercado');
  const modelo = pais(e).n['via_iris'];
  const taxa = (unidade(e, 'fabrica') && r !== 'fabrica' ? 55 : 65) + (modelo === 1 ? 5 : modelo === 2 ? -5 : 0);
  const custo = Math.ceil((vendas + pessoal) * taxa / 100);
  const imposto = Math.round((vendas + pessoal - custo) * impostoDaEmpresa(e));
  const liquido = vendas + pessoal - custo - imposto;
  somar(e, reg, x.id, 'caixa', -custo, 'atendimento', 'mercado');
  somar(e, reg, x.id, 'caixa', -imposto, 'imposto', 'tesouro');
  somar(e, reg, x.id, 'impostos', imposto);
  const pib = pais(e).n['pib'] ?? 0;
  if (pib > 0) somar(e, reg, 'pais', 'divida', -100 * imposto / pib, 'impostos_das_empresas');
  somar(e, reg, x.id, 'receita', vendas + pessoal);
  somar(e, reg, x.id, 'lucro', liquido);
  somar(e, reg, x.id, 'valor', liquido);
}

export function anoDosServicos(e: EstadoVida, reg: Mudanca[]) {
  const n = eu(e).n;
  const pausas: string[] = [];
  for (const r of RAMO_IDS) {
    const x = unidade(e, r);
    const nivel = plano(e, r);
    let valor = preco(r, nivel);
    if (nivel && (!x || e.idade < 18 || (n['dinheiro'] ?? 0) < valor)) {
      definirNumero(e, reg, 'eu', 'plano_' + r, 0);
      pausas.push(RAMOS[r].produto);
      valor = 0;
    }
    if (!x) continue;
    vender(e, reg, x, r, valor);
    if (!valor) continue;
    if (r === 'vida') {
      definirNumero(e, reg, 'eu', 'ano_guia', e.ano);
      const guia = concierge(e);
      const atributo = { repouso: 'saude', estilo: 'aparencia', aprender: 'inteligencia', passeio: 'felicidade' }[guia.rotina];
      somar(e, reg, 'eu', atributo, nivel, 'assinatura');
      if (nivel >= 2 && descobriu(e, 'pulso')) somar(e, reg, 'eu', 'saude', pais(e).n['via_berco'] === 2 ? 2 : 1, 'assinatura');
      if (nivel === 3 && descobriu(e, 'pele')) somar(e, reg, 'eu', 'aparencia', 1, 'assinatura');
      definirTexto(e, reg, 'eu', 'diario_h', guia.nome + ' · ' + guia.texto);
    } else if (r === 'fabrica') {
      somar(e, reg, 'eu', 'inteligencia', 1, 'assinatura');
      if (descobriu(e, 'atlas')) somar(e, reg, 'eu', 'felicidade', 1, 'assinatura');
    } else somar(e, reg, 'eu', r === 'cidade' ? 'saude' : 'felicidade', 1, 'assinatura');
  }
  if (pausas.length) noticia(e, 'rede:pausa', 'Assinatura encerrada sem cobrança por falta de saldo ou de fornecedor. ' + pausas.join(', ') + '.', ['horizonte:plano']);
}
