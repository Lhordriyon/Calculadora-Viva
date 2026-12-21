/** Catálogo do laboratório. O preço é o aporte por rodada do protótipo local,
 * não o custo de construir a infraestrutura do planeta. Sem dependências do motor. */
export const RAMOS = {
  vida: { nome: 'Gestão de vida', setor: 'servicos', produto: 'Concierge', preco: 480 },
  fabrica: { nome: 'IA e robótica', setor: 'tecnologia', produto: 'Assistente pessoal', preco: 240 },
  cidade: { nome: 'Serviços públicos', setor: 'servicos', produto: 'Acesso cidadão', preco: 120 },
  rede: { nome: 'Serviços globais', setor: 'tecnologia', produto: 'Rede de viagens', preco: 360 },
} as const;
export type Ramo = keyof typeof RAMOS;
export const RAMO_IDS = Object.keys(RAMOS) as Ramo[];

export interface Ensaio {
  id: string;
  nome: string;
  pergunta: string;
  precisa: string[];
  ramo: Ramo;
  custo: number;
  meta: number;
  entrega: string;
  cena: string;
}

export const ENSAIOS: Ensaio[] = [
  { id: 'tempo', nome: 'Uma hora de volta', ramo: 'vida', precisa: [], custo: 800, meta: 2,
    pergunta: 'Quanto do dia se perde tentando organizar o próprio dia?',
    entrega: 'Concierge com três níveis de cuidado',
    cena: 'Às seis, Lúcia olhou a agenda vazia e quase ligou para reclamar. Era a primeira tarde livre que tinha em oito anos. Ela foi buscar o filho a pé.' },
  { id: 'iris', nome: 'Íris, a IA que pergunta', ramo: 'fabrica', precisa: [], custo: 1600, meta: 3,
    pergunta: 'E se o assistente soubesse quando pedir uma segunda opinião?',
    entrega: 'Assistente pessoal e previsão de falhas nos ensaios',
    cena: 'Íris devolveu o pedido com uma pergunta. “Você quer a rota mais rápida ou chegar a tempo de ouvir o ensaio?” Pela primeira vez, a equipe mudou o destino.' },
  { id: 'agua', nome: 'Água na última casa', ramo: 'cidade', precisa: [], custo: 1200, meta: 3,
    pergunta: 'Onde a água some entre a estação e a última rua?',
    entrega: 'Detecção de vazamentos e pilotos municipais',
    cena: 'O sensor ouviu o vazamento debaixo da praça. Na manhã seguinte, o morador do alto do morro abriu a torneira e o copo transbordou.' },
  { id: 'pele', nome: 'O espelho de Ana', ramo: 'vida', precisa: ['tempo'], custo: 1800, meta: 3,
    pergunta: 'Como cuidar da aparência sem apagar a identidade de alguém?',
    entrega: 'Curadoria de estilo e cuidados pessoais',
    cena: 'Ana devolveu a foto retocada. “Faltou a pinta da minha mãe.” O primeiro ajuste do estúdio foi aprender a desfazer.' },
  { id: 'pulso', nome: 'Pulso em casa', ramo: 'vida', precisa: ['tempo', 'iris'], custo: 3200, meta: 4,
    pergunta: 'É possível perceber perda de autonomia antes de uma queda?',
    entrega: 'Acompanhamento de saúde e envelhecimento',
    cena: 'A equipe só viu uma mudança no ritmo dos passos. O fisioterapeuta viu a escada. A primeira entrega foi um corrimão.' },
  { id: 'berco', nome: 'Antes do nome', ramo: 'vida', precisa: ['pulso'], custo: 4200, meta: 4,
    pergunta: 'Como reunir histórias familiares sem expor os parentes?',
    entrega: 'Aconselhamento genético voluntário e planejamento assistido',
    cena: 'Duas famílias recusaram o cadastro. Foi isso que salvou o projeto. Agora cada pessoa escolhe que parte da própria história pode viajar.' },
  { id: 'atlas', nome: 'Duas mãos livres', ramo: 'fabrica', precisa: ['iris', 'pulso'], custo: 6000, meta: 5,
    pergunta: 'Um robô humanoide consegue ajudar em uma casa construída para pessoas?',
    entrega: 'Robô doméstico e montagem de protótipos em paralelo',
    cena: 'O robô passou três semanas aprendendo a dobrar um lençol. Seu primeiro cliente pediu outra coisa. “Segura aqui, quero fazer junto.”' },
  { id: 'mata', nome: 'O rio que voltou', ramo: 'cidade', precisa: ['agua'], custo: 2600, meta: 4,
    pergunta: 'Uma rede de nascentes pode devolver um caminho aos animais?',
    entrega: 'Corredores ecológicos e monitoramento de habitats',
    cena: 'A câmera ficou cinco meses olhando uma pedra. Numa madrugada, uma lontra atravessou o quadro com os filhotes. Ninguém apagou os cinco meses.' },
  { id: 'praca', nome: 'A cadeira vazia', ramo: 'cidade', precisa: ['agua', 'iris'], custo: 3500, meta: 4,
    pergunta: 'Quem ficou de fora quando a prefeitura virou um aplicativo?',
    entrega: 'Atendimento presencial, auditoria e consulta popular',
    cena: 'A primeira votação foi anulada. O prédio não tinha rampa. Na segunda, Davi entrou pela porta da frente e votou contra a empresa.' },
  { id: 'energia', nome: 'A noite acesa', ramo: 'fabrica', precisa: ['iris', 'agua'], custo: 4800, meta: 4,
    pergunta: 'Como manter uma clínica funcionando durante uma queda de energia?',
    entrega: 'Microrredes de energia para os serviços locais',
    cena: 'As luzes da avenida se apagaram. Na clínica, uma menina continuou lendo em voz alta. Foi assim que a engenheira soube que a bateria tinha entrado.' },
  { id: 'pontes', nome: 'Sem fronteiras', ramo: 'rede', precisa: ['praca', 'energia'], custo: 5600, meta: 4,
    pergunta: 'Dois países podem reconhecer um serviço sem trocar cadastros inteiros?',
    entrega: 'Intercâmbio e contratos internacionais voluntários',
    cena: 'No outro lado do oceano, a recepcionista confirmou a reserva. Sabia o nome de Lia e a hora de chegada. Todo o resto ficou em casa.' },
  { id: 'ciclo', nome: 'Um jardim fechado', ramo: 'rede', precisa: ['mata', 'atlas', 'energia'], custo: 8500, meta: 5,
    pergunta: 'Quanto ar e água um habitat consegue recuperar antes de precisar de reposição?',
    entrega: 'Suporte à vida com perdas medidas e reposição',
    cena: 'No dia 143, um filtro saturou. A tripulação abriu a reserva e registrou a falha. O relatório mais valioso do ano dizia quanto faltava para fechar o ciclo.' },
  { id: 'orbita', nome: 'Vista do lado de fora', ramo: 'rede', precisa: ['ciclo', 'pontes'], custo: 12000, meta: 6,
    pergunta: 'O que uma estufa orbital pode ensinar sobre uma cidade isolada?',
    entrega: 'Consórcio orbital e simulação de futuros distantes',
    cena: 'O pacote de telemetria chegou com uma fotografia. Na janela da estufa, a Terra inteira. No vidro, a marca pequena de um dedo.' },
];
export const ensaio = (id: string | undefined) => ENSAIOS.find(p => p.id === id);

