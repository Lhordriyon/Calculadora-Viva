/** Previsão local e progressiva. Entradas em taxas para comparar empresas de
 * escalas diferentes. Uma camada fixa de retificadores e uma saída treinada
 * por gradiente. Só a venda já observada pode corrigir os pesos. */
export type Historico = {
  ano: number; ultima: number; media: number; crescimento: number;
  vendas: number[]; erros: number[]; pesos: number[]; amostras: number;
};
const limitar = (n: number) => Math.max(-.55, Math.min(.55, n));
const ativar = (atual: number, anterior: number) =>
  [1, atual, anterior, Math.max(0, atual + anterior), Math.max(0, -atual - anterior), Math.max(0, anterior - atual)];
const arredondar = (v: number) => Math.round(v * 100000) / 100000;

export function preverReceita(s: Historico | undefined, ano: number, receita: number) {
  const y = Math.max(0, Math.round(receita));
  const dado = s && s.ano === ano - 1 && s.ultima > 0 ? s : undefined;
  const pesos = dado ? [...dado.pesos] : [0,0,0,0,0,0];
  const amostras = (dado?.amostras ?? -1) + 1;
  const crescimento = dado ? limitar(y / dado.ultima - 1) : 0;
  const media = Math.round(.6 * y + .4 * (dado?.media ?? y));
  const erros = [0,1,2,3].map(i => dado ?
    arredondar(.85 * dado.erros[i]! + Math.abs(y - dado.vendas[i]!) / Math.max(1000, y, dado.ultima)) : 0);
  if (dado) {
    const erro = limitar((y - dado.vendas[3]!) / dado.ultima);
    const entrada = ativar(dado.crescimento, dado.pesos[6] ?? 0);
    for (let i = 0; i < entrada.length; i++) pesos[i] = arredondar(pesos[i]! * .99 + .12 * erro * entrada[i]!);
  }
  pesos[6] = dado?.crescimento ?? 0;
  const camada = ativar(crescimento, pesos[6]);
  const variacao = limitar(camada.reduce((v,x,i) => v + x * pesos[i]!, 0));
  const vendas = [y,media,Math.round(y * (1 + crescimento)),Math.round(y * (1 + variacao))];
  let indice = 0;
  if (amostras >= 4) for (const i of [1,2]) if (erros[i]! < erros[indice]!) indice = i;
  if (amostras >= 8 && erros[3]! < .95 * erros[indice]!) indice = 3;
  const estado: Historico = { ano, ultima:y, media, crescimento, amostras, vendas, erros, pesos };
  return { estado, valor: vendas[indice]!, indice, metodo:['último ano','média móvel','tendência','rede neural local'][indice]! };
}

export function lerHistorico(s?: string): Historico | undefined {
  if (!s) return undefined;
  try {
    const h: Historico = JSON.parse(s);
    if (h.pesos.length === 7 && h.erros.length === 4 && h.vendas.length === 4 &&
      [h.ano,h.ultima,h.media,h.crescimento,h.amostras,...h.pesos,...h.erros,...h.vendas].every(Number.isFinite)) return h;
  } catch { /* partidas antigas ou inválidas recomeçam a série */ }
  return undefined;
}
