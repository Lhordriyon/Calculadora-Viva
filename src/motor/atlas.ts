import { RAMOS, type Ramo } from './fronteiras.ts';

// Ordem persistente. O código é a posição no catálogo + 1. Nunca reordenar.
// Uma hipótese identifica uma técnica, um problema de campo e uma arquitetura.
// Guardamos só os códigos validados e o experimento em curso em cada partida.
export const CAMPOS = [
  ['Energia', 'padarias', 'clínicas', 'moradias', 'escolas', 'ônibus', 'irrigação', 'abrigos', 'oficinas', 'estufas', 'laboratórios'],
  ['Recursos', 'nascentes', 'reservatórios', 'hortas', 'cozinhas', 'recifes', 'mangues', 'viveiros', 'parques', 'aldeias', 'ilhas'],
  ['Autonomia', 'famílias', 'cuidadores', 'pessoas idosas', 'atletas', 'estudantes', 'artistas', 'viajantes', 'gestantes', 'crianças', 'socorristas'],
  ['Máquinas', 'tecelagens', 'calçadistas', 'minas', 'hospitais', 'portos', 'armazéns', 'ferrovias', 'obras', 'reciclagem', 'estaleiros'],
  ['Instituições', 'municípios', 'cooperativas', 'universidades', 'bibliotecas', 'secretarias', 'tribunais', 'consórcios', 'associações', 'bairros', 'refugiados'],
  ['Fronteira', 'satélites', 'sondas', 'docas', 'roças orbitais', 'oficinas lunares', 'naves', 'colônias', 'telescópios', 'habitats', 'observatórios gravitacionais'],
] as const;

// Título, teste de campo, pré-requisito de Horizontes, unidade e resultado medido.
type Linha = readonly [string, string, string, Ramo, string];
export const LINHAS: readonly Linha[] = [
  ['Cofre térmico', 'guardar o frio de madrugada para atravessar o pico de calor', 'tempo', 'fabrica', 'frio'],
  ['Vidro de duas estações', 'devolver à noite o calor retido nas fachadas', 'energia', 'fabrica', 'energia'],
  ['Bateria de bairro', 'isolar um trecho em pane e dividir a reserva entre vizinhos', 'energia', 'cidade', 'energia'],
  ['Fio de luz', 'transformar vibração de estruturas em energia de emergência', 'iris', 'fabrica', 'energia'],
  ['Relógio de carga', 'antecipar picos e negociar horários de consumo', 'iris', 'cidade', 'frio'],
  ['Névoa potável', 'condensar umidade com menor gasto de energia', 'agua', 'cidade', 'agua'],
  ['Rio poroso', 'reter sedimentos sem bloquear a passagem da fauna', 'mata', 'cidade', 'habitat'],
  ['Chuva de volta', 'recuperar água de exaustores antes da dispersão', 'agua', 'fabrica', 'agua'],
  ['Raiz sentinela', 'localizar perda de umidade sem escavar o solo', 'mata', 'cidade', 'habitat'],
  ['Pomar móvel', 'cultivar alimentos em módulos que acompanham a luz', 'ciclo', 'rede', 'alimento'],
  ['Voz à mão', 'traduzir intenção de movimento em gestos de assistência', 'pulso', 'vida', 'saude'],
  ['Horas inteiras', 'reagrupar deslocamentos e reservar uma tarde livre', 'tempo', 'vida', 'tempo'],
  ['Espelho calmo', 'testar conforto, luz e ajustes pessoais antes de fabricar', 'pele', 'vida', 'conforto'],
  ['Roda de apoio', 'conciliar turnos de cuidado sem interromper o descanso', 'berco', 'vida', 'saude'],
  ['Palco tátil', 'transmitir música e jogos pelo toque', 'tempo', 'vida', 'lazer'],
  ['Mão flexível', 'adaptar um robô humanoide a objetos frágeis', 'atlas', 'fabrica', 'robo'],
  ['Peça circular', 'reaproveitar peças de máquinas incompatíveis', 'iris', 'fabrica', 'pecas'],
  ['Olho de oficina', 'antecipar fraturas e reduzir paradas imprevistas', 'iris', 'fabrica', 'pecas'],
  ['Ofício portátil', 'ensinar movimentos de precisão a uma equipe iniciante', 'atlas', 'fabrica', 'ensino'],
  ['Tear de sombra', 'produzir isolantes leves com retalhos da indústria', 'energia', 'fabrica', 'frio'],
  ['Fila justa', 'reservar vagas conforme o tempo real de espera', 'praca', 'cidade', 'acesso'],
  ['Conta aberta', 'rastrear o destino de recursos até cada entrega', 'praca', 'cidade', 'auditoria'],
  ['Vozes vizinhas', 'traduzir uma consulta entre línguas locais', 'pontes', 'rede', 'acesso'],
  ['Diploma viajante', 'reconhecer competências entre instituições independentes', 'pontes', 'rede', 'ensino'],
  ['Rota solidária', 'abastecer pontos isolados por rotas alternativas', 'pontes', 'rede', 'alimento'],
  ['Ar de bordo', 'recuperar água e ar sem uma entrega da Terra', 'ciclo', 'rede', 'oxigenio'],
  ['Abrigo de gelo', 'usar reservas de água como escudo de radiação', 'orbita', 'rede', 'escudo'],
  ['Farol atrasado', 'corrigir deriva de relógios sob atrasos de comunicação', 'orbita', 'rede', 'evidencia'],
  ['Estaleiro de pó', 'fabricar peças de reposição com material local', 'orbita', 'rede', 'orbital'],
  ['Janela escura', 'separar ruído instrumental de anomalias gravitacionais', 'orbita', 'rede', 'evidencia'],
];