export const CADEIRAS = {
  pesquisa: { nome: 'Demis Hassabis', pasta: 'Ciência e segurança', efeito: 'Repete a medição e reduz o risco de falha pela metade.' },
  cuidado: { nome: 'Elinor Ostrom', pasta: 'Experiência e inclusão', efeito: 'O atendimento presencial recupera 2 pontos de adesão por ano.' },
  auditoria: { nome: 'Barbara Liskov', pasta: 'Integridade e defesa', efeito: 'Detecta vazamentos cedo e reduz a perda de confiança.' },
} as const;
export type Cadeira = keyof typeof CADEIRAS;
export const PASTAS = Object.keys(CADEIRAS) as Cadeira[];
export const ROTINAS = {
  livre: 'Sugestão do dia', repouso: 'Voltar a respirar', passeio: 'Algo que eu nunca fiz', aprender: 'Aprender com alguém', estilo: 'Meu estilo',
} as const;
export type Rotina = keyof typeof ROTINAS;
export const PLANOS = ['Sem assinatura', 'Essencial', 'Pessoal', 'Integral'] as const;
export const FAMILIAS = { casal: 'Tentar em casal', assistida: 'Reprodução assistida', adocao: 'Adoção' } as const;
export type Familia = keyof typeof FAMILIAS;


