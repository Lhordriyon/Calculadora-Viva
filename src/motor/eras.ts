/** Futuros condicionais. Nunca somar os anos, recursos ou potência deste
 * cenário ao mundo contemporâneo da partida. */
import { definirNumero, definirTexto } from './livro.ts';
import { misturar } from './rng.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

// Energy Institute, Statistical Review 2025, oferta mundial em 2024.
// Interpolação de Sagan em watts. Só a referência inicial é observacional.
export const WATTS_TERRA = 592e18 / (366 * 86400);
export const kardashev = (watts: number) => (Math.log10(watts) - 6) / 10;

type Escolha = [nome: string, efeito: string, margem: number, dados: number];
interface Era {
  titulo: string;
  prazo: string;
  logW: number;
  cena: string;
  opcoes: [Escolha, Escolha];
}
const eras: Era[] = [
  { titulo: 'O último cabo', prazo: 'séculos', logW: 16,
    cena: 'Uma tempestade isola a primeira cidade orbital. As duas redes disputam a última janela de lançamento.',
    opcoes: [['Enviar baterias', 'As clínicas atravessam a noite. A rede planetária ganha uma reserva.', 3, -1],
      ['Levar o observatório', 'As cidades dividem energia. Os dados ajudam a prever a próxima tempestade.', -2, 4]] },
  { titulo: 'Um arquipélago de luz', prazo: 'milênios', logW: 23,
    cena: 'O enxame de coletores cresce ao redor da estrela. Um grupo quer usar o material dos próximos espelhos para fundar uma escola no escuro.',
    opcoes: [['Financiar a escola', 'A primeira turma encontra uma maneira de testar espelhos menores.', -2, 4],
      ['Reparar coletores', 'As oficinas devolvem energia a três habitats. A escola abre em turnos.', 3, 0]] },
  { titulo: 'A segunda infância', prazo: 'dezenas de milênios', logW: 26,
    cena: 'A filha da primeira navegadora já envelheceu quando a resposta da estrela vizinha chega. As colônias querem escolher o próprio destino.',
    opcoes: [['Compartilhar projetos', 'Nasce uma federação de oficinas autônomas.', 2, 1],
      ['Lançar sondas', 'Os mapas confirmam uma sequência de estrelas com recursos acessíveis.', -3, 5]] },
  { titulo: 'A biblioteca em órbita', prazo: 'milhões de anos', logW: 31,
    cena: 'A frota chega a um buraco negro de massa extrema. Os habitats ficam em órbitas estáveis distantes. Só os instrumentos se aproximam. Nenhum sinal volta do interior do horizonte.',
    opcoes: [['Cruzar relógios', 'Comparar pulsos em órbitas diferentes revela uma anomalia nos dados.', -2, 4],
      ['Garantir o regresso', 'O abrigo externo passa a receber sondas de várias gerações.', 3, 1]] },
  { titulo: 'A medida impossível', prazo: 'milhões de anos', logW: 36,
    cena: 'Uma hipótese de gravidade quântica prevê um desvio minúsculo. Uma equipe suspeita do relógio. Para defender uma teoria unificada, é preciso arriscar perdê-la.',
    opcoes: [['Refazer o detector', 'O desvio diminui. Uma previsão inédita sobrevive ao teste independente.', -3, 5],
      ['Abrir os dados', 'Outra galáxia descarta a primeira equação. A versão corrigida resiste a novas medições.', 1, 2]] },
  { titulo: 'O inverno das estrelas', prazo: 'eras estelares', logW: 30,
    cena: 'A teoria unificada deste cenário não anula a entropia. Estrelas se apagam. Cada despertar consome parte da energia livre que resta.',
    opcoes: [['Alternar despertares', 'As comunidades preservam os arquivos e escolhem quando se reencontrar.', 4, -2],
      ['Investigar o vazio', 'A última geração de instrumentos encontra um padrão ainda sem explicação.', -2, 4]] },
  { titulo: 'Depois do último céu', prazo: 'tempo indeterminado', logW: 20,
    cena: 'Aqui começa a fantasia. Imagine que o padrão permita enviar informação a um universo jovem. Só uma mensagem atravessa. Quem recebe decide o que fazer.',
    opcoes: [['Enviar uma memória', 'Do outro lado, alguém escuta a água da primeira torneira e constrói uma casa.', 3, 0],
      ['Enviar a biblioteca', 'O primeiro livro aberto do outro lado contém mais perguntas que respostas.', -1, 4]] },
];