export const TECNICAS = [
  ['Acumulador', 'guardar excedentes para as interrupções', 'reserva'],
  ['Malha local', 'redistribuir capacidade entre os participantes', 'rede'],
  ['Modelo preditivo', 'antecipar falhas com a IA Íris', 'ia'],
  ['Encaixe modular', 'substituir só o trecho danificado', 'modulo'],
  ['Circuito fechado', 'recuperar recursos que antes eram descartados', 'reuso'],
  ['Oficina assistida', 'transferir a manutenção para equipes locais', 'formacao'],
  ['Dupla via', 'manter um canal de contingência em paralelo', 'seguro'],
  ['Coautoria', 'licenciar o projeto para produção cooperativa', 'aberto'],
  ['Autômato', 'delegar tarefas remotas a robôs', 'automacao'],
  ['Sonda independente', 'repetir medições por uma rota externa', 'revisao'],
] as const;
export const TOTAL = LINHAS.length * 100;
export function projeto(id: number) {
  if (!Number.isInteger(id) || id < 1 || id > TOTAL) return undefined;
  const linha = Math.floor((id - 1) / 100);
  const nicho = Math.floor((id - 1) / 10) % 10;
  const metodo = (id - 1) % 10;
  const [titulo, teste, base, ramo, efeito] = LINHAS[linha]!;
  const campo = CAMPOS[Math.floor(linha / 5)]!;
  const publico = campo[nicho + 1]!;
  const [forma, objetivo, tecnica] = TECNICAS[metodo]!;
  const extra = ({ ia: 'iris', automacao: 'atlas', reuso: 'agua', rede: 'praca', revisao: 'iris' } as Record<string,string>)[tecnica];
  const precisa = extra && extra !== base ? [base, extra] : [base];
  const escala = Math.floor(linha / 5);
  const custo = 450 + 230 * escala + 90 * nicho + 120 * metodo;
  const preco = RAMOS[ramo].preco + 20 * (nicho + escala);
  return { id, linha, nicho, metodo, titulo, teste, ramo, efeito, publico, forma, objetivo, tecnica, precisa, custo, preco,
    area: campo[0], nome: titulo + ' · ' + publico + ' · ' + forma };
}
export type Projeto = NonNullable<ReturnType<typeof projeto>>;
export const codigo = (linha: number, nicho: number, metodo: number) => 1 + 100 * linha + 10 * nicho + metodo;

// A necessidade de cada público reage a um sinal diferente do mundo.
export const PRESSOES = [
  ['perdas na distribuição', 'frio'], ['saúde e segurança', 'saude'], ['custo de vida', 'precos'],
  ['formação de equipes', 'educacao'], ['dependência de transporte', 'combustivel'],
  ['capacidade de atendimento', 'fila'], ['escassez de crédito', 'credito'],
  ['disponibilidade de trabalho', 'emprego'], ['cobertura da rede', 'acesso'], ['avanço científico', 'tecnologia'],
] as const;

export const PAIS_V = ['formados_v','programa_v','exercicio_v','beneficio_v','rua_v','ano_rua_v','ano_oficina_v','ano_missao_v','origem_rua_v','prazo_v','edital_v','caio_v','bateria_v','atraso_v','pecas_v','marco_v','obra_v','dados_v','potencia_v',...[...new Set(LINHAS.map(l => l[4]))].map(k => 'cap_' + k)];
export const PESSOA_V = ['linha_v','passageiros_v','oficina_v','porto_v','escolha_v'];
export const TEXTOS_V = ['pauta_v','tesouraria_v','auto_v','prioridade_v','contrato_v','missao_v','controle_v','balanco_v','promessa_v'];
