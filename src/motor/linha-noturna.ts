import { empresasDe } from './campos.ts';
import { dinheiroLivre, eu, pais } from './laboratorio.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

// A turma compartilha uma van com trabalhadores do turno da noite.
// Valores anuais em reais do jogo para um serviço fretado de dez meses.
export const TURNOS = ['Parada','Escola','Fábrica','Duas paradas','Conselho'] as const;
const CUSTO_DE_UM_ANO = 20000;
export const MEMORIAS_DA_LINHA = {
  contou_passageiros: 'A lista de Joana trouxe três alunos.',
  van_da_turma: 'Duas famílias que dividiram a van voltaram a procurar a linha.',
  turno_da_escola: 'O novo horário trouxe quatro alunos.',
  turno_da_fabrica: 'O acordo da lavanderia trouxe cinco trabalhadores.',
  rede_de_aprendizes: 'Os aprendizes ajudam dois colegas a concluir o curso.',
  roteiro_de_pecas: 'A lista de fornecedores poupa R$ 750 em manutenção.',
  radio_de_madeira: 'O rádio ajuda a antecipar panes.',
  mapa_das_quedas: 'O mapa de Bia ajuda a evitar trechos sem luz.',
  ouvido_de_bancada: 'O diagnóstico da oficina reduz o risco de pane.',
  alerta_do_bairro: 'Os comerciantes avisam o motorista antes de uma queda.',
  escuta_aberta: 'A escola consegue manter o curso nas noites de pane.',
} as const;

export function memoriaDaLinha(e: EstadoVida) {
  return Object.entries(MEMORIAS_DA_LINHA).flatMap(([id,texto]) => {
    const marca = eu(e).q[id];
    return marca ? [{ id, ano:marca.ano, causa:marca.causa, texto }] : [];
  });
}

/** Quem paga a van: a empresa de serviços da cidade, se tiver folga para um ano com pane; senão, a de maior folga. */
export function operadora(e:EstadoVida) {
  const cobre = (x:Entidade) => Number(x.t.nucleo === 'cidade' && dinheiroLivre(e,x) >= CUSTO_DE_UM_ANO);
  return empresasDe(e).filter(x=>!x.q.holding && !x.t.pais)
    .sort((a,b)=>cobre(b) - cobre(a) ||
      dinheiroLivre(e,b) - dinheiroLivre(e,a))[0];
}

export function estimarLinha(e:EstadoVida, via:number, pane=false) {
  const q = eu(e).q;
  const n = pais(e).n;
  const escola = via === 1 || via === 3;
  const fabrica = via === 2 || via === 3;
  const lotacao = via === 3 ? 26 : 18;
  const procura = 10 + (q.contou_passageiros ? 3 : 0) + (q.van_da_turma ? 2 : 0)
    + (q.turno_da_escola ? 4 : 0) + (n.programa_v === 2 ? 5 : 0);
  const vagas = Math.max(0,15 + (q.turno_da_fabrica ? 5 : 0) -
    (pais(e).q.recessao ? 4 : 0) - Math.round((e.entidades.lugar?.n.desemprego ?? .08) * 20));
  const alunos = escola ? Math.min(procura,via === 3 ? 13 : lotacao) : 0;
  const equipe = fabrica ? Math.min(vagas,lotacao-alunos) : 0;
  const usuarios = alunos + equipe;
  const risco = Math.max(2,16 + (pais(e).q.crise ? 12 : 0) - (q.radio_de_madeira ? 2 : 0)
    - (q.mapa_das_quedas ? 4 : 0) - (q.ouvido_de_bancada ? 4 : 0) - (q.alerta_do_bairro ? 3 : 0)
    - (n.bateria_v ? 5 : 0));
  const mensal = alunos * 85 + equipe * 115;
  const receita = mensal * (pane ? 8 : 10);
  const custo = (via === 3 ? 15400 : 8350) + 115 * usuarios + (pane ? 2100 : 0) -
    (q.roteiro_de_pecas ? 750 : 0) - (n.caio_v === 2 ? 600 : 0);
  const formados = Math.min(alunos, Math.floor(alunos * (pane && !q.escuta_aberta ? .18 : .42)) +
    (q.rede_de_aprendizes ? 2 : 0));
  const vagasPreenchidas = Math.min(equipe,Math.floor(equipe * .15) + (n.formados_v ? 1 : 0));
  return {via,lotacao,usuarios,alunos,equipe,risco,formados,vagasPreenchidas,receita,custo,saldo:receita-custo};
}

export function parecerDaLinha(e:EstadoVida) {
  const x = operadora(e);
  const livre = x ? dinheiroLivre(e,x) : 0;
  const opcoes = [1,2,3].map(via=>{
    const normal = estimarLinha(e,via);
    const falha = estimarLinha(e,via,true);
    const esperado = Math.round(normal.saldo + (falha.saldo - normal.saldo) * normal.risco / 100);
    const prudente = eu(e).t.prioridade_v === 'caixa';
    const autorizada = livre >= falha.custo && esperado > 0 && (!prudente || falha.saldo >= 0);
    const prioridade = !prudente && (pais(e).n.formados_v ?? 0)<8 && !pais(e).n.pecas_v;
    return { ...normal,esperado,autorizada,nota:esperado + (prioridade ? 480*normal.formados : 0) };
  });
  const melhor = opcoes.filter(p=>p.autorizada).sort((a,b)=>b.nota-a.nota)[0];
  return {x,livre,opcoes,melhor};
}