const ecos = [
  ['O mar de vidro', 'As cidades flutuam em um oceano que guarda os sons dos mortos.', 'Guardar os cantos', 'Devolver o silêncio'],
  ['A ilha das horas', 'Duas margens do mesmo rio vivem calendários diferentes.', 'Construir uma ponte', 'Traduzir os calendários'],
  ['Um sol emprestado', 'A luz desta estrela tem dono. A noite pertence a todos.', 'Fundar um observatório', 'Dividir os refletores'],
  ['A árvore de luas', 'Cada fruto carrega a memória de uma espécie da Terra.', 'Abrir o arquivo', 'Plantar um bosque'],
] as const;

export function futuro(e: EstadoVida) {
  const { n, t } = e.entidades['pais']!;
  const etapa = n['era'] ?? 0;
  const margem = n['margem_era'] ?? (n['via_ciclo'] === 1 ? 9 : 6);
  const dados = n['dados_era'] ?? (n['via_ciclo'] === 2 ? 6 : 3);
  const semente = n['eco_era'] ?? e.semente;
  const ciclo = Math.max(0, etapa - eras.length + 1);
  const [titulo, cena, a, b] = ecos[(Math.floor(semente / 4) + ciclo) % ecos.length]!;
  const era: Era = eras[etapa] ?? {
    titulo: titulo + ' · ' + ciclo, prazo: 'novo universo', logW: 0,
    cena: cena + (dados > margem ? ' O arquivo prevê um conflito por recursos.' : ' Há abrigo, mas a memória começa a falhar.'),
    opcoes: [[a, 'Uma geração preserva o que aprendeu. A próxima terá menos reservas.', -2, 3],
      [b, 'As comunidades ganham tempo e escolhem o que deixar para trás.', 3, -1]],
  };
  const watts = etapa ? (n['potencia_era'] ?? 0) : WATTS_TERRA;
  const falta = etapa === 4 && dados < 9 ? 'A teoria precisa de 9 pontos de evidência.' :
    etapa === 6 && dados < 10 ? 'A travessia precisa de 10 pontos de evidência.' : '';
  return { etapa, margem, dados, era, watts, falta, ciclo, semente, memoria: t['mensagem_era'] };
}

export function travaDaEra(e: EstadoVida, escolha: 0 | 1 | 2) {
  if (![0, 1, 2].includes(escolha)) return 'escolha uma rota';
  const f = futuro(e);
  if (escolha === 2) return f.falta || f.margem < 4 || f.dados < 3 ? null : 'a expedição já está pronta';
  const [, , m, d] = f.era.opcoes[escolha];
  return f.falta || (f.margem + m < 1 || f.dados + d < 0 ? 'reorganize a expedição primeiro' : null);
}

export function simularEra(e: EstadoVida, reg: Mudanca[], escolha: 0 | 1 | 2) {
  const f = futuro(e);
  const espera = escolha === 2;
  const [nome, efeito, m, d]: Escolha = espera
    ? ['Reorganizar', 'A missão cedeu uma janela de lançamento para repetir medições e restaurar reservas.', 2, 3]
    : f.era.opcoes[escolha];
  const mudou = (campo: string, v: number) => definirNumero(e, reg, 'pais', campo, v);
  mudou('margem_era', Math.min(15, f.margem + m));
  mudou('dados_era', Math.min(20, f.dados + d));
  if (!espera) {
    mudou('era', f.etapa + 1);
    mudou('eco_era', misturar(f.semente, f.etapa, escolha, f.dados));
    mudou('potencia_era', f.era.logW ? 10 ** f.era.logW : 0);
  }
  definirTexto(e, reg, 'pais', 'mensagem_era', efeito);
  return { texto: 'Futuro simulado · ' + f.era.titulo + '. ' + efeito, resumo: 'Simulação · ' + nome };
}
