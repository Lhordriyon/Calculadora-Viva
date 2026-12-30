/**
 * Gera `src/ui/mapa-contornos.ts`: os contornos dos países e dos estados do Brasil que o mapa desenha.
 *
 * A fonte é o Natural Earth (domínio público, naturalearthdata.com), escala 1:50 milhões:
 *   ne_50m_admin_0_countries.geojson e ne_50m_admin_1_states_provinces.geojson
 *   (github.com/nvkelso/natural-earth-vector, pasta geojson/)
 * Os arquivos de origem não ficam no repositório (5 MB); o resultado fica, e o jogo não busca nada na rede.
 *
 *   node scripts/mapa-contornos.ts PAISES.geojson ESTADOS.geojson
 *
 * Só entram os países que o jogo tem (conteudo/frentes.json › nacoes, pelo código ISO, e o Brasil). A projeção é a
 * equirretangular (x = longitude, y = latitude), em grade inteira; cada contorno é simplificado e escrito como caminho de
 * SVG com passos relativos. O primeiro polígono de cada um é o maior (a tela tira dele o centro e a moldura).
 */
import { readFileSync, writeFileSync } from 'node:fs';

type Anel = [number, number][];
interface Feicao {
  properties: Record<string, string>;
  geometry: { type: 'Polygon' | 'MultiPolygon'; coordinates: number[][][] | number[][][][] };
}

const [arqPaises, arqEstados] = process.argv.slice(2);
if (!arqPaises || !arqEstados) throw new Error('uso: node scripts/mapa-contornos.ts PAISES.geojson ESTADOS.geojson');
const ler = (p: string): Feicao[] => (JSON.parse(readFileSync(p, 'utf8')) as { features: Feicao[] }).features;
const frentes = JSON.parse(readFileSync(new URL('../conteudo/frentes.json', import.meta.url), 'utf8')) as { nacoes: { iso: string }[] };

const aneisDe = (f: Feicao): Anel[] => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates as number[][][]] : (f.geometry.coordinates as number[][][][])).map((poligono) => poligono[0] as Anel);