/** As respostas são políticas públicas do programa. Uma vez aplicadas, os
 * efeitos continuam na geração seguinte, inclusive no cenário orbital. */
export const DECISOES = {
  iris: {
    titulo: 'Quem vai ensinar Íris?',
    fala: '“Se outra cidade puder auditar o modelo, ela também pode competir conosco.” A diretora de produto espera sua resposta.',
    escolhas: [
      ['Abrir o modelo', 'Apoio nas consultas +6 pontos. O custo do atendimento sobe 5 pontos percentuais.'],
      ['Licenciar o modelo', 'A operação fica 5 pontos percentuais mais barata. A rede recebe menos 3 pontos de apoio.'],
    ],
    respostas: ['A primeira correção veio de uma escola que nunca comprou o produto.', 'Uma oficina local comprou a primeira licença. A escola pediu uma versão aberta.'],
  },
  mata: {
    titulo: 'Um nome para a nascente',
    fala: '“A mata volta se você der espaço”, diz Ravi. A prefeitura quer dividir a verba entre um parque e um corredor para animais.',
    escolhas: [
      ['Proteger o corredor', 'Mais trechos recuperados por ano de convênio.'],
      ['Abrir o parque', 'A rede de lazer ganha um passeio e o piloto brasileiro ganha apoio.'],
    ],
    respostas: ['Ravi arrancou a primeira cerca. A câmera registrou o retorno de uma família de capivaras.', 'A primeira trilha recebeu o nome que as crianças escolheram. Aos domingos, a entrada é livre.'],
  },
  berco: {
    titulo: 'Quem cuida de quem cuida?',
    fala: 'No fundo do auditório, Joana ergue uma pasta com anos de consultas. “E as famílias de quem já nasceu com uma condição rara?”',
    escolhas: [
      ['Apoiar famílias', 'O convênio brasileiro reforça a saúde pública.'],
      ['Acompanhar a longevidade', 'Pulso acrescenta mais um ponto de saúde por ano para assinantes Pessoal e Integral.'],
    ],
    respostas: ['A pasta de Joana finalmente cabe em uma consulta. Ela pediu que o próximo horário fosse reservado a outra família.', 'A equipe trocou uma promessa de juventude por uma pergunta sobre o que cada pessoa quer continuar fazendo sozinha.'],
  },
  ciclo: {
    titulo: 'A última vaga na nave',
    fala: 'A estufa e a biblioteca disputam o mesmo compartimento. A capitã quer saber o que os filhos da tripulação vão herdar.',
    escolhas: [
      ['Levar sementes', 'A primeira expedição começa com mais 3 de reserva.'],
      ['Levar arquivos', 'A primeira expedição começa com mais 3 de evidência.'],
    ],
    respostas: ['Dentro da cápsula, um pacote de sementes trazia a assinatura de Ravi.', 'Entre os manuais havia um livro escrito à mão. Era o diário da primeira cliente.'],
  },
} as const;
export type Dilema = keyof typeof DECISOES;
export const PERGUNTAS = Object.keys(DECISOES) as Dilema[];