const area = (a: Anel): number => {
  let s = 0;
  for (let i = 0; i < a.length; i++) {
    const [x1, y1] = a[i]!;
    const [x2, y2] = a[(i + 1) % a.length]!;
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
};

/** Douglas-Peucker: tira os pontos que saem menos do que `folga` da linha. */
function simplificar(a: Anel, folga: number): Anel {
  const fica = new Uint8Array(a.length);
  fica[0] = fica[a.length - 1] = 1;
  // O anel fecha no ponto em que abre: a primeira corda vai até o ponto mais longe dele.
  let longe = 0;
  for (let k = 1; k < a.length; k++) if (Math.hypot(a[k]![0] - a[0]![0], a[k]![1] - a[0]![1]) > Math.hypot(a[longe]![0] - a[0]![0], a[longe]![1] - a[0]![1])) longe = k;
  fica[longe] = 1;
  const pilha: [number, number][] = [[0, longe], [longe, a.length - 1]];
  while (pilha.length) {
    const [i, j] = pilha.pop()!;
    const [x1, y1] = a[i]!;
    const [x2, y2] = a[j]!;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const base = Math.hypot(dx, dy) || 1;
    let pior = 0;
    let onde = -1;
    for (let k = i + 1; k < j; k++) {
      const d = Math.abs(dy * (a[k]![0] - x1) - dx * (a[k]![1] - y1)) / base;
      if (d > pior) {
        pior = d;
        onde = k;
      }
    }
    if (pior > folga && onde > 0) {
      fica[onde] = 1;
      pilha.push([i, onde], [onde, j]);
    }
  }
  return a.filter((_, k) => fica[k]);
}

/** Os anéis de uma feição como um caminho: grade inteira, passos relativos, o maior primeiro; as ilhas miúdas saem. */
function caminho(f: Feicao, projetar: (lon: number, lat: number) => [number, number], folga: number, menor: number): string {
  const aneis = aneisDe(f)
    .map((a) => a.map(([lon, lat]) => projetar(lon, lat)))
    .sort((a, b) => area(b) - area(a));
  const partes: string[] = [];
  aneis.forEach((bruto, n) => {
    if (n > 0 && area(bruto) < menor) return;
    const pontos = simplificar(bruto, folga).map(([x, y]) => [Math.round(x), Math.round(y)] as [number, number]);
    const limpo = pontos.filter((p, k) => k === 0 || p[0] !== pontos[k - 1]![0] || p[1] !== pontos[k - 1]![1]);
    if (limpo.length > 1 && limpo[0]![0] === limpo.at(-1)![0] && limpo[0]![1] === limpo.at(-1)![1]) limpo.pop();
    // O país que some na grade (uma ilha de poucos quilômetros) vira um ponto: a tela o desenha como marca.
    if (limpo.length < 3) {
      if (n === 0) partes.push(`M${limpo[0]![0]} ${limpo[0]![1]}z`);
      return;
    }
    let d = `M${limpo[0]![0]} ${limpo[0]![1]}l`;
    for (let k = 1; k < limpo.length; k++) d += `${k > 1 ? ' ' : ''}${limpo[k]![0] - limpo[k - 1]![0]} ${limpo[k]![1] - limpo[k - 1]![1]}`;
    partes.push(`${d.replace(/ -/g, '-')}z`);
  });
  return partes.join('');
}

// O mundo: 10 unidades por grau (3600 × 1800). O Brasil: 40 por grau, a partir de 75° O e 6° N.
const MUNDO = 10;
const BRASIL = 40;
const isoDe = (f: Feicao): string => (f.properties['ISO_A3_EH'] !== '-99' ? f.properties['ISO_A3_EH']! : f.properties['ADM0_A3']!);
const querem = new Set(['BRA', ...frentes.nacoes.map((n) => n.iso)]);
const paises: Record<string, string> = {};
for (const f of ler(arqPaises)) {
  const iso = isoDe(f);
  if (!querem.has(iso) || paises[iso]) continue;
  paises[iso] = caminho(f, (lon, lat) => [(lon + 180) * MUNDO, (90 - lat) * MUNDO], 2.2, 12);
}
const faltam = [...querem].filter((i) => !paises[i]);
if (faltam.length) throw new Error(`sem contorno: ${faltam.join(' ')}`);

const estados: Record<string, string> = {};
for (const f of ler(arqEstados)) {
  if (f.properties['adm0_a3'] !== 'BRA') continue;
  estados[f.properties['postal']!] = caminho(f, (lon, lat) => [(lon + 75) * BRASIL, (6 - lat) * BRASIL], 2.5, 30);
}
if (Object.keys(estados).length !== 27) throw new Error(`esperava 27 estados, vieram ${Object.keys(estados).length}`);

const ordenar = (o: Record<string, string>): Record<string, string> => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
const saida = `/**
 * Os contornos do mapa: os países que o jogo tem e os estados do Brasil. Gerado por scripts/mapa-contornos.ts a partir do
 * Natural Earth (domínio público, 1:50 milhões), simplificado. Não edite à mão. O mapa carrega este arquivo só ao abrir.
 *
 * Cada contorno é um caminho de SVG. PAISES está na grade do mundo (${MUNDO} unidades por grau: x = (longitude + 180) × ${MUNDO},
 * y = (90 − latitude) × ${MUNDO}); ESTADOS, na do Brasil (${BRASIL} por grau, a partir de 75° O e 6° N). O primeiro polígono é o maior.
 */
export const PAISES: Readonly<Record<string, string>> = ${JSON.stringify(ordenar(paises))};

export const ESTADOS: Readonly<Record<string, string>> = ${JSON.stringify(ordenar(estados))};
`;
writeFileSync(new URL('../src/ui/mapa-contornos.ts', import.meta.url), saida);
console.log(`países: ${Object.keys(paises).length}, estados: ${Object.keys(estados).length}, ${(saida.length / 1024).toFixed(0)} KB`);
